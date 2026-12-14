# SpeedRunEthereum Challenges (Lab 3)

Completed 6 [SpeedRunEthereum](https://speedrunethereum.com/) challenges built with **Scaffold-ETH 2** and **Hardhat**, tested locally and deployed to **Ethereum Sepolia**.

## Challenges & Sepolia Deployments

| # | Challenge | Directory | Contract | Sepolia Etherscan |
|---|---|---|---|---|
| 0 | Tokenization | [`challenge-tokenization`](./challenge-tokenization) | `YourCollectible` | [0x1b94...9354](https://sepolia.etherscan.io/address/0x1b940110014054c53a4f45e760d50dadf50d9354) |
| 1 | Crowdfunding | [`challenge-crowdfunding`](./challenge-crowdfunding) | `CrowdFund` | [0xe69e...0798](https://sepolia.etherscan.io/address/0xe69e147209b98fecda29af90c01a7dd5246f0798) |
| 2 | Token Vendor | [`challenge-token-vendor`](./challenge-token-vendor) | `Vendor` | [0x08f3...c91b](https://sepolia.etherscan.io/address/0x08f31547ccc9b3edfa92fa383f74108d6e40c91b) |
| 3 | Dice Game | [`challenge-dice-game`](./challenge-dice-game) | `RiggedRoll` | [0xe356...f071](https://sepolia.etherscan.io/address/0xe3568b0c1481ad439af59b72435786a8bb50f071) |
| 4 | DEX | [`challenge-dex`](./challenge-dex) | `DEX` | [0x507a...50993](https://sepolia.etherscan.io/address/0x507a7e6c3c4dd1d6b3b10c4266de871625f50993) |
| 5 | Oracles | [`challenge-oracles`](./challenge-oracles) | `OptimisticOracle` | [0xa45f...a88c](https://sepolia.etherscan.io/address/0xa45f5a6461a51f0139878b4fa71dd567d848a88c) |

## Running Locally

Inside any challenge folder:

```bash
yarn install
yarn test        # Run Hardhat test suite
yarn chain       # Start local Hardhat chain
yarn deploy      # Deploy contracts locally
yarn start       # Start Next.js frontend
```
