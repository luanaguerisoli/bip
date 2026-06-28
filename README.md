# Maker Lab Project (Poalab)

This repository contains a small web application created for Poalab — the maker lab of Instituto Federal do Rio Grande do Sul. The project integrates a Java Spring Boot backend with a React + Vite frontend. The repository structure and an in-progress build were used as inspiration for this work.

**Repository structure (top-level):**
- `backend/` — Spring Boot application (Maven)
- `frontend/` — React application scaffolded with Vite

**Technologies used**
- Backend: Java 17, Spring Boot, Spring Data JPA, H2 (in-memory) database, Maven
- Frontend: React 19, Vite, react-router-dom
- Tooling: Maven wrapper (`mvnw` / `mvnw.cmd`) and Node.js / npm

Requirements
- Java Development Kit (JDK) 17 or newer
- Maven (optional if you use the provided Maven wrapper)
- Node.js (recommended: 18+ LTS) and `npm` or `yarn`

Running the project (development)

1. Start the backend

Windows (using the included Maven wrapper):

```
cd backend
mvnw.cmd spring-boot:run
```

macOS / Linux (using the included Maven wrapper):

```
cd backend
./mvnw spring-boot:run
```

Or, if you have Maven installed system-wide:

```
cd backend
mvn spring-boot:run
```

The backend defaults to port `8080`.

2. Start the frontend

```
cd frontend
npm install
npm run dev
```

The Vite dev server typically runs on port `5173`.

Building for production

- Backend (package):

```
cd backend
./mvnw package    # or mvnw.cmd package on Windows
```

- Frontend (build):

```
cd frontend
npm run build
```

Notes
- The backend uses an in-memory H2 database by default for development and testing; adjust `application.properties` in `backend/src/main/resources` to connect a persistent database if needed.
- Ports and other configuration can be changed via `application.properties` (backend) and the Vite config (frontend).

Acknowledgements
- This project was created for Poalab — the maker lab of Instituto Federal do Rio Grande do Sul.
- Parts of the repository and an in-progress build were used as inspiration for the implementation.

If you want, I can also add a quick `README` badge, run scripts, or create a `dev` script that starts backend and frontend together.
