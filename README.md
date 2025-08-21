# Fullstack Todo (React + Spring Boot + JWT)

## Requisitos
- JDK 17
- Maven 3.9+
- Node.js 18+
- MySQL 8 o Docker

## Ejecución local
```bash
# Backend
cd backend
mvn spring-boot:run

# Frontend
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Ejecución con Docker
```bash
docker-compose up --build
```

- Frontend: http://localhost (docker) ó http://localhost:5173 (dev)
- Backend: http://localhost:8080
