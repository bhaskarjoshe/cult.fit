# Cult.fit - Fitness Membership Platform

A comprehensive fitness membership platform that provides users with flexible pass-based access to fitness centers across multiple cities. Built with modern web technologies and following best practices for scalability and maintainability.

## 🎯 Project Overview

Cult.fit is a full-stack web application that replicates the core functionality of a fitness membership platform. It enables users to discover fitness centers, purchase flexible passes, book workout sessions, and manage their fitness journey through an intuitive interface.

##  🚀 Loom Video Demo -
[https://www.loom.com/share/d3eefa94239a49fc9d3371c2aff8e94c?sid=1ae20a75-a05b-428d-928e-8174cea9c934](https://www.loom.com/share/d3eefa94239a49fc9d3371c2aff8e94c?sid=1ae20a75-a05b-428d-928e-8174cea9c934)

### Key Features

- **🔐 User Authentication** - Secure signup/login with JWT tokens
- **📍 Location-Based Discovery** - Find fitness centers by city
- **🎫 Flexible Pass System** - Multiple subscription tiers (1-24 months)
- **📅 Booking Management** - Reserve and cancel workout sessions
- **👤 Profile Management** - Personal dashboard and health tracking
- **📊 Health Insights** - BMI calculator with recommendations
- **📝 Content Hub** - Fitness blogs and wellness content

## 🏗️ Architecture

### Tech Stack

**Backend:**
- **FastAPI** - Modern Python web framework
- **PostgreSQL** - Primary database
- **SQLAlchemy** - ORM for database operations
- **JWT** - Authentication and authorization
- **Pytest** - Testing framework

**Frontend:**
- **React 19** - Component-based UI library
- **TypeScript** - Type-safe JavaScript
- **TailwindCSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **Zustand** - State management
- **Axios** - HTTP client

### Project Structure

```
cult.fit/
├── server/                 # Backend API
│   ├── app/
│   │   ├── config/        # Database, security, logging
│   │   ├── models/        # SQLAlchemy models
│   │   ├── routes/        # API endpoints
│   │   ├── schemas/       # Pydantic schemas
│   │   ├── services/      # Business logic
│   │   └── main.py        # FastAPI application
│   ├── tests/             # Comprehensive test suite
│   └── pyproject.toml     # Python dependencies
├── client/
│   └── web/               # React frontend
├── product/               # Documentation
│   ├── spec.md           # Product specification
│   ├── architecture.md   # Technical architecture
│   └── api_spec.md       # API documentation
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- PostgreSQL 12+
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cult.fit/server
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -e .
   ```

4. **Environment configuration**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials and secret key
   ```

5. **Database setup**
   ```bash
   # Create PostgreSQL database
   createdb cultfit_db
   
   # Run migrations (tables will be created automatically)
   python -m app.main
   ```

6. **Start the server**
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd ../client/web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

The application will be available at:
- **Backend API**: http://localhost:8000
- **Frontend**: http://localhost:5173
- **API Documentation**: http://localhost:8000/docs

## 📊 Database Schema

### Core Tables

**Users** - User accounts and profiles
```sql
- id (PK), name, email (unique), password (hashed)
- age, gender, height, weight, goal
```

**Centers** - Fitness center locations
```sql
- id (PK), name, address, city
- latitude, longitude, contact, created_at
```

**Bookings** - Workout session reservations
```sql
- id (PK), user_id (FK), center_id (FK)
- day, time, status, created_at
- UNIQUE(user_id, center_id, day, time)
```

**Passes** - Available membership plans
```sql
- id (PK), name, description, features (JSON)
- price_1_month, price_3_month, ..., price_24_month
- created_at, updated_at
```

**Pass Bookings** - User pass purchases
```sql
- id (PK), user_id (FK), pass_id (FK)
- city, start_date, amount, selected_plan
- created_at, updated_at
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - User authentication
- `GET /api/auth/profile` - Get user profile (protected)

### Centers
- `GET /api/centers/cities` - List all cities with centers
- `GET /api/centers/{city}` - Get centers in specific city

### Bookings
- `POST /api/bookings/` - Create workout booking (protected)
- `GET /api/bookings/` - Get user's bookings (protected)
- `DELETE /api/bookings/{id}` - Cancel booking (protected)

### Passes
- `GET /api/passes/` - List all available passes
- `GET /api/passes/{id}` - Get specific pass details

### Pass Bookings
- `POST /api/pass_booking/` - Purchase a pass (protected)
- `GET /api/pass_booking/` - Get user's pass purchases (protected)

## 🧪 Testing

The project includes comprehensive test coverage (93%+) with unit, integration, and API tests.

### Running Tests

```bash
# Backend tests
cd server
pytest -v                           # Run all tests
pytest --cov=app --cov-report=term-missing  # With coverage

# Frontend tests
cd client/web
npm test
```

### Test Structure

```
tests/
├── app/
│   ├── config/           # Configuration tests
│   ├── routes/           # API endpoint tests
│   ├── services/         # Business logic tests
│   └── conftest.py       # Test fixtures
```

## 🔒 Security Features

- **Password Hashing** - Bcrypt for secure password storage
- **JWT Authentication** - Stateless token-based auth
- **Input Validation** - Pydantic schemas for request validation
- **SQL Injection Protection** - SQLAlchemy ORM usage
- **CORS Configuration** - Controlled cross-origin requests




### Development Guidelines

- Follow PEP 8 for Python code
- Use TypeScript for frontend development
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

## 📝 API Documentation

Detailed API documentation is available at:
- **Interactive Docs**: http://localhost:8000/docs (Swagger UI)
- **ReDoc**: http://localhost:8000/redoc
- **Specification**: [product/api_spec.md](product/api_spec.md)

## 📋 Environment Variables

Create a `.env` file in the server directory:

```env
# Database
POSTGRES_DB_NAME=cultfit_db
POSTGRES_DB_USERNAME=your_username
POSTGRES_DB_PASSWORD=your_password
POSTGRES_DB_HOST=localhost
POSTGRES_DB_PORT=5432

# Security
SECRET_KEY=your-super-secret-jwt-key

# Optional
DEBUG=true
LOG_LEVEL=INFO
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify PostgreSQL is running
   - Check database credentials in `.env`
   - Ensure database exists

2. **JWT Token Issues**
   - Verify SECRET_KEY is set in environment
   - Check token expiration (default: 60 minutes)

3. **CORS Errors**
   - Frontend and backend running on different ports
   - CORS is configured to allow all origins in development

## 📊 Project Stats

- **Backend**: 561 lines of code, 93% test coverage
- **Test Suite**: 86 tests covering all major functionality
- **API Endpoints**: 12 endpoints across 5 modules
- **Database Tables**: 5 core tables with proper relationships

## 📚 Additional Resources

- [Product Specification](product/spec.md)
- [Technical Architecture](product/architecture.md)
- [API Documentation](product/api_spec.md)


---

**Happy Coding! 🚀**