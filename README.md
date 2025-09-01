# CRIT Music Platform

A full-stack music platform built with React, Node.js, and MongoDB, featuring user authentication, music streaming, and e-commerce capabilities.

## 🎵 Features

- **User Authentication**: Secure login/register system with JWT tokens
- **Music Streaming**: Audio player with play/pause controls
- **E-commerce**: Shopping cart and checkout with Stripe integration
- **Admin Dashboard**: Manage products, users, and orders
- **Responsive Design**: Modern UI that works on all devices
- **Docker Support**: Easy deployment with Docker and Docker Compose

## 🚀 Tech Stack

### Frontend
- React 17
- React Router for navigation
- Axios for API calls
- Stripe for payment processing
- React Audio Player for music streaming

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT authentication
- Multer for file uploads
- Stripe API integration

### Infrastructure
- Docker containerization
- Nginx for frontend serving
- MongoDB database

## 📋 Prerequisites

- Node.js (v16 or higher)
- Docker and Docker Compose
- MongoDB (or use Docker)
- Stripe account for payments

## 🛠️ Installation

### Option 1: Docker (Recommended)

1. Clone the repository:
```bash
git clone https://github.com/1jaswh/Crit-music-platform.git
cd Crit-music-platform
```

2. Create environment variables:
```bash
# Backend .env file
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration
```

3. Build and run with Docker:
```bash
docker-compose up --build
```

### Option 2: Local Development

1. Install dependencies:
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

2. Set up environment variables and start services:
```bash
# Backend
cd backend
npm start

# Frontend (in new terminal)
cd frontend
npm start
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crit-music
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

### Stripe Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your API keys from the Stripe dashboard
3. Add them to your environment variables

## 📱 Usage

1. **Register/Login**: Create an account or sign in
2. **Browse Music**: Explore the music catalog
3. **Listen**: Use the audio player to stream music
4. **Purchase**: Add items to cart and checkout
5. **Admin**: Access admin panel for management (admin users only)

## 🐳 Docker Commands

```bash
# Build images
docker-compose build

# Start services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild without cache
docker-compose build --no-cache
```

## 📁 Project Structure

```
CRIT/
├── backend/                 # Node.js backend
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Authentication middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   └── server.js          # Main server file
├── frontend/               # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   └── services/      # API services
│   └── package.json
├── docker-compose.yml      # Docker services
└── README.md
```

## 🔒 Security Features

- JWT-based authentication
- Password hashing
- Protected admin routes
- Input validation and sanitization
- CORS configuration

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📈 Deployment

### Production Deployment

1. Set production environment variables
2. Build production images:
```bash
docker-compose -f docker-compose.prod.yml build
```

3. Deploy to your server:
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Environment-Specific Configs

- `docker-compose.yml` - Development
- `docker-compose.prod.yml` - Production (create this)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](https://github.com/1jaswh/Crit-music-platform/issues) page
2. Create a new issue with detailed information
3. Include error logs and steps to reproduce

## 🙏 Acknowledgments

- React team for the amazing framework
- Node.js community for backend tools
- Stripe for payment processing
- MongoDB for the database solution

---

**Made with ❤️ by the CRIT team**