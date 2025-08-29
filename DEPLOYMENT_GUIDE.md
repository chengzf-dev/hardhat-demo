# InfoContract 合约部署指南

## 前置准备

### 1. 获取 Infura 项目 ID
1. 访问 [Infura](https://infura.io/) 并注册账户
2. 创建新项目，选择 "Web3 API"
3. 复制项目 ID

### 2. 准备钱包
1. 确保你有一个以太坊钱包（如 MetaMask）
2. 切换到 Sepolia 测试网络
3. 获取一些测试 ETH：
   - 访问 [Sepolia Faucet](https://sepoliafaucet.com/)
   - 或者 [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)

### 3. 获取私钥
**⚠️ 警告：私钥非常重要，请妥善保管，不要泄露给任何人！**

在 MetaMask 中：
1. 点击账户详情
2. 点击 "导出私钥"
3. 输入密码
4. 复制私钥（去掉 0x 前缀）

## 配置步骤

### 1. 编辑 .env 文件
打开 `.env` 文件，替换以下内容：

```env
# 替换为你的 Infura 项目 ID
SEPOLIA_URL=https://sepolia.infura.io/v3/YOUR_ACTUAL_INFURA_PROJECT_ID

# 替换为你的钱包私钥（64位十六进制字符串，不包含0x前缀）
PRIVATE_KEY=your_actual_64_character_private_key

# 可选：Etherscan API Key
ETHERSCAN_API_KEY=your_etherscan_api_key_here
```

### 2. 验证配置
运行以下命令检查网络连接：
```bash
npx hardhat console --network sepolia
```

在控制台中输入：
```javascript
const balance = await ethers.provider.getBalance("YOUR_WALLET_ADDRESS");
console.log("余额:", ethers.formatEther(balance), "ETH");
```

## 部署合约

### 1. 执行部署
```bash
npx hardhat run scripts/deploy-info-contract.js --network sepolia
```

### 2. 预期输出
```
开始部署 InfoContract 合约...
部署参数: 初始姓名=Alice, 初始年龄=25
InfoContract 合约已部署到地址: 0x...
验证部署...
当前人员数量: 1
最新添加的人员: 姓名=Alice, 年龄=25

部署完成！
合约地址: 0x...
请保存此地址以便后续交互。
```

### 3. 保存合约地址
部署成功后，请保存合约地址，你将需要它来与合约交互。

## 验证合约（可选）

如果你有 Etherscan API Key，可以验证合约源码：

```bash
npx hardhat verify --network sepolia DEPLOYED_CONTRACT_ADDRESS "Alice" 25
```

## 与合约交互

部署完成后，你可以通过以下方式与合约交互：

### 1. 使用 Hardhat Console
```bash
npx hardhat console --network sepolia
```

```javascript
const InfoContract = await ethers.getContractFactory("InfoContract");
const contract = InfoContract.attach("YOUR_CONTRACT_ADDRESS");

// 调用函数
const greeting = await contract.sayHi();
console.log(greeting);

const count = await contract.getPersonCount();
console.log("人员数量:", count.toString());
```

### 2. 在 Etherscan 上查看
访问 [Sepolia Etherscan](https://sepolia.etherscan.io/)，搜索你的合约地址。

## 故障排除

### 常见错误

1. **"insufficient funds for intrinsic transaction cost"**
   - 解决方案：确保钱包中有足够的测试 ETH

2. **"invalid project id"**
   - 解决方案：检查 Infura 项目 ID 是否正确

3. **"private key too short"**
   - 解决方案：确保私钥是64位十六进制字符串，不包含0x前缀

4. **"network connection error"**
   - 解决方案：检查网络连接和 RPC URL

### 获取帮助

如果遇到问题，可以：
1. 检查 [Hardhat 文档](https://hardhat.org/docs)
2. 查看 [Sepolia 测试网状态](https://sepolia.etherscan.io/)
3. 确认 Infura 服务状态

---

**注意事项：**
- 这是测试网部署，不会花费真实的 ETH
- 请妥善保管你的私钥
- 不要将 .env 文件提交到版本控制系统