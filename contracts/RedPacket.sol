// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title RedPacket
 * @dev A simple Red Envelope contract where users can send and grab "Lucky Money".
 *      这是一个简单的抢红包合约。
 */
contract RedPacket {
    
    // Event emitted when a red packet is created
    event RedPacketCreated(uint256 indexed id, address indexed creator, uint256 totalAmount, uint256 count);
    
    // Event emitted when a red packet is grabbed
    event RedPacketGrabbed(uint256 indexed id, address indexed user, uint256 amount);

    struct Packet {
        address creator;
        uint256 totalAmount;
        uint256 remainingAmount;
        uint256 totalCount;
        uint256 remainingCount;
        mapping(address => bool) hasGrabbed;
    }

    uint256 public packetIdCounter;
    mapping(uint256 => Packet) public packets;
    
    // Active packets list for "Lucky Grab"
    uint256[] public activePacketIds;
    mapping(uint256 => uint256) private idToIndex;

    /**
     * @dev Create a new Red Packet
     * @param _count The number of red packets to divide the amount into
     */
    function createRedPacket(uint256 _count) external payable {
        require(msg.value > 0, "Amount must be greater than 0");
        require(_count > 0, "Count must be greater than 0");

        packetIdCounter++;
        Packet storage p = packets[packetIdCounter];
        p.creator = msg.sender;
        p.totalAmount = msg.value;
        p.remainingAmount = msg.value;
        p.totalCount = _count;
        p.remainingCount = _count;

        // Add to active list
        activePacketIds.push(packetIdCounter);
        idToIndex[packetIdCounter] = activePacketIds.length - 1;

        emit RedPacketCreated(packetIdCounter, msg.sender, msg.value, _count);
    }

    /**
     * @dev Grab a Red Packet
     * @param _id The ID of the red packet
     */
    function grabRedPacket(uint256 _id) public {
        Packet storage p = packets[_id];
        
        require(p.remainingCount > 0, unicode"No packets left (手慢无)");
        require(!p.hasGrabbed[msg.sender], unicode"Already grabbed (你已经抢过了)");
        require(p.remainingAmount > 0, "No money left");

        uint256 amount;
        
        if (p.remainingCount == 1) {
            // Last one takes all remaining
            amount = p.remainingAmount;
        } else {
            // Random algorithm: Max = (Remaining / RemainingCount) * 2
            // This ensures everyone gets something and the distribution is somewhat fun.
            // Note: Not cryptographically secure, but sufficient for simple games.
            uint256 max = (p.remainingAmount / p.remainingCount) * 2;
            
            // Pseudo-random number generation
            uint256 random = uint256(keccak256(abi.encodePacked(
                block.timestamp, 
                block.prevrandao, 
                msg.sender,
                _id,
                p.remainingCount
            )));
            
            amount = (random % max) + 1; // Ensure at least 1 wei
        }

        // Update state before interaction (Checks-Effects-Interactions pattern)
        p.remainingAmount -= amount;
        p.remainingCount--;
        p.hasGrabbed[msg.sender] = true;

        // If finished, remove from active list
        if (p.remainingCount == 0) {
            removeActivePacket(_id);
        }

        // Transfer ETH to the user
        payable(msg.sender).transfer(amount);
        
        emit RedPacketGrabbed(_id, msg.sender, amount);
    }

    /**
     * @dev Remove packet from active list
     */
    function removeActivePacket(uint256 _id) internal {
        if (activePacketIds.length == 0) return;
        
        uint256 index = idToIndex[_id];
        uint256 lastId = activePacketIds[activePacketIds.length - 1];
        
        // Move last element to the slot to be deleted
        activePacketIds[index] = lastId;
        idToIndex[lastId] = index;
        
        // Remove last element
        activePacketIds.pop();
        delete idToIndex[_id];
    }

    /**
     * @dev Grab a random available packet
     *      抢一个随机红包（无需输入ID）
     */
    function grabLuckyPacket() external {
        require(activePacketIds.length > 0, unicode"No packets available (没有可抢的红包)");
        
        // Try to find a packet the user hasn't grabbed
        // Start from a random index to avoid contention
        uint256 start = uint256(keccak256(abi.encodePacked(block.timestamp, msg.sender))) % activePacketIds.length;
        
        for (uint256 i = 0; i < activePacketIds.length; i++) {
            uint256 index = (start + i) % activePacketIds.length;
            uint256 id = activePacketIds[index];
            if (!packets[id].hasGrabbed[msg.sender]) {
                grabRedPacket(id);
                return;
            }
        }
        
        revert(unicode"You have grabbed all available packets (你已经抢完所有红包了)");
    }

    /**
     * @dev Get packet status
     */
    function getPacketInfo(uint256 _id) external view returns (
        address creator,
        uint256 totalAmount,
        uint256 remainingAmount,
        uint256 totalCount,
        uint256 remainingCount
    ) {
        Packet storage p = packets[_id];
        return (
            p.creator,
            p.totalAmount,
            p.remainingAmount,
            p.totalCount,
            p.remainingCount
        );
    }
}
