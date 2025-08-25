# 🐳 Docker Setup Guide for Cult.fit

This guide explains how to run the Cult.fit application using Docker and Docker Compose.

## 📋 Prerequisites

- Docker Engine 20.10+
- Docker Compose 2.0+
- Git

## 🚀 Quick Start

### 1. Production Deployment

```bash
# Clone and navigate to project
git clone <repository-url>
cd cult.fit

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

**Access URLs:**
- **Frontend**: http://localhost
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

### 2. Development Mode

```bash
# Start development environment with hot reload
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose -f docker-compose.dev.yml logs -f
```

**Access URLs:**
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   PostgreSQL    │
│   (React)       │◄──►│   (FastAPI)     │◄──►│   Database      │
│   Port: 80/5173 │    │   Port: 8000    │    │   Port: 5432    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📁 Docker Files Structure

```
cult.fit/
├── docker-compose.yml          # Production setup
├── docker-compose.dev.yml      # Development setup
├── .dockerignore              # Docker ignore patterns
├── server/
│   ├── Dockerfile             # Production backend image
│   ├── Dockerfile.dev         # Development backend image
│   └── .env.example           # Environment template
└── client/web/
    ├── Dockerfile             # Production frontend image
    ├── Dockerfile.dev         # Development frontend image
    └── nginx.conf             # Nginx configuration
```

## ⚙️ Configuration

### Environment Variables

Create environment files:

```bash
# Backend environment
cp server/.env.example server/.env
```

**Key Variables:**
- `POSTGRES_DB_NAME`: Database name
- `POSTGRES_DB_USERNAME`: Database user
- `POSTGRES_DB_PASSWORD`: Database password
- `SECRET_KEY`: JWT secret key (change in production!)

### Database Setup

The PostgreSQL database is automatically configured with:
- **Database**: cultfit_db
- **User**: cultfit_user
- **Password**: cultfit_password
- **Port**: 5432

## 🔧 Common Commands

### Service Management
```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# Restart specific service
docker-compose restart backend

# View service status
docker-compose ps

# View logs
docker-compose logs -f [service-name]
```

### Database Operations
```bash
# Access PostgreSQL shell
docker-compose exec postgres psql -U cultfit_user -d cultfit_db

# Backup database
docker-compose exec postgres pg_dump -U cultfit_user cultfit_db > backup.sql

# Restore database
docker-compose exec -T postgres psql -U cultfit_user -d cultfit_db < backup.sql
```

### Development Commands
```bash
# Rebuild specific service
docker-compose build backend

# Run backend tests
docker-compose exec backend pytest

# Install new dependencies
docker-compose exec backend pip install package-name
docker-compose exec frontend npm install package-name
```

## 🐛 Troubleshooting

### Common Issues

**1. Port Already in Use**
```bash
# Check what's using the port
sudo lsof -i :8000
sudo lsof -i :5432

# Kill the process or change port in docker-compose.yml
```

**2. Database Connection Issues**
```bash
# Check database logs
docker-compose logs postgres

# Verify database is healthy
docker-compose exec postgres pg_isready -U cultfit_user
```

**3. Frontend Build Failures**
```bash
# Clear node_modules and rebuild
docker-compose down
docker-compose build --no-cache frontend
docker-compose up -d
```

**4. Backend Import Errors**
```bash
# Rebuild backend with fresh dependencies
docker-compose build --no-cache backend
```

### Health Checks

```bash
# Check all service health
docker-compose ps

# Test backend API
curl http://localhost:8000/

# Test database connection
docker-compose exec backend python -c "from app.config.db import engine; print('DB Connected!' if engine else 'DB Failed!')"
```

## 🔒 Security Considerations

### Production Checklist

- [ ] Change default database credentials
- [ ] Set strong `SECRET_KEY` for JWT
- [ ] Use environment-specific `.env` files
- [ ] Enable HTTPS with reverse proxy
- [ ] Set up proper firewall rules
- [ ] Regular security updates

### Environment Separation

```bash
# Production
docker-compose up -d

# Development
docker-compose -f docker-compose.dev.yml up -d

# Testing
docker-compose -f docker-compose.test.yml up -d
```
## Removing Orphaned Volumes
```bash
 docker-compose -f docker-compose.dev.yml down --remove-orphans
```
## Logs
```bash
#Frontend 
docker logs -f cultfit_frontend_dev

#Backend
docker logs -f cultfit_backend_dev

#Postgres
docker logs -f cultfit_postgres_dev
```

## 📊 Monitoring

### Resource Usage
```bash
# Monitor container resources
docker stats

# View container details
docker-compose exec backend htop
```

### Logs Management
```bash
# Rotate logs
docker-compose logs --tail=100 -f

# Export logs
docker-compose logs > application.log
```

## 🚀 Deployment Options

### 1. Local Development
- Use `docker-compose.dev.yml`
- Hot reload enabled
- Debug mode active

### 2. Production Server
- Use `docker-compose.yml`
- Optimized builds
- Security hardened

### 3. Cloud Deployment
- AWS ECS/Fargate
- Google Cloud Run
- Azure Container Instances

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/)
- [FastAPI Docker Guide](https://fastapi.tiangolo.com/deployment/docker/)
- [React Docker Best Practices](https://create-react-app.dev/docs/deployment/#docker)

---

**Need Help?** Check the main [README.md](README.md) for project-specific information.
