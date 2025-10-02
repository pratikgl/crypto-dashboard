# 🚀 Crypto Dashboard

A modern full-stack crypto price dashboard built with **Next.js 14** and **FastAPI**, featuring JWT authentication, real-time data, and responsive design.

![Crypto Dashboard](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111-green?style=for-the-badge&logo=fastapi)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 🔐 **JWT Authentication** with HttpOnly cookies
- 🛡️ **Protected Routes** with middleware
- 📊 **Real-time Crypto Data** from CoinGecko API
- 🎨 **Modern UI** with Tailwind CSS & shadcn-style components
- ⚡ **Rate Limiting** with graceful fallback to mock data
- 📱 **Responsive Design** for all devices
- 🔄 **Auto-redirect** for authenticated users
- ⚠️ **Error Handling** with user-friendly messages

## 🏗️ Architecture

```
crypto-dashboard/
├── backend/                 # FastAPI server
│   ├── src/
│   │   ├── main.py         # FastAPI app & CORS
│   │   ├── core/           # JWT authentication
│   │   ├── models/         # User models & database
│   │   └── routes/         # API endpoints
│   └── requirements.txt    # Python dependencies
├── frontend/               # Next.js 14 app
│   ├── app/                # App Router pages
│   │   ├── api/            # Next.js API routes
│   │   ├── dashboard/      # Protected dashboard
│   │   └── login/          # Login page
│   ├── middleware.ts       # Route protection
│   └── package.json        # Node dependencies
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **Yarn**
- **Python** 3.8+ and **pip**
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/crypto-dashboard.git
cd crypto-dashboard
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
export JWT_SECRET_KEY="your-super-secret-jwt-key-change-this-in-production"
export FRONTEND_ORIGIN="http://localhost:3000"

# Start the server
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

**Backend will be running at:** http://localhost:8000

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies (if behind corporate proxy)
export NODE_TLS_REJECT_UNAUTHORIZED=0
yarn install --network-timeout 600000

# Create environment file
echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:8000" > .env.local

# Start the development server
yarn dev
```

**Frontend will be running at:** http://localhost:3000

### 4. Access the Application

1. Open http://localhost:3000
2. Click "Login"
3. Use demo credentials:
   - **Email:** `demo@example.com`
   - **Password:** `password123`
4. Explore the dashboard with live crypto prices!

## 🔧 Environment Variables

### Backend (.env)
```env
JWT_SECRET_KEY=your-super-secret-jwt-key-change-this-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=120
FRONTEND_ORIGIN=http://localhost:3000
PORT=8000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## 📚 API Documentation

- **Swagger UI:** http://localhost:8000/docs
- **Health Check:** http://localhost:8000/health

### Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/health` | Health check | ❌ |
| POST | `/auth/login` | User login | ❌ |
| GET | `/profile` | User profile | ✅ |
| GET | `/prices/` | Crypto prices | ❌ |

## 🛠️ Development

### Backend Development

```bash
cd backend
source .venv/bin/activate
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Development

```bash
cd frontend
yarn dev
```

### Running Tests

```bash
# Backend tests
cd backend
python -m pytest

# Frontend tests
cd frontend
yarn test
```

## 🚀 Deployment

### Backend (FastAPI)

#### Option 1: Docker
```bash
cd backend
docker build -t crypto-dashboard-api .
docker run -p 8000:8000 -e JWT_SECRET_KEY=your-secret crypto-dashboard-api
```

#### Option 2: Python Direct
```bash
cd backend
pip install -r requirements.txt
uvicorn src.main:app --host 0.0.0.0 --port 8000
```

#### Option 3: Cloud Platforms
- **Railway:** Connect GitHub repo, auto-deploy
- **Render:** Connect GitHub repo, auto-deploy
- **Heroku:** Add Procfile, deploy via CLI

### Frontend (Next.js)

#### Option 1: Vercel (Recommended)
```bash
cd frontend
npx vercel --prod
```

#### Option 2: Netlify
```bash
cd frontend
yarn build
# Upload dist folder to Netlify
```

#### Option 3: Self-hosted
```bash
cd frontend
yarn build
yarn start
```

## 🔒 Security Features

- **JWT Tokens** with configurable expiration
- **HttpOnly Cookies** prevent XSS attacks
- **CORS Protection** with whitelisted origins
- **Rate Limiting** prevents API abuse
- **Input Validation** with Pydantic models
- **Error Handling** without sensitive data exposure

## 🎨 UI Components

- **Responsive Grid** for crypto cards
- **Loading States** with spinners
- **Error Messages** with retry options
- **Success Indicators** for actions
- **Dark Theme** with modern styling
- **Mobile-First** design approach

## 📊 Data Sources

- **CoinGecko API** for real-time crypto prices
- **Fallback Mock Data** when API is rate-limited
- **Automatic Retry** with exponential backoff
- **Caching** to reduce API calls

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [CoinGecko](https://coingecko.com) for the crypto data API
- [Next.js](https://nextjs.org) for the React framework
- [FastAPI](https://fastapi.tiangolo.com) for the Python API framework
- [Tailwind CSS](https://tailwindcss.com) for the styling framework

## 📞 Support

If you encounter any issues:

1. Check the [Issues](https://github.com/YOUR_USERNAME/crypto-dashboard/issues) page
2. Create a new issue with detailed description
3. Include error logs and environment details

---

**Made with ❤️ by [Your Name]**