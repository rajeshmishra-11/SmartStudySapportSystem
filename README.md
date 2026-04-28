# 📚 Smart Study Support System

> **"Focus Smarter. Learn Better. Study Without Limits."**

A full-stack web application designed to enhance student focus by monitoring and blocking digital distractions, implementing Pomodoro-based study sessions, gamifying academic performance, and providing teachers with real-time class-wide analytics.

---

## 👨‍🎓 Project Information

| Field | Details |
|---|---|
| **Project Title** | Smart Study Support System |
| **Presented by** | Rajesh Kumar Mishra |
| **Enrollment No** | 23202017 |
| **Under Guidance of** | Dr. Bonthu Kotaiah |
| **Designation** | Associate Professor & Head of Department |
| **Department** | Computer Science & Engineering |
| **College** | Central Tribal University of Andhra Pradesh |
| **Session** | 2025 – 2026 |

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
  - [Chrome Extension Setup](#chrome-extension-setup)
- [API Endpoints](#api-endpoints)
- [Modules](#modules)
- [Future Scope](#future-scope)

---

## 🧠 About the Project

The **Smart Study Support System** is a comprehensive educational platform built to tackle the growing challenge of digital distractions among students. Traditional self-regulated studying often fails when students are constantly tempted by social media, gaming platforms, and entertainment websites.

This system provides:
- **Automated distraction blocking** via a custom Chrome Extension
- **Structured Pomodoro study sessions** for time-managed focus
- **Gamification** through XP points and achievement badges
- **Real-time analytics dashboards** for both students and teachers

---

## ✨ Features

### 🧑‍💻 Student Portal
- ✅ Secure registration and JWT-based login
- ✅ Start and manage Pomodoro study sessions (25 min Focus / 5 min Break)
- ✅ Live distraction feed — see blocked websites in real time
- ✅ View personal focus score and session history
- ✅ Earn XP points and achievement badges
- ✅ View detailed performance reports with interactive charts

### 👩‍🏫 Teacher Portal
- ✅ Monitor all enrolled students from one dashboard
- ✅ View class-wide average focus score
- ✅ Identify at-risk students (below 40% average focus score)
- ✅ View individual student session performance
- ✅ Focus trend bar charts per student using Recharts

### 🛡️ Chrome Extension (Distraction Blocker)
- ✅ Activates automatically when a study session starts
- ✅ Monitors all browser tab navigations in real time
- ✅ **One-Strike Policy**: Warning on 1st visit → Full block on 2nd attempt
- ✅ Logs every distraction event silently to the backend API
- ✅ Automatically deactivates during break phases

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Java 17 | Core programming language |
| Spring Boot 3 | Backend framework |
| Spring Security + JWT | Authentication & authorization |
| Hibernate / JPA | ORM & database mapping |
| MySQL 8.0 | Relational database |
| Maven | Dependency management & build tool |

### Frontend
| Technology | Purpose |
|---|---|
| React.js | UI framework |
| HTML5 / CSS3 | Structure and styling |
| JavaScript (ES6+) | Application logic |
| Axios | HTTP client for REST API calls |
| Recharts | Interactive data visualization |
| Lucide React | Icons |

### Chrome Extension
| Technology | Purpose |
|---|---|
| JavaScript | Extension logic |
| Chrome Extension API (Manifest V3) | Browser integration |
| Chrome Storage API | Session state management |
| Chrome WebNavigation API | Tab monitoring |

### Tools
| Tool | Purpose |
|---|---|
| IntelliJ IDEA | Backend development |
| Visual Studio Code | Frontend & extension development |
| MySQL Workbench | Database management |
| Postman | API testing |

---

## 🏗️ System Architecture

```
┌─────────────────────┐     ┌──────────────────────┐
│   React Frontend    │────▶│  Chrome Extension    │
│  (Student/Teacher)  │     │  (Distraction Blocker)│
└────────┬────────────┘     └──────────┬───────────┘
         │  REST API (JSON)            │  REST API (JSON)
         ▼                             ▼
┌─────────────────────────────────────────────────────┐
│              Spring Boot Backend (API Server)        │
│  Controllers → Services → Repositories              │
└───────────────────────┬─────────────────────────────┘
                        │  JPA / Hibernate
                        ▼
              ┌─────────────────┐
              │   MySQL Database │
              │ (Sessions, Users,│
              │  Activities, XP) │
              └─────────────────┘
```

**Client Side:** React Frontend + Chrome Extension  
**Server Side:** Spring Boot API + MySQL Database  
**Communication:** RESTful JSON over HTTP

---

## 📁 Project Structure

```
minor-project/
│
├── backend/                          # Spring Boot Backend
│   └── src/main/java/com/smartstudy/backend/
│       ├── controller/               # REST API Controllers
│       │   ├── AuthController.java
│       │   ├── SessionController.java
│       │   ├── ActivityController.java
│       │   ├── TeacherController.java
│       │   └── ReportController.java
│       ├── service/                  # Business Logic
│       │   ├── SessionService.java
│       │   ├── TeacherService.java
│       │   └── ReportService.java
│       ├── model/                    # JPA Entity Models
│       │   ├── User.java
│       │   └── StudySession.java
│       ├── repository/               # Spring Data JPA Repos
│       ├── dto/                      # Data Transfer Objects
│       │   └── TeacherAnalyticsDTO.java
│       └── security/                 # JWT Security Config
│
├── frontend/                         # React Frontend
│   └── src/
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Dashboard.jsx
│       │   ├── Session.jsx
│       │   ├── Reports.jsx
│       │   └── TeacherDashboard.jsx
│       ├── components/
│       │   └── Navbar.jsx
│       └── context/
│           └── AuthContext.jsx
│
├── chrome-extension/                 # Chrome Extension
│   ├── manifest.json
│   ├── background.js                 # Core blocking logic
│   ├── content.js                    # Warning overlay injector
│   ├── content.css                   # Warning overlay styles
│   └── blocked.html                  # Block page
│
└── database/                         # SQL schema & scripts
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Java 17+](https://adoptium.net/)
- [Node.js 18+](https://nodejs.org/)
- [MySQL 8.0+](https://www.mysql.com/)
- [Maven 3.8+](https://maven.apache.org/)
- [Google Chrome Browser](https://www.google.com/chrome/)

---

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd minor-project/backend
   ```

2. **Configure the database** in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/smartstudy
   spring.datasource.username=your_mysql_username
   spring.datasource.password=your_mysql_password
   spring.jpa.hibernate.ddl-auto=update
   ```

3. **Run the backend**
   ```bash
   .\mvnw spring-boot:run
   ```
   The server starts at `http://localhost:8080`

---

### Frontend Setup

1. **Navigate to the frontend folder**
   ```bash
   cd minor-project/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app opens at `http://localhost:5173`

---

### Chrome Extension Setup

1. Open **Google Chrome** and navigate to `chrome://extensions/`
2. Enable **Developer Mode** (toggle in top-right)
3. Click **"Load Unpacked"**
4. Select the `minor-project/chrome-extension/` folder
5. The extension icon will appear in your Chrome toolbar ✅

> **Note:** The extension only activates when a study session is started from the web app.

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login and receive JWT token |

### Study Sessions
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/session/start` | Start a new study session |
| POST | `/api/session/end` | End the active session |
| GET | `/api/session/user/{userId}` | Get all sessions for a user |

### Activity & Distractions
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/activity/log` | Log a distraction event (from extension) |
| GET | `/api/activity/session/{sessionId}` | Get all activity for a session |

### Teacher
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/teacher/students` | Get list of all students |
| GET | `/api/teacher/class-analytics` | Get class-wide analytics |

### Reports
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/report/{userId}` | Get performance report for a student |

---

## 📦 Modules

| Module | Description |
|---|---|
| **User Interface Module** | React-based dashboards for students and teachers |
| **Distraction Control Module** | Chrome Extension monitoring and blocking logic |
| **Pomodoro Timer Module** | 25-min focus / 5-min break cycle management |
| **Gamification Module** | XP calculation and badge assignment engine |
| **Event Handling & API Module** | RESTful API communication between all layers |
| **Backend Application Engine** | Spring Boot business logic and data processing |
| **Analytics & Display Module** | Recharts-powered data visualization |

---

## 🔭 Future Scope

- 🤖 **AI Integration** — ML-based prediction of peak productivity hours
- 📱 **Mobile App** — Native iOS and Android apps for mobile distraction blocking
- 🎓 **LMS Integration** — Connect with Google Classroom or Canvas
- 👁️ **Biometric Tracking** — Webcam-based eye tracking for passive focus detection
- ☁️ **Cloud Deployment** — AWS / GCP hosting for institution-wide deployment
- 🔒 **Advanced Security** — Stronger anti-bypass mechanisms

---

## 📄 License

This project is developed as a Minor Project for academic purposes at  
**Central Tribal University of Andhra Pradesh** under the guidance of  
**Dr. Bonthu Kotaiah**, Associate Professor & HoD, Department of Computer Science.

---

<div align="center">
  Made with ❤️ by <strong>Rajesh Kumar Mishra</strong> | Enrollment: 23202017
</div>
