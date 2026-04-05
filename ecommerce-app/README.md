# E-Commerce System — Full Stack Monorepo

Website + Admin Panel (One Domain) + React Native Mobile App

## Stack
- **Frontend Web**: React 18.3, React Router v7, Tailwind CSS, Axios, React Query v5
- **Frontend Mobile**: React Native 0.76, Expo SDK 52, Expo Router v4, Gluestack UI
- **Backend**: Node.js 20, Express 4.21, Sequelize 6, MySQL 8, TypeScript 5.7
- **Real-time**: Socket.io v4 + Redis pub/sub adapter
- **Payments**: PhonePe | Razorpay | Stripe (Strategy Pattern)
- **Shipping**: Shiprocket | Manual (Pluggable)
- **Push**: Firebase Cloud Messaging (FCM)
- **Storage**: AWS S3 v3 SDK

## Quick Start

```bash
# 1. Clone
git clone <repo> && cd ecommerce-app

# 2. Backend
cd server && npm install && cp .env.example .env
npx sequelize-cli db:create && npx sequelize-cli db:migrate && npx sequelize-cli db:seed:all
npm run dev

# 3. Frontend
cd ../client && npm install && cp .env.example .env && npm run dev

# 4. Mobile
cd ../mobile && npm install && cp .env.example .env && npx expo start
```

## Default Credentials
| Role     | Email                | Password  |
|----------|----------------------|-----------|
| Admin    | admin@store.com      | Admin@123 |
| Customer | customer@test.com    | Test@123  |
| Vendor   | vendor@test.com      | Test@123  |

## Structure
```
ecommerce-app/
├── client/     React Web (Website + Admin Panel)
├── server/     Node.js Backend
├── mobile/     React Native Expo App
├── shared/     Shared types, services, validations
└── .github/    CI/CD workflows
```
