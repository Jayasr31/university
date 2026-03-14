# 🎓 University Course Enrollment System

A full-stack web application for managing university courses, professors, and student enrollments.

**Frontend:** Angular 17 + Angular Material  
**Backend:** ASP.NET Core 8 Web API + Entity Framework Core + SQLite

---

## 📁 Project Structure

```
university-enrollment/
├── backend/
│   ├── Controllers/
│   │   ├── ProfessorsController.cs
│   │   ├── CoursesController.cs
│   │   └── EnrollmentsController.cs
│   ├── Data/
│   │   └── AppDbContext.cs
│   ├── Models/
│   │   └── Models.cs
│   ├── Program.cs
│   ├── appsettings.json
│   └── UniversityEnrollment.csproj
└── frontend/
    └── src/
        └── app/
            ├── components/
            │   ├── dashboard/
            │   ├── professor-list/
            │   ├── course-list/
            │   ├── enrollment-form/
            │   └── enrollment-list/
            ├── models/models.ts
            ├── services/api.service.ts
            ├── app.routes.ts
            └── app.config.ts
```

---

## ✅ Features

| Feature | Description |
|---|---|
| **Professors CRUD** | Add, edit, delete professors with department info |
| **Courses CRUD** | Manage courses with credits, capacity, and professor assignment |
| **Student Enrollment** | Register students for courses by semester |
| **Duplicate Validation** | Prevents same student enrolling in same course + semester twice |
| **Capacity Check** | Blocks enrollment when course is full |
| **Dashboard** | Live capacity progress bars and enrollment statistics |
| **Enrollment List** | Filter by course and semester |
| **Mock SMS** | Console notification on successful enrollment |
| **Swagger UI** | Auto-generated API documentation |

---

## 🚀 Getting Started

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/) and npm
- Angular CLI: `npm install -g @angular/cli`

---

### ▶️ Run the Backend

```bash
cd backend
dotnet restore
dotnet run
```

- API: `http://localhost:5000`
- Swagger UI: `http://localhost:5000/swagger`
- SQLite DB is auto-created with seed data on first run

---

### ▶️ Run the Frontend

```bash
cd frontend
npm install
ng serve
```

- App: `http://localhost:4200`

---

## 📡 API Endpoints

### Professors
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/professors` | Get all professors |
| POST | `/api/professors` | Create professor |
| PUT | `/api/professors/{id}` | Update professor |
| DELETE | `/api/professors/{id}` | Delete professor |

### Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | Get all courses |
| POST | `/api/courses` | Create course |
| PUT | `/api/courses/{id}` | Update course |
| DELETE | `/api/courses/{id}` | Delete course |

### Enrollments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/enrollments` | Get all (filter: ?courseId=&semester=) |
| POST | `/api/enrollments` | Enroll student |
| DELETE | `/api/enrollments/{id}` | Remove enrollment |
| GET | `/api/enrollments/stats` | Course capacity stats |

---

## 🗃️ Data Models

```csharp
Professor  { ProfessorId, Name, Department }
Course     { CourseId, Title, Credits, Capacity, ProfessorId }
Enrollment { EnrollmentId, StudentName, CourseId, Semester, EnrolledAt }
```

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular 17 (Standalone Components) |
| UI | Angular Material |
| Forms | Angular Reactive Forms |
| HTTP | Angular HttpClient |
| Backend | ASP.NET Core 8 |
| ORM | Entity Framework Core 8 |
| Database | SQLite |
| API Docs | Swagger / Swashbuckle |

---

## 🧠 Business Rules

- A student **cannot** enroll in the same course twice in the same semester
- Enrollment is **blocked** when a course is at full capacity
- On successful enrollment, a **mock SMS** is logged to the console
