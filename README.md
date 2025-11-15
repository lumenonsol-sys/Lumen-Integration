<div align="center">

<img src="logo.png" alt="Lumen Logo" width="200">

# 💎 Lumen (LUMEN)

**High-Performance Digital Asset for Fast, Low-Cost Payments on Solana**

[![Solana](https://img.shields.io/badge/Built%20on-Solana-9945FF?style=for-the-badge&logo=solana&logoColor=white)](https://solana.com)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)](https://vuejs.org)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![AI/ML](https://img.shields.io/badge/AI%2FML-Powered-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://tensorflow.org)

[Features](#-key-features) • [Quickstart](#-quickstart) • [Documentation](#-developer-documentation) • [Dashboard](#-dashboard) • [API](#-api-reference)

---

</div>

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Quickstart](#-quickstart)
- [Token Details](#-token-details)
- [Integration Guide](#-integration-guide)
- [Tech Stack](#️-tech-stack)
- [Docker Setup](#-docker-setup)
- [Developer Documentation](#-developer-documentation)
- [Dashboard](#-dashboard)
- [Tokenomics](#-tokenomics)
- [Roadmap](#-roadmap)
- [Security & Audits](#-security--audits)
- [API Reference](#-api-reference)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🚀 Project Overview

**Lumen (LUMEN)** is engineered to power payments and micropayments with enterprise-grade performance and a user-first dashboard. By leveraging Solana's high throughput and low fees, Lumen enables merchants, developers, and users to transfer value quickly and cost-effectively.

This repository contains the complete payment dashboard, developer integration examples, API documentation, and resources for teams building with Lumen.

<div align="center">

![Dashboard Preview](hero.png)

*Modern, responsive payment dashboard with real-time analytics*

</div>

---

## ✨ Key Features

### 💳 Payment Features
- ⚡ **Fast, low-latency payments** powered by Solana blockchain
- 💰 **Minimal transaction costs**, suitable for microtransactions
- 🔄 **Real-time transaction monitoring** and status updates
- 📊 **Comprehensive analytics** and reporting dashboard

### 🎨 Dashboard Features
- 🖥️ **Modern, responsive UI** with glassmorphism design
- 📱 **Mobile-first** approach with full cross-device support
- 🔐 **Secure wallet integration** with Phantom
- 📈 **Real-time balance tracking** and transaction history
- 🎯 **Quick action buttons** for common operations

### 🔌 Integration Features
- 🔗 **Phantom Wallet Integration** for Solana transactions
- 🛠️ **Custom API Management** - Create and manage your own APIs
- 🔌 **App Integrations** - Connect with external services
- 📡 **RESTful API** for programmatic access
- 📝 **Webhook support** for real-time notifications

### 👨‍💻 Developer Features
- 📚 **Comprehensive documentation** and examples
- 🧩 **Modular architecture** - Easy to extend and customize
- 🎨 **Beautiful UI components** with Tailwind CSS
- ⚙️ **Vue.js 3** with Composition API
- 🚀 **Vite** for fast development and builds

---

## 🚀 Quickstart

### Prerequisites

- Node.js 18+ and npm
- Phantom Wallet extension (for Solana transactions)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/lumen-payment-dashboard.git
   cd lumen-payment-dashboard
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Install Python AI service dependencies**
   ```bash
   cd python-service
   pip install -r requirements.txt
   cd ..
   ```

5. **Set up environment variables**
   ```bash
   # Create .env file in root
   echo "VITE_API_URL=http://localhost:3000/api" > .env
   ```

5. **Start the application**

   **Option A: Using Docker (Recommended)**
   ```bash
   # Development
   docker-compose -f docker-compose.dev.yml up
   
   # Production
   docker-compose up -d
   ```

   **Option B: Manual Setup**
   
   **Terminal 1 - Backend:**
   ```bash
   npm run server
   # or
   cd server && npm run dev
   ```

   **Terminal 2 - Python AI Service:**
   ```bash
   npm run python
   # or
   cd python-service && uvicorn main:app --reload
   ```

   **Terminal 3 - Frontend:**
   ```bash
   npm run dev
   ```

7. **Access the application**
   - Frontend: `http://localhost:5173` (dev) or `http://localhost` (Docker prod)
   - Backend API: `http://localhost:3000`
   - Python AI Service: `http://localhost:8000`
   - Python API Docs: `http://localhost:8000/docs`

### Using LUMEN Token

1. **Add LUMEN to your wallet**
   - Open Phantom Wallet
   - Add custom token with mint address: `CONTRACT_ADDRESS`
   - Start receiving and sending LUMEN

2. **Connect Wallet in Dashboard**
   - Navigate to Integrations page
   - Click "Connect Phantom"
   - Approve connection in wallet popup

3. **View on Block Explorer**
   - Block explorer: `BLOCK_EXPLORER_LINK`

---

## 💎 Token Details

| Property | Value |
|----------|-------|
| **Name** | Lumen |
| **Ticker** | LUMEN |
| **Chain** | Solana |
| **Token Type** | SPL Token |
| **Contract / Mint Address** | `CONTRACT_ADDRESS` |
| **Decimals** | `TOKEN_DECIMALS` (e.g., 9) |
| **Total Supply** | `TOTAL_SUPPLY` |

> ⚠️ **Important:** Always verify the token mint address and distribution details via the official website or documentation before transacting.

---

## 🔗 Integration Guide

### 1. Merchant Payment Flow

```javascript
// Example: Monitoring payments with @solana/web3.js
const { Connection, PublicKey } = require('@solana/web3.js');

const connection = new Connection('https://api.mainnet-beta.solana.com');
const mintAddress = new PublicKey('CONTRACT_ADDRESS');
const merchantAddress = new PublicKey('MERCHANT_PUBLIC_KEY');

// Poll or use websocket to monitor transactions
connection.onAccountChange(merchantAddress, (accountInfo) => {
  // Handle payment confirmation
});
```

### 2. Programmatic Transfer

```javascript
import { sendSol } from './services/wallet';

// Send LUMEN programmatically
const result = await sendSol(
  'RECIPIENT_ADDRESS',
  10.5 // amount in SOL/LUMEN
);

console.log('Transaction signature:', result.signature);
```

### 3. Wallet Integration

- Use standard Solana wallet adapters (Phantom, Solflare, etc.)
- Add LUMEN as a custom token via the token mint
- Integrate with our dashboard API for balance tracking

---

## 🛠️ Tech Stack

<div align="center">

### Frontend
![Vue.js](https://img.shields.io/badge/Vue.js-3.4-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

### Backend
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.18-000000?style=for-the-badge&logo=express&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?style=for-the-badge&logo=fastapi&logoColor=white)

### Blockchain & AI
![Solana](https://img.shields.io/badge/Solana-Web3-9945FF?style=for-the-badge&logo=solana&logoColor=white)
![Web3.js](https://img.shields.io/badge/Web3.js-1.87-F16822?style=for-the-badge&logo=web3.js&logoColor=white)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.15-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-2.1-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)

### AI & Machine Learning
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-412991?style=for-the-badge&logo=openai&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-0.1-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)
![Hugging Face](https://img.shields.io/badge/Hugging%20Face-Transformers-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-1.3-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)

### Database & Storage
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-7.2-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-1.0-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

### DevOps & Tools
![Docker](https://img.shields.io/badge/Docker-24.0-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Docker Compose](https://img.shields.io/badge/Docker_Compose-2.0-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-1.28-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-1.25-009639?style=for-the-badge&logo=nginx&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-3.0-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-Cloud-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white)

</div>

---

## 🐳 Docker Setup

### Quick Start with Docker

**Development:**
```bash
docker-compose -f docker-compose.dev.yml up
```

**Production:**
```bash
docker-compose up -d --build
```

### Docker Services

- **Frontend**: Vue.js app served by Nginx (port 80)
- **Backend**: Express.js API server (port 3000)
- **Python AI Service**: FastAPI with LangChain agents (port 8000)
- **PostgreSQL**: Database (port 5432)
- **Redis**: Cache and session store (port 6379)

### Docker Commands

```bash
# Build and start all services
docker-compose up -d --build

# View logs
docker-compose logs -f [service_name]

# Stop services
docker-compose down

# Remove volumes (clean data)
docker-compose down -v

# Rebuild specific service
docker-compose up -d --build [service_name]

# Execute command in container
docker-compose exec [service_name] [command]
```

### Environment Variables

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000/api
VITE_PYTHON_API_URL=http://localhost:8000/api
NODE_ENV=production
POSTGRES_DB=lumen
POSTGRES_USER=lumen_user
POSTGRES_PASSWORD=your_password
REDIS_URL=redis://redis:6379
OPENAI_API_KEY=your_openai_api_key_here
```

See [.docker/README.md](.docker/README.md) for detailed Docker documentation.

---

## 📚 Developer Documentation

### Project Structure

```
lumen-payment-dashboard/
├── src/
│   ├── components/       # Vue components
│   │   ├── Dashboard.vue
│   │   ├── BalanceCard.vue
│   │   ├── WalletConnect.vue
│   │   └── ...
│   ├── views/           # Page views
│   │   ├── Integrations.vue
│   │   └── CustomAPIs.vue
│   ├── services/        # API & wallet services
│   │   ├── api.js
│   │   └── wallet.js
│   ├── router/          # Vue Router config
│   └── App.vue
├── server/              # Express backend
│   ├── server.js
│   └── package.json
├── public/             # Static assets
└── package.json
```

### Key Technologies

#### Frontend
- **Framework:** Vue.js 3 with Composition API
- **Build Tool:** Vite 5.0
- **Styling:** Tailwind CSS 3.3
- **Routing:** Vue Router 4
- **Icons:** Lucide Vue Next
- **Type Safety:** TypeScript 5.0

#### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js 4.18
- **Python Services:** FastAPI, Flask
- **API:** RESTful APIs with OpenAPI/Swagger

#### Blockchain & Web3
- **Blockchain:** Solana
- **SDK:** @solana/web3.js
- **Wallets:** Phantom, Solflare integration
- **Smart Contracts:** Solana Program Library (SPL)

#### AI & Machine Learning
- **ML Framework:** TensorFlow 2.15, PyTorch 2.1
- **NLP:** OpenAI GPT-4, LangChain
- **ML Libraries:** Scikit-learn, NumPy, Pandas
- **AI Services:** Hugging Face Transformers

#### Database & Storage
- **SQL:** PostgreSQL 16
- **NoSQL:** MongoDB 7.0
- **Cache:** Redis 7.2
- **BaaS:** Supabase

#### DevOps
- **Containerization:** Docker, Docker Compose
- **Web Server:** Nginx
- **Orchestration:** Kubernetes
- **CI/CD:** GitHub Actions
- **Cloud:** AWS, Vercel

### Available Scripts

```bash
# Frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Backend
npm run server       # Start backend dev server
npm run server:start # Start backend production server
```

---

## 🎨 Dashboard

The Lumen dashboard provides a comprehensive interface for managing payments, transactions, and integrations.

### Features

- **Real-time Balance Tracking** - Monitor your LUMEN balance with live updates
- **Transaction History** - View all incoming and outgoing transactions
- **Payment Methods** - Manage your payment cards and methods
- **Quick Actions** - Send, request, deposit, and scan QR codes
- **Statistics** - Revenue, customers, growth metrics
- **Wallet Integration** - Connect Phantom wallet for Solana transactions
- **Custom APIs** - Create and manage your own API endpoints

### Screenshots

<div align="center">

![Dashboard](hero.png)
*Main Dashboard View*

![Integrations](kyc.png)
*Integrations & Wallet Connection*

![Payment](paymentglobal.png)
*Payment Processing*

</div>

---

## 📊 Tokenomics

| Allocation | Percentage | Details |
|------------|------------|---------|
| **Ecosystem & Growth** | `PERCENT%` | Community incentives, partnerships |
| **Treasury / Operations** | `PERCENT%` | Operational expenses, development |
| **Team & Advisors** | `PERCENT%` | Vesting schedule with cliff periods |
| **Community & Rewards** | `PERCENT%` | Airdrops, staking rewards |
| **Liquidity & Partnerships** | `PERCENT%` | DEX liquidity, strategic partnerships |

**Total Supply:** `TOTAL_SUPPLY`  
**Circulating Supply at Launch:** `CIRCULATING_SUPPLY`

> 📄 See `docs/tokenomics.md` for detailed vesting schedules and release mechanics.

---

## 🗺️ Roadmap

### Phase 1 - Launch ✅
- [x] Token mint and initial distribution
- [x] Dashboard MVP with core features
- [x] Phantom wallet integration
- [x] API infrastructure

### Phase 2 - Integrations 🚧
- [ ] Merchant SDK and plugins
- [ ] Additional wallet integrations
- [ ] Block explorer listings
- [ ] Payment widgets

### Phase 3 - Scaling 📅
- [ ] Enterprise onboarding tools
- [ ] Advanced payment rails
- [ ] Compliance features
- [ ] Multi-signature support

### Phase 4 - Ecosystem 🔮
- [ ] Developer grants program
- [ ] Governance mechanisms
- [ ] Staking and rewards
- [ ] Cross-chain bridges

---

## 🔒 Security & Audits

Security is our top priority. We follow industry best practices:

- ✅ **Smart Contract Audits** - Independent security reviews
- ✅ **Secure Key Management** - Hardware wallet support
- ✅ **Multi-signature Treasury** - Enhanced security for funds
- ✅ **Continuous Monitoring** - Real-time threat detection
- ✅ **Bug Bounty Program** - Community-driven security

**Audit Reports:** `AUDIT_REPORT_LINK`  
**Bug Bounty:** `BUG_BOUNTY_LINK`  
**Security Contact:** `SECURITY_CONTACT_EMAIL`

---

## 📡 API Reference

### Base URL

```
https://api.lumenpay.io/v1
```

### Authentication

```http
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json
```

### Endpoints

#### Get Account Balance

```http
GET /wallet/balance
```

**Response:**
```json
{
  "wallet": "YOUR_WALLET_ADDRESS",
  "balance": "15200.54938271",
  "decimals": 9,
  "token": "LUMEN"
}
```

#### Send Payment

```http
POST /payments/send
```

**Request:**
```json
{
  "recipient": "RECIPIENT_WALLET_ADDRESS",
  "amount": "25.5",
  "referenceId": "optional-merchant-reference"
}
```

**Response:**
```json
{
  "status": "submitted",
  "signature": "4DJ92kZaxF1Uq1p..."
}
```

#### Transaction Status

```http
GET /payments/status/{signature}
```

#### List Transactions

```http
GET /wallet/transactions?limit=50
```

#### Create Payment Request

```http
POST /merchant/payment-request
```

#### Webhooks

```json
{
  "event": "payment.confirmed",
  "amount": "10",
  "signature": "4DJ92kZaxF1Uq1p...",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes** and test thoroughly
4. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
5. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request**

Please read `CONTRIBUTING.md` for detailed guidelines.

### Development Guidelines

- Follow Vue.js style guide
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure code passes linting

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Contact

<div align="center">

**Lumen - Powering the Future of Payments**

[🌐 Website](WEBSITE) • [📊 Dashboard](DASHBOARD_URL) • [📧 Email](mailto:contact@lumenpay.io) • [🐦 Twitter](https://twitter.com/lumenpay) • [💬 Discord](https://discord.gg/lumen)

**Security Contact:** `SECURITY_CONTACT_EMAIL`

---

### ⭐ Star us on GitHub!

If you find this project useful, please consider giving it a star ⭐

[![GitHub stars](https://img.shields.io/github/stars/yourusername/lumen-payment-dashboard.svg?style=social&label=Star)](https://github.com/yourusername/lumen-payment-dashboard)

---

**Built with ❤️ by the Lumen Team**

*High-performance digital asset for fast, low-cost payments on Solana*

</div>
