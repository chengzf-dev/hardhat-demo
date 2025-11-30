const hre = require("hardhat");

async function main() {
  console.log("Starting deployment of RedPacket...");

  // Get the contract factory
  const RedPacket = await hre.ethers.getContractFactory("RedPacket");

  // Deploy the contract
  const redPacket = await RedPacket.deploy();

  // Wait for the deployment to be mined
  await redPacket.waitForDeployment();

  const address = await redPacket.getAddress();

  console.log(`RedPacket deployed to: ${address}`);
  
  // Optional: Verify contract if on a live network
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("Waiting for block confirmations...");
    // Wait 6 blocks for better Etherscan indexing
    await redPacket.deploymentTransaction().wait(6);
    
    console.log("Verifying contract...");
    try {
      await hre.run("verify:verify", {
        address: address,
        constructorArguments: [],
      });
    } catch (e) {
      console.log("Verification failed:", e);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
