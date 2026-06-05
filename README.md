# Smart Interview Preparation Platform

A full-stack platform for technical and HR interview preparation. Students can practice with randomized mock interviews, receive instant heuristic/AI feedback reports with scores, and track topic-wise performance progress charts.

---

## Workspace Structure
- **`frontend/`**: Beautiful glassmorphic single page web application (`index.html`, `styles.css`, `app.js`). Runs in Chrome directly.
- **`backend/`**: Enterprise-ready Java Spring Boot REST service.
- **`database/`**: MySQL schema setup and seeding scripts.

---

## 1. How to Run the Frontend (Immediate Test / Simulation Mode)

The frontend features a **High-Fidelity Simulation Mode** using browser `localStorage`. It simulates user registration, credentials, question bank searching, live interviews with ticking timers, heuristic grading evaluations, score tracking, charts, and PDF reporting.

**Steps to run:**
1. Locate the file `frontend/index.html` in your workspace (`c:\Users\ELCOT\project1\frontend\index.html`).
2. Double-click to open it in **Google Chrome** (or drag the file into an open Chrome tab).
3. **Log in with test student credentials:**
   - **Username**: `student1`
   - **Password**: `password123`
4. Or, **Log in with admin credentials** to manage questions:
   - **Username**: `admin`
   - **Password**: `password123`

*Tip: If you use VS Code, you can right-click `index.html` and select **"Open with Live Server"** to host it locally.*

---

## 2. How to Set Up the Database (MySQL)

Ensure MySQL Server is installed and running, then execute the setup scripts:
1. Log in to your MySQL command line or client (e.g., MySQL Workbench):
   ```sql
   mysql -u root -p
   ```
2. Run the schema script to create tables:
   ```sql
   SOURCE c:/Users/ELCOT/project1/database/schema.sql;
   ```
3. Run the seed data script to populate interview categories and questions:
   ```sql
   SOURCE c:/Users/ELCOT/project1/database/seed_data.sql;
   ```

---

## 3. How to Run the Backend (Java Spring Boot)

The backend uses Maven for dependency management and requires **Java JDK 17** (or above) and **Maven**.

1. Navigate to the backend directory:
   ```bash
   cd c:/Users/ELCOT/project1/backend
   ```
2. Build the project and package the application:
   ```bash
   mvn clean package
   ```
3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
   *The server will boot and listen on port `http://localhost:8080`.*

---

## 4. REST API Endpoint Mapping

The frontend (`app.js`) automatically detects if the backend is running on port `8080`. If it is online, it will seamlessly route requests to the REST APIs using JWT tokens:

### Authentication
- `POST /api/auth/register` : Student registration.
- `POST /api/auth/login` : User authentication (returns JWT bearer token).

### Questions
- `GET /api/questions` : Lists all questions (supports search/filter params `category`, `difficulty`, `keyword`).
- `POST /api/admin/questions` : [Admin only] Create a new question.
- `PUT /api/admin/questions/{id}` : [Admin only] Update an existing question.
- `DELETE /api/admin/questions/{id}` : [Admin only] Delete a question.

### Mock Interviews
- `POST /api/interviews/start` : Initiates a timed session, returns 5 random questions.
- `POST /api/interviews/{id}/submit` : Grades user text answers and compiles the AI feedback report.
- `GET /api/interviews/history` : Fetches user session attempt logs.
- `GET /api/interviews/{id}/report` : Loads detailed scorecard evaluations.

### Scores & Analytics
- `GET /api/scores/analysis` : Obtains student subject-wise success averages.
- `GET /api/scores/leaderboard` : Generates rank metrics for candidates.
- `GET /api/admin/analytics` : [Admin only] Loads counts and distributions.
