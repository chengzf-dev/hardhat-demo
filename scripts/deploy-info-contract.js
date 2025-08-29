const { ethers } = require("hardhat");

async function main() {
  console.log("开始部署 InfoContract 合约...");

  // 获取合约工厂
  const InfoContract = await ethers.getContractFactory("InfoContract");

  // 设置构造函数参数
  const initialName = "Alice";
  const initialAge = 25;

  console.log(`部署参数: 初始姓名=${initialName}, 初始年龄=${initialAge}`);

  // 部署合约
  const infoContract = await InfoContract.deploy(initialName, initialAge);

  // 等待部署完成
  await infoContract.waitForDeployment();

  const contractAddress = await infoContract.getAddress();
  console.log(`InfoContract 合约已部署到地址: ${contractAddress}`);

  // 验证部署
  console.log("验证部署...");
  const personCount = await infoContract.getPersonCount();
  console.log(`当前人员数量: ${personCount}`);

  const latestPerson = await infoContract.getLatestPerson();
  console.log(`最新添加的人员: 姓名=${latestPerson[0]}, 年龄=${latestPerson[1]}`);

  // 生成构造函数参数的ABI编码
  const abiCoder = ethers.AbiCoder.defaultAbiCoder();
  const constructorArgs = abiCoder.encode(
    ["string", "uint256"],
    [initialName, initialAge]
  );

  console.log("\n部署完成！");
  console.log("合约地址:", contractAddress);
  console.log("\n=== Constructor Arguments ABI-encoded ===");
  console.log("带0x前缀:", constructorArgs);
  console.log("不带0x前缀:", constructorArgs.slice(2));
  console.log("\n=== Etherscan验证信息 ===");
  console.log("Compiler Version: 0.8.28");
  console.log("Open Source License Type : MIT License (MIT)");
  console.log("Optimization: No");
  console.log("EVM Version: paris");
  console.log("构造函数参数 (推荐使用ABI编码):", constructorArgs.slice(2));
  console.log("\n请保存此地址以便后续交互。");
}

// 运行部署脚本
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("部署失败:", error);
    process.exit(1);
  });