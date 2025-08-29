  const { ethers } = require("hardhat");
    // 设置构造函数参数
  const initialName = "Alice";
  const initialAge = 25;

// 生成构造函数参数的ABI编码
  const abiCoder = ethers.AbiCoder.defaultAbiCoder();
  const constructorArgs = abiCoder.encode(
    ["string", "uint256"],
    [initialName, initialAge]
  );

  console.log("abi编码:", constructorArgs);

//   console.log("合约地址:", contractAddress);
//   console.log("\n=== Constructor Arguments ABI-encoded ===");
//   console.log("带0x前缀:", constructorArgs);
//   console.log("不带0x前缀:", constructorArgs.slice(2));
//   console.log("\n=== Etherscan验证信息 ===");
//   console.log("编译器版本: 0.8.28");
//   console.log("优化设置: No (Disabled)");
//   console.log("构造函数参数 (推荐使用ABI编码):", constructorArgs.slice(2));
//   console.log("\n请保存此地址以便后续交互。");