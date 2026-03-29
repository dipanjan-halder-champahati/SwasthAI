# 🏥 SwasthAI - Your Personal AI Health Companion

<div align="center">

**A multilingual, voice-enabled AI health companion with intelligent symptom checking, prescription management, and health memory tracking.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [Getting Started](#-getting-started) • [API Documentation](#-api-documentation) • [Deployment](#-deployment)

</div>

---

## 📋 Overview

SwasthAI is an innovative health companion application designed to make healthcare accessible to everyone, especially in rural and underserved areas. Leveraging cutting-edge AI technology, it provides intelligent health consultations, symptom analysis, prescription tracking, and personalized health insights—all in a user-friendly interface with multilingual support.

Whether it's tracking health memories, checking symptoms, managing prescriptions, or setting health reminders, SwasthAI is your trusted digital health assistant.

---

## ✨ Features

### 🤖 AI-Powered Health Assistance
- **Intelligent Symptom Checker**: Analyze symptoms using advanced AI to get health insights
- **Health Memory**: Store and retrieve health records and medical history
- **AI Consultation**: Get personalized health recommendations powered by Google Gemini

### 🎤 Voice Integration
- **Speech-to-Text**: Dictate your symptoms and health concerns hands-free
- **Text-to-Speech**: Listen to health recommendations and guidance

### 📋 Health Management
- **Prescription Tracking**: Manage and organize your prescriptions
- **Reminder System**: Never miss medications with smart health reminders
- **Health Profile**: Maintain a comprehensive health profile with intake forms

### 🌐 User Experience
- **Multilingual Support**: Available in multiple languages for wider accessibility
- **Responsive Design**: Beautiful UI built with React + Tailwind CSS
- **Secure Authentication**: Powered by Clerk for robust user authentication
- **Real-time Updates**: Instant data synchronization across devices

### 📊 Dashboard
- Personalized health insights and analytics
- Quick health status overview
- Recent health activities and history

---

## 🛠 Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Next-generation build tool  
- **Tailwind CSS** - Utility-first CSS styling
- **Framer Motion** - Smooth animations
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Clerk** - Authentication & user management
- **React Hot Toast** - Notification system
- **Lucide React** - Icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database (Atlas Cloud)
- **Mongoose** - MongoDB object modeling
- **Google Generative AI (Gemini)** - AI capabilities
- **Clerk Express** - Backend authentication
- **JWT** - Token-based authentication
- **Multer** - File upload handling
- **Helmet** - Security middleware
- **Express Rate Limiting** - API protection
- **CORS** - Cross-origin resource sharing

### DevOps & Deployment
- **Vercel** - Cloud deployment platform
- **MongoDB Atlas** - Cloud database hosting

---

## 📦 Project Structure

```
swasthai/
├── client/                          # Frontend application (React + Vite)
│   ├── src/
│   │   ├── components/             # Reusable React components
│   │   │   ├── auth/               # Authentication components
│   │   │   ├── branding/           # Brand assets
│   │   │   ├── common/             # Common components
│   │   │   ├── layout/             # Layout components
│   │   │   ├── ui/                 # UI components
│   │   │   └── voice/              # Voice feature components
│   │   ├── pages/                  # Page components
│   │   ├── context/                # React context (Auth, Health, Language, Theme)
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── services/               # API services
│   │   ├── utils/                  # Utility functions
│   │   ├── constants/              # Constants and configurations
│   │   ├── locales/                # Multilingual translations
│   │   ├── App.jsx                 # Main app component
│   │   └── main.jsx                # Entry point
│   ├── public/                     # Static assets
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env                        # Environment variables
│
├── server/                          # Backend API (Node.js + Express)
│   ├── src/
│   │   ├── controllers/            # Business logic
│   │   ├── models/                 # Mongoose schemas
│   │   ├── routes/                 # API routes
│   │   ├── services/               # External services (AI, LLM)
│   │   ├── middleware/             # Express middleware
│   │   ├── config/                 # Configuration files
│   │   ├── prompts/                # AI prompts
│   │   ├── utils/                  # Utility functions
│   │   ├── server.js               # Main server file
│   │   └── httpApp.js              # Express app setup
│   ├── uploads/                    # File uploads directory
│   ├── package.json
│   ├── vercel.json
│   └── .env                        # Environment variables
│
├── login-dom.html                  # Login page template
└── README.md                       # This file
```

---

## 🚀 Prerequisites

Before getting started, ensure you have:

- **Node.js** (v20.x or higher)
- **npm** or **yarn** package manager
- **MongoDB Atlas** account (free tier available)
- **Clerk** account for authentication
- **Google Generative AI** API key (Gemini)
- **Git** installed on your machine

---

## 📥 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/dipanjan-halder-champahati/SwasthAI.git
cd swasthai
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=your_mongodb_atlas_connection_string

# Clerk Authentication
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

# Google Generative AI (Gemini)
GOOGLE_API_KEY=your_google_generative_ai_api_key

# Server URL (for CORS)
SERVER_URL=http://localhost:5000
CLIENT_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
cd ../client
npm install
```

Create a `.env` file in the `client` directory:

```env
# Vite
VITE_API_URL=http://localhost:5000/api

# Clerk
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

---

## 🎯 Getting Started

### Start the Backend Server

```bash
cd server
npm run dev
```

The backend server will start at `http://localhost:5000`

### Start the Frontend Development Server

In a new terminal:

```bash
cd client
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `POST /auth/logout` - User logout

### Health Memory Endpoints
- `GET /health/memory` - Get health memories
- `POST /health/memory` - Create new health memory
- `PUT /health/memory/:id` - Update health memory
- `DELETE /health/memory/:id` - Delete health memory

### Symptom Checker Endpoints
- `POST /symptom/check` - Analyze symptoms with AI
- `GET /symptom/history` - Get symptom history

### Prescription Endpoints
- `GET /prescription` - Get prescriptions
- `POST /prescription` - Add new prescription
- `PUT /prescription/:id` - Update prescription
- `DELETE /prescription/:id` - Delete prescription

### Reminder Endpoints
- `GET /reminder` - Get reminders
- `POST /reminder` - Create new reminder
- `PUT /reminder/:id` - Update reminder
- `DELETE /reminder/:id` - Delete reminder

---

## 🔨 Development Commands

### Backend Commands
```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start
```

### Frontend Commands
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

---

## 📁 Database Models

### User Model
- User authentication and profile information
- Health preferences
- Language preferences

### Health Memory Model
- Stores health records and medical history
- Associated with user

### Prescription Model
- Tracks medications and prescriptions
- Dosage and frequency information
- Reminders

### Reminder Model
- Health reminders and notifications
- Medication schedules
- Appointment reminders

---

## 🌍 Multilingual Support

SwasthAI supports multiple languages. Language preferences are managed through:
- **Language Context**: Global language state management
- **Localization Files**: Translation strings in `/client/src/locales/`
- **Language Picker**: UI component to switch languages

---

## 🔐 Security Features

- **Helmet.js**: HTTP security headers
- **Rate Limiting**: API endpoint protection
- **CORS**: Cross-origin resource sharing configuration
- **JWT Tokens**: Secure token-based authentication
- **Environment Variables**: Sensitive data protection
- **Clerk Authentication**: Enterprise-grade user management

---

## 🚀 Deployment

### Deploy to Vercel

This is a monorepo with separate frontend and backend. Deploy each as individual Vercel projects:

#### Frontend Deployment
```bash
cd client
npm run build
# Deploy to Vercel
vercel deploy --prod
```

#### Backend Deployment
```bash
cd server
# Deploy to Vercel
vercel deploy --prod
```

#### Configure Environment Variables
Set the following environment variables in your Vercel project settings:

**Frontend (.env)**
```
VITE_API_URL=your_deployed_backend_url
VITE_CLERK_PUBLISHABLE_KEY=your_key
```

**Backend (.env)**
```
MONGODB_URI=your_mongodb_connection_string
CLERK_SECRET_KEY=your_key
GOOGLE_API_KEY=your_key
CLIENT_URL=your_deployed_frontend_url
```

---

## 📝 Environment Variables Reference

### Server Environment Variables
| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | No (default: 5000) |
| `NODE_ENV` | Environment (development/production) | Yes |
| `MONGODB_URI` | MongoDB Atlas connection string | Yes |
| `CLERK_SECRET_KEY` | Clerk secret key | Yes |
| `CLERK_PUBLISHABLE_KEY` | Clerk publishable key | Yes |
| `GOOGLE_API_KEY` | Google Generative AI API key | Yes |
| `SERVER_URL` | Server URL for CORS | Yes |
| `CLIENT_URL` | Client URL for CORS | Yes |

### Client Environment Variables
| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API URL | Yes |
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk publishable key | Yes |

---

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Verify your MongoDB Atlas connection string
- Ensure your IP address is whitelisted in MongoDB Atlas
- Check network connectivity

**Clerk Authentication Issues**
- Verify Clerk keys are correct
- Check Clerk dashboard for application setup

**CORS Errors**
- Ensure CLIENT_URL and SERVER_URL are correctly configured
- Verify CORS middleware is properly set up

**API Connection Issues**
- Ensure VITE_API_URL matches your backend URL
- Check that backend server is running
- Verify firewall settings

---

## 📚 Additional Resources

- [Clerk Documentation](https://clerk.com/docs)
- [Google Generative AI](https://ai.google.dev)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)

---

## 🤝 Contributing

Contributions are welcome! Here's how to contribute:

1. **Fork the Repository**
   ```bash
   git clone https://github.com/your-username/SwasthAI.git
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Your Changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Test your changes thoroughly

4. **Commit Your Changes**
   ```bash
   git commit -m "Add your descriptive commit message"
   ```

5. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Describe your changes clearly
   - Reference any related issues

---

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

---

## 💬 Support

For questions, issues, or suggestions:
- Create an issue on GitHub
- Contact through GitHub discussions

---

## 🎉 Acknowledgments

Built with passion for making healthcare accessible to everyone. Special thanks to all contributors and the open-source community.

---

<div align="center">

**Made with ❤️ for better healthcare**

[⬆ back to top](#-swasthai---your-personal-ai-health-companion)

</div>

6. Start the frontend:

```bash
cd client
npm run dev
```

The frontend runs on `http://localhost:3000` and proxies `/api` requests to the backend on `http://localhost:5000`.

## Environment Variables

### `server/.env`

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
MONGODB_DB_NAME=swasthai
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-2.5-flash
CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key
CLERK_SECRET_KEY=your-clerk-secret-key
CLERK_JWT_KEY=your-clerk-jwt-key-optional
CLIENT_URL=http://localhost:3000,http://127.0.0.1:3000
MONGODB_REQUIRED=false
```

`CLIENT_URL` accepts a comma-separated allowlist, and wildcard `*` values are supported for preview URLs.

Example:

```env
CLIENT_URL=http://localhost:3000,http://127.0.0.1:3000,https://your-frontend-project.vercel.app,https://your-frontend-project-git-*.vercel.app
```

### `client/.env`

```env
VITE_API_URL=/api
VITE_CLERK_PUBLISHABLE_KEY=your-clerk-publishable-key
```

For local development keep `VITE_API_URL=/api`.

For the deployed frontend, change it to your backend Vercel URL:

```env
VITE_API_URL=https://your-api-project.vercel.app/api
```

## Deploy to Vercel

Do not deploy the repo root. Deploy the two apps separately.

### 1. Deploy the backend

Create a new Vercel project with the root directory set to `server`.

Set these environment variables in the Vercel dashboard:

- `MONGODB_URI`
- `MONGODB_DB_NAME`
- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `CLERK_JWT_KEY`
- `CLIENT_URL`
- `MONGODB_REQUIRED=true`

The backend includes a `server/vercel.json` rewrite so your API stays available under `/api/*`.

Example deployed health check:

```text
https://your-api-project.vercel.app/api/health-check
```

### 2. Deploy the frontend

Create a second Vercel project with the root directory set to `client`.

Set these environment variables:

- `VITE_CLERK_PUBLISHABLE_KEY`
- `VITE_API_URL=https://your-api-project.vercel.app/api`

The frontend includes `client/vercel.json` so React Router deep links work after deployment.

### 3. Update backend CORS

After the frontend project is created, add its production URL to the backend `CLIENT_URL`.

Example:

```env
CLIENT_URL=https://your-frontend-project.vercel.app
```

If you want preview deployments to work too, include a wildcard preview pattern:

```env
CLIENT_URL=https://your-frontend-project.vercel.app,https://your-frontend-project-git-*.vercel.app
```

## GitHub Checklist

Before pushing:

- Keep `client/.env` and `server/.env` out of Git
- Review `.gitignore`
- Make sure you are not committing `node_modules`, `dist`, logs, screenshots, or local debug files

Suggested commands:

```bash
git init
git add .
git commit -m "Prepare SwasthAI for deployment"
```

## Notes

- Node.js `20.x` is pinned in both apps for deployment consistency.
- The previous root-level Vercel Services config was removed because it depends on an experimental Vercel feature and is less reliable for a public hackathon submission.
- Prescription uploads already use in-memory buffers, which is safe for serverless deployment.
