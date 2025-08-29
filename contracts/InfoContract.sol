// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract InfoContract {
    uint256 public nextId = 1;
    mapping(uint256 => Person) public people;

    struct Person {
        string name;
        uint256 age;
    }

    event InstructorCreated(uint256 indexed id, string name, uint256 indexed age);

    constructor(string memory _initialName, uint256 _initialAge) {
        require(bytes(_initialName).length > 0, "Name cannot be empty");
        require(_initialAge > 0 && _initialAge < 200, "Invalid age");
        uint256 id = nextId++;
        people[id] = Person(_initialName, _initialAge);
        emit InstructorCreated(id, _initialName, _initialAge);
    }

    function setInfo(string memory _name, uint256 _age) public returns (uint256) {
        require(bytes(_name).length > 0, "Name cannot be empty");
        require(_age > 0 && _age < 200, "Invalid age");
        uint256 id = nextId++;
        people[id] = Person(_name, _age);
        emit InstructorCreated(id, _name, _age);
        return id;
    }

    function sayHi() public pure returns (string memory) {
        return "Hello, World";
    }

    function getPersonById(uint256 _id) public view returns (string memory name, uint256 age) {
        Person storage person = people[_id];
        return (person.name, person.age);
    }

    function getLatestPerson() public view returns (string memory, uint256) {
        require(nextId > 1, "No person added yet");
        return getPersonById(nextId - 1);
    }

    function getPersonCount() public view returns (uint256) {
        return nextId - 1;
    }
}