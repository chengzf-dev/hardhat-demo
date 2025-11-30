# 🧧 Red Packet Contract (智能合约)

这是 Red Packet DApp 的后端智能合约项目，基于 Hardhat 开发框架。核心合约 `RedPacket.sol` 实现了去中心化的发红包和抢红包逻辑。

## 📜 合约功能

核心合约 `RedPacket.sol` 包含以下主要功能：

- **发红包 (`createRedPacket`)**: 
  - 用户可以发送指定总金额和数量的红包。
  - 资金直接存入合约中。
  - 生成唯一的红包 ID。

- **抢红包 (`grabRedPacket` / `grabLuckyPacket`)**:
  - **指定抢 (`grabRedPacket`)**: 通过红包 ID 抢特定红包（需知道 ID）。
  - **手气抢 (`grabLuckyPacket`)**: 随机匹配一个当前活跃的红包进行抢夺（无需输入 ID）。
  - **随机算法**: 使用链上数据（block timestamp, prevrandao 等）生成伪随机数，计算用户抢到的金额。
  - **防止重抢**: 记录每个用户对每个红包的领取状态，防止重复领取。

- **查询信息**: 提供查询红包剩余金额、剩余个数等状态的接口。

## 🛠 技术栈

- **语言**: Solidity ^0.8.0
- **框架**: Hardhat
- **插件**: @nomicfoundation/hardhat-toolbox
- **网络**: Sepolia Testnet

## 🚀 开发指南

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

在项目根目录创建 `.env` 文件，并填入以下内容：

```env
SEPOLIA_URL=https://sepolia.infura.io/v3/your_infura_key
PRIVATE_KEY=your_wallet_private_key
ETHERSCAN_API_KEY=your_etherscan_api_key
```

### 3. 编译合约

```bash
npx hardhat compile
```

### 4. 运行测试

```bash
npx hardhat test
```

### 5. 部署合约 (Sepolia)

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

## 🔗 已部署合约

- **Network**: Sepolia
- **Address**: `0xF454d51663a16D0eD25c5E739A4EEaa86209AdC1`
- **Verified**: Yes (on Etherscan)

## 📂 目录结构

- `contracts/`: Solidity 源代码
- `scripts/`: 部署脚本
- `test/`: 单元测试文件
- `hardhat.config.js`: Hardhat 配置文件

---
*注意：本合约中的随机数生成仅用于娱乐演示，不适用于高价值的安全场景。*
