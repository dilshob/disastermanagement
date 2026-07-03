# Disaster Management System

A full-stack disaster management system built with React (frontend) and Spring Boot WebFlux (backend).

## Project Structure

```
disaster-management/
├── frontend/          # React application
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── backend/           # Spring Boot WebFlux API
    ├── src/main/java/com/disaster/management/
    │   ├── DisasterManagementApplication.java
    │   ├── controller/
    │   │   └── DisasterController.java
    │   ├── model/
    │   │   └── Disaster.java
    │   ├── repository/
    │   │   └── DisasterRepository.java
    │   └── service/
    │       └── DisasterService.java
    ├── src/main/resources/
    │   └── application.properties
    └── pom.xml
```

## Prerequisites

- **Frontend**: Node.js 18+ and npm
- **Backend**: Java 17+, Maven, MongoDB

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Make sure MongoDB is running locally on port 27017:
   ```bash
   # If using Docker
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

3. Build and run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will start on `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/disasters` | Get all disasters |
| GET | `/api/disasters/{id}` | Get disaster by ID |
| POST | `/api/disasters` | Create a new disaster |
| PUT | `/api/disasters/{id}` | Update a disaster |
| DELETE | `/api/disasters/{id}` | Delete a disaster |
| GET | `/api/disasters/severity/{severity}` | Filter by severity |
| GET | `/api/disasters/type/{type}` | Filter by type |

## Features

- **Report Disasters**: Create new disaster reports with name, type, severity, location, and description
- **View Active Disasters**: See all reported disasters in real-time
- **Filter by Severity**: View disasters based on severity level (low, medium, high, critical)
- **Filter by Type**: View disasters based on type (earthquake, flood, hurricane, wildfire, tsunami, drought)
- **Reactive Backend**: Built with Spring WebFlux for non-blocking, reactive programming
- **MongoDB Integration**: Uses MongoDB for data persistence with reactive drivers

## Technology Stack

### Frontend
- React 18
- Vite (build tool)
- CSS for styling

### Backend
- Spring Boot 3.2.1
- Spring WebFlux (reactive web framework)
- Spring Data MongoDB Reactive
- Lombok
- Maven

## Development

### Running in Production

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Build the backend:
   ```bash
   cd backend
   mvn clean package
   ```

3. Run the backend JAR:
   ```bash
   java -jar target/disaster-management-0.0.1-SNAPSHOT.jar
   ```

## License

MIT
