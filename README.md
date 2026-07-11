# Smart Trip Planner

Full stack trip planner project with a React + Tailwind CSS frontend and Spring Boot REST API backend.

## Project Structure

```text
TripPlannerProject/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   └── icons/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── package.json
├── backend/
│   ├── src/main/java/com/tripplanner/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── model/
│   │   ├── dto/
│   │   ├── security/
│   │   └── TripPlannerApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
└── README.md
```

## Run Backend

Open a terminal in the backend folder:

```bash
cd backend
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

API base URL:

```text
http://localhost:8080/api
```

## Run Frontend

Open another terminal in the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://127.0.0.1:5173
```

## API Endpoints

```text
POST   /api/auth/register
POST   /api/auth/login
GET    /api/trips
POST   /api/trips
GET    /api/trips/{id}
PUT    /api/trips/{id}
DELETE /api/trips/{id}
```

The current backend uses in-memory demo data. Data resets when the backend restarts.
