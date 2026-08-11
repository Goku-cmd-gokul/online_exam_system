# Exam Master

You are a senior full-stack software engineer.

I need you to build a complete production-quality Full-Stack Online Examination Management System based strictly on the requirements below.

IMPORTANT:
- Do NOT simplify the requirements.
- Do NOT replace PostgreSQL with MongoDB.
- Do NOT skip JWT authentication.
- Do NOT skip role-based access control.
- Do NOT put the entire backend in server.js.
- Do NOT use a single-file architecture.
- Follow MVC architecture strictly.
- Use modular architecture.
- Before changing an existing file, inspect the current project structure and existing code first.
- Do not unnecessarily rewrite working code.
- Keep the application maintainable, scalable, secure and professional.
- Do not create fake frontend-only authentication.
- Authentication and authorization must be enforced by the backend.
- Frontend route protection alone is NOT sufficient.
- Every important API must validate authentication and authorization.
- Do not expose passwords or sensitive information in API responses.
- Use environment variables for secrets and database credentials.
- Never hardcode JWT secrets or database passwords.

==================================================
1. PROJECT OBJECTIVE
==================================================

Build an Online Examination Management System with two roles:

1. ADMIN
2. STUDENT

The system must allow administrators to create and manage examinations and MCQ questions, control which students can access exams, and allow authorized students to attend available exams.

The application must have:

- Admin authentication
- Student authentication
- JWT authentication
- Role-based access control
- Exam CRUD
- MCQ question management
- Student whitelist / exam access control
- Student exam access
- Student exam page
- Basic dashboards
- PostgreSQL database
- MVC backend architecture
- Modular architecture
- Validation
- Error handling
- Professional responsive white + blue UI

==================================================
2. REQUIRED TECHNOLOGY STACK
==================================================

FRONTEND:
- React.js
- Vite
- React Router
- Axios
- Modern CSS
- Responsive design

BACKEND:
- Node.js
- Express.js
- PostgreSQL
- JWT
- bcrypt
- dotenv
- cors
- express-validator or an equivalent validation library

DATABASE:
- PostgreSQL

ARCHITECTURE:
- MVC
- Service layer
- Repository/data-access layer if useful
- Modular feature-based organization

Do NOT use MongoDB.

==================================================
3. RECOMMENDED PROJECT STRUCTURE
==================================================

Create the project using a clean structure similar to:

online-exam-system/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── admin/
│   │   │   └── student/
│   │   │
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── admin/
│   │   │   └── student/
│   │   │
│   │   ├── layouts/
│   │   │   ├── AdminLayout.jsx
│   │   │   └── StudentLayout.jsx
│   │   │
│   │   ├── routes/
│   │   │   └── AppRoutes.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── examService.js
│   │   │   ├── questionService.js
│   │   │   └── studentService.js
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   │
│   │   ├── models/
│   │   │   ├── userModel.js
│   │   │   ├── examModel.js
│   │   │   ├── questionModel.js
│   │   │   ├── examAccessModel.js
│   │   │   └── attemptModel.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── examController.js
│   │   │   ├── questionController.js
│   │   │   ├── studentController.js
│   │   │   └── attemptController.js
│   │   │
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── examService.js
│   │   │   ├── questionService.js
│   │   │   ├── studentService.js
│   │   │   └── attemptService.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── examRoutes.js
│   │   │   ├── questionRoutes.js
│   │   │   ├── studentRoutes.js
│   │   │   └── attemptRoutes.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── roleMiddleware.js
│   │   │   ├── errorMiddleware.js
│   │   │   └── validationMiddleware.js
│   │   │
│   │   ├── validators/
│   │   │   ├── authValidator.js
│   │   │   ├── examValidator.js
│   │   │   └── questionValidator.js
│   │   │
│   │   ├── utils/
│   │   │   ├── jwt.js
│   │   │   ├── password.js
│   │   │   └── apiResponse.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── migrations/
│   ├── seeders/
│   │   └── seed.js
│   ├── .env.example
│   └── package.json
│
├── README.md
├── .gitignore
└── package.json

You may improve this structure if necessary, but maintain the same separation of responsibilities.

==================================================
4. DATABASE DESIGN
==================================================

Use PostgreSQL.

Create the following tables.

------------------------------------------
USERS
------------------------------------------

users:
- id
- name
- email
- password_hash
- role
- created_at
- updated_at

role must only allow:

ADMIN
STUDENT

Email must be unique.

Passwords must NEVER be stored as plain text.

Use bcrypt.

------------------------------------------
EXAMS
------------------------------------------

exams:
- id
- title
- description
- duration_minutes
- status
- created_by
- created_at
- updated_at

status can be:

DRAFT
PUBLISHED
ARCHIVED

created_by references users.

------------------------------------------
QUESTIONS
------------------------------------------

questions:
- id
- exam_id
- question_text
- option_a
- option_b
- option_c
- option_d
- correct_answer
- created_at
- updated_at

correct_answer must only contain:

A
B
C
D

exam_id references exams.

Deleting an exam should properly handle its questions.

------------------------------------------
EXAM ACCESS / WHITELIST
------------------------------------------

exam_access:
- id
- exam_id
- student_id
- created_at

exam_id references exams.

student_id references users.

Prevent duplicate exam/student assignments.

------------------------------------------
EXAM ATTEMPTS
------------------------------------------

exam_attempts:
- id
- exam_id
- student_id
- score
- total_questions
- started_at
- submitted_at
- status

status:

IN_PROGRESS
SUBMITTED

Prevent a student from creating unlimited duplicate attempts unless explicitly supported.

==================================================
5. AUTHENTICATION
==================================================

Implement secure JWT authentication.

Required endpoints:

POST /api/auth/login

GET /api/auth/me

POST /api/auth/logout if using server-managed token/session handling.

Login flow:

1. User submits email and password.
2. Backend validates input.
3. Backend finds user.
4. Compare password using bcrypt.
5. Generate JWT.
6. JWT contains:
   - user id
   - role
   - email
7. Return safe user information.
8. Do not return password_hash.

Use an environment variable:

JWT_SECRET=...

JWT expiration should be configured using an environment variable.

For security, prefer an HTTP-only cookie for JWT if the implementation supports it cleanly. If using Authorization Bearer tokens instead, implement the client securely and consistently.

==================================================
6. ROLE-BASED ACCESS CONTROL
==================================================

Create reusable middleware.

Example:

authenticate

authorizeRoles("ADMIN")

authorizeRoles("STUDENT")

Admin-only APIs must reject students.

Student-only APIs must reject admins when appropriate.

Return proper HTTP status codes:

401 = unauthenticated
403 = authenticated but unauthorized
400 = validation error
404 = resource not found
409 = duplicate/conflict
500 = server error

Do not rely on frontend role checks alone.

==================================================
7. ADMIN FEATURES
==================================================

Create Admin Dashboard.

Admin should see:

- Total students
- Total exams
- Total questions
- Published exams
- Recent exams

Admin navigation:

Dashboard
Exams
Questions
Students
Exam Access
Profile
Logout

------------------------------------------
EXAM MANAGEMENT
------------------------------------------

Admin can:

CREATE EXAM

Fields:

- title
- description
- duration
- status

UPDATE EXAM

DELETE EXAM

VIEW EXAM

PUBLISH EXAM

ARCHIVE EXAM

Add proper confirmation before destructive deletion.

Do not use browser alert() for the main UI.

Use a professional confirmation modal.

------------------------------------------
QUESTION MANAGEMENT
------------------------------------------

Admin can:

- Add question
- Edit question
- Delete question
- View questions for an exam

Question form:

Question text

Option A
Option B
Option C
Option D

Correct answer

Exam

Validate all fields.

------------------------------------------
STUDENT MANAGEMENT
------------------------------------------

Admin should be able to:

- View students
- Search students
- View student details
- Assign students to exams
- Remove students from exams

------------------------------------------
EXAM WHITELIST
------------------------------------------

Admin can select:

Exam
+
Students

and assign access.

Example:

Java Assessment

[✓] Gokul
[✓] Arun
[ ] Rahul
[ ] Priya

Only selected students can access the exam.

==================================================
8. STUDENT FEATURES
==================================================

Student Dashboard should show:

- Welcome message
- Available exams
- Exam duration
- Number of questions
- Exam status
- Start Exam button

Student should ONLY see exams to which they have access.

Student must not access unpublished exams.

Student must not access another student's exam attempt.

==================================================
9. STUDENT EXAM PAGE
==================================================

Create a professional exam interface.

Example:

------------------------------------------
Java Assessment
Duration: 30 Minutes

Question 1 of 20

Which keyword is used for inheritance?

○ A. implements
○ B. extends
○ C. inherits
○ D. super

[Previous] [Next]

Question Navigator:

1  2  3  4  5
6  7  8  9 10
...

[Submit Exam]
------------------------------------------

Requirements:

- Load questions from backend.
- Display one question or a clean question list.
- Allow answer selection.
- Track selected answers.
- Show question navigation.
- Show remaining time.
- Prevent access after submission.
- Submit answers to backend.
- Calculate score on backend.
- Do NOT trust a score calculated only by frontend.

==================================================
10. EXAM TIMER
==================================================

Implement exam timer.

Example:

30:00
29:59
29:58

Timer must be based on server-side start time where possible.

Do not rely entirely on browser local time.

When timer reaches zero:

Automatically submit the exam.

The backend must verify whether the attempt is still valid.

==================================================
11. EXAM SUBMISSION
==================================================

When student submits:

Send:

- exam id
- attempt id
- selected answers

Backend should:

1. Authenticate student.
2. Verify exam access.
3. Verify attempt ownership.
4. Verify attempt is not already submitted.
5. Retrieve correct answers from database.
6. Calculate score on backend.
7. Save score.
8. Mark attempt as SUBMITTED.
9. Save submitted_at.
10. Return result.

Example response:

{
  "score": 16,
  "totalQuestions": 20,
  "percentage": 80,
  "status": "SUBMITTED"
}

Never trust a score sent by the frontend.

==================================================
12. API DESIGN
==================================================

Create REST APIs.

AUTH:

POST /api/auth/login
GET /api/auth/me

EXAMS:

GET /api/exams
GET /api/exams/:id
POST /api/exams
PUT /api/exams/:id
DELETE /api/exams/:id

QUESTIONS:

GET /api/exams/:examId/questions
POST /api/exams/:examId/questions
PUT /api/questions/:id
DELETE /api/questions/:id

STUDENTS:

GET /api/students
GET /api/students/:id

EXAM ACCESS:

GET /api/exams/:examId/access
POST /api/exams/:examId/access
DELETE /api/exams/:examId/access/:studentId

STUDENT EXAMS:

GET /api/student/exams

ATTEMPTS:

POST /api/exams/:examId/start
POST /api/attempts/:attemptId/submit
GET /api/attempts/:attemptId

Use proper REST conventions and HTTP status codes.

==================================================
13. FRONTEND ROUTING
==================================================

Create protected routes.

Public:

/login

Admin:

/admin/dashboard
/admin/exams
/admin/exams/create
/admin/exams/:id/edit
/admin/exams/:id/questions
/admin/students
/admin/exams/:id/access
/admin/profile

Student:

/student/dashboard
/student/exams
/student/exams/:id
/student/attempt/:attemptId
/student/result/:attemptId
/student/profile

If an unauthenticated user opens a protected route:

redirect to /login.

If a student tries to access an admin page:

redirect to student dashboard or show 403.

If an admin tries to access a student-only exam attempt:

reject access.

==================================================
14. FRONTEND DESIGN
==================================================

Use a professional WHITE + BLUE theme.

Design should look like a real corporate examination platform.

Avoid:

- excessive gradients
- unnecessary animations
- excessive colors
- huge empty spaces
- childish UI
- inconsistent buttons

Use:

- white background
- blue primary color
- light gray borders
- clean cards
- professional typography
- consistent spacing
- responsive tables
- responsive forms
- accessible buttons
- loading states
- empty states
- error states

Create reusable components:

Button
Input
Select
Modal
Table
Card
Badge
Loader
Toast
Pagination
ProtectedRoute
Navbar
Sidebar
ConfirmDialog

==================================================
15. RESPONSIVE DESIGN
==================================================

The application must work on:

- Desktop
- Laptop
- Tablet
- Mobile

Admin tables should become responsive on smaller screens.

Exam interface must be usable on mobile.

==================================================
16. FORM VALIDATION
==================================================

Frontend validation:

- Required fields
- Valid email
- Password requirements
- Exam duration must be positive
- Question must not be empty
- All four options required
- Correct answer required

Backend validation is mandatory too.

Never rely only on frontend validation.

==================================================
17. ERROR HANDLING
==================================================

Create centralized backend error handling.

Do not expose:

- stack traces
- database credentials
- JWT secrets
- password hashes
- internal SQL errors

Production API response format should be consistent.

Example:

{
  "success": false,
  "message": "Exam not found"
}

Successful response:

{
  "success": true,
  "message": "Exam created successfully",
  "data": {}
}

==================================================
18. SECURITY
==================================================

Implement:

- bcrypt password hashing
- JWT authentication
- authorization middleware
- input validation
- parameterized SQL queries
- CORS configuration
- environment variables
- secure error messages
- protection against unauthorized exam access
- protection against unauthorized question management
- protection against accessing another student's attempts

Never construct unsafe SQL queries using raw user input.

==================================================
19. DATABASE SEEDING
==================================================

Create a seed script.

Seed:

ADMIN:

Email:
admin@example.com

Password:
Admin@123

STUDENTS:

student1@example.com
Student@123

student2@example.com
Student@123

Create at least:

Java Assessment
SQL Assessment

Create sample MCQ questions.

Assign at least one student to an exam.

IMPORTANT:
Clearly mark these as DEMO credentials in README.
Do not present them as production credentials.

==================================================
20. ENVIRONMENT CONFIGURATION
==================================================

Create:

server/.env.example

Example:

PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/online_exam
JWT_SECRET=replace_with_secure_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173

Do NOT commit actual .env files.

Add .env to .gitignore.

==================================================
21. README
==================================================

Create a professional README containing:

1. Project overview
2. Features
3. Technology stack
4. Architecture
5. Folder structure
6. Database setup
7. PostgreSQL configuration
8. Environment variables
9. Installation
10. Running backend
11. Running frontend
12. Database migration/initialization
13. Seed instructions
14. Demo credentials
15. API overview
16. Authentication flow
17. Role-based access control
18. Screenshots section placeholder
19. Future improvements

Commands should be accurate.

==================================================
22. TESTING
==================================================

Create tests for important backend functionality.

At minimum test:

- login success
- login failure
- protected route
- admin authorization
- student authorization
- exam creation
- exam deletion
- question creation
- exam access restriction
- exam submission
- score calculation

If a testing framework is introduced, configure it properly.

==================================================
23. CODE QUALITY
==================================================

Follow:

- meaningful variable names
- small reusable functions
- async/await
- centralized error handling
- no duplicated business logic
- no unnecessary console.log statements
- no dead code
- no commented-out old code
- no hardcoded credentials
- no hardcoded database URLs
- no giant components
- no giant controllers
- no business logic inside routes
- no database queries inside React components

Use clear comments only where they provide genuine value.

==================================================
24. IMPORTANT MVC FLOW
==================================================

For example, creating an exam should follow:

React Form
    ↓
Axios
    ↓
POST /api/exams
    ↓
Route
    ↓
Authentication Middleware
    ↓
Role Middleware
    ↓
Validation Middleware
    ↓
Exam Controller
    ↓
Exam Service
    ↓
Exam Model / Repository
    ↓
PostgreSQL
    ↓
Response
    ↓
React UI

Do NOT bypass this architecture unnecessarily.

==================================================
25. REQUIRED UX STATES
==================================================

Every important page should handle:

Loading
Success
Empty
Error

Examples:

Loading:
"Loading exams..."

Empty:
"No exams found."

Error:
"Unable to load exams. Please try again."

Success:
"Exam created successfully."

Use toast notifications or professional inline messages.

==================================================
26. ADMIN DASHBOARD
==================================================

Create dashboard cards:

Total Students
Total Exams
Total Questions
Published Exams

Add recent exams table.

Example:

------------------------------------------
ADMIN DASHBOARD

Total Students       120
Total Exams           12
Total Questions      240
Published Exams        8

Recent Exams

Java Assessment       Published
SQL Assessment        Draft
React Assessment      Published
------------------------------------------

==================================================
27. STUDENT DASHBOARD
==================================================

Create:

Welcome, Student Name

Available Exams

Java Assessment
20 Questions
30 Minutes
Published

[Start Exam]

SQL Assessment
25 Questions
40 Minutes

[Start Exam]

Only show exams assigned to the logged-in student.

==================================================
28. PROFILE
==================================================

Create profile pages.

Show:

Name
Email
Role

Allow password change.

Password change must require:

Current password
New password
Confirm new password

Hash the new password using bcrypt.

==================================================
29. LOGOUT
==================================================

Logout must properly clear authentication state.

After logout:

- Clear token/session
- Clear auth context
- Redirect to login
- Protected APIs must no longer work

==================================================
30. DO NOT IMPLEMENT UNSAFE SHORTCUTS
==================================================

Do NOT:

- store plaintext passwords
- hardcode JWT tokens
- hardcode admin access in React
- calculate final score only in React
- allow students to submit arbitrary scores
- allow students to access exams without whitelist permission
- expose correct answers in student exam API before submission
- put database credentials in frontend
- put secrets in Git
- use MongoDB
- put all backend code into server.js
- use fake JSON data instead of PostgreSQL
- bypass authentication using frontend conditions

==================================================
31. DEVELOPMENT PROCESS
==================================================

Build the project in the following phases.

PHASE 1:
Analyze requirements and create project architecture.

PHASE 2:
Initialize frontend and backend.

PHASE 3:
Configure PostgreSQL.

PHASE 4:
Create database schema/migrations.

PHASE 5:
Create models/repositories.

PHASE 6:
Implement authentication.

PHASE 7:
Implement JWT middleware.

PHASE 8:
Implement role-based authorization.

PHASE 9:
Implement exam CRUD.

PHASE 10:
Implement question management.

PHASE 11:
Implement student management.

PHASE 12:
Implement exam whitelist/access control.

PHASE 13:
Implement exam attempts.

PHASE 14:
Implement exam timer.

PHASE 15:
Implement automatic submission.

PHASE 16:
Implement score calculation on backend.

PHASE 17:
Build admin UI.

PHASE 18:
Build student UI.

PHASE 19:
Build responsive design.

PHASE 20:
Add validation and error handling.

PHASE 21:
Add seed data.

PHASE 22:
Test complete user flows.

PHASE 23:
Clean code and remove unused files.

PHASE 24:
Create README.

==================================================
32. AFTER EACH PHASE
==================================================

After completing each phase:

1. Explain what was implemented.
2. List files created.
3. List files modified.
4. Explain important architectural decisions.
5. Show commands required to run/test.
6. Check for errors.
7. Verify that the previous functionality still works.
8. Do not silently change requirements.

Do not move to a major next phase if the current phase has unresolved errors.

==================================================
33. FINAL ACCEPTANCE TEST
==================================================

Before declaring the project complete, test this exact workflow.

TEST 1:

Admin login:

admin@example.com
Admin@123

Expected:
Admin dashboard opens.

TEST 2:

Student login:

student1@example.com
Student@123

Expected:
Student dashboard opens.

TEST 3:

Admin creates exam.

Expected:
Exam appears in admin exam list.

TEST 4:

Admin adds 5 MCQ questions.

Expected:
Questions appear under the exam.

TEST 5:

Admin assigns student1 to exam.

Expected:
student1 can see exam.

TEST 6:

student2 is NOT assigned.

Expected:
student2 cannot access the exam.

TEST 7:

student1 starts exam.

Expected:
Attempt is created and timer starts.

TEST 8:

student1 answers questions and submits.

Expected:
Backend calculates score.

TEST 9:

student1 tries to submit same attempt again.

Expected:
Request rejected.

TEST 10:

student1 tries to access admin exam creation endpoint.

Expected:
403 Forbidden.

TEST 11:

student1 tries to modify another student's attempt.

Expected:
403/404 depending on security design.

TEST 12:

Logout.

Expected:
Protected pages cannot be accessed without logging in again.

==================================================
34. FINAL DELIVERABLE
==================================================

The final project must contain:

- Fully working React frontend
- Fully working Node.js/Express backend
- PostgreSQL integration
- JWT authentication
- Role-based authorization
- Admin dashboard
- Student dashboard
- Exam CRUD
- MCQ management
- Student management
- Exam whitelist
- Student exam interface
- Timer
- Exam submission
- Backend score calculation
- Validation
- Error handling
- Responsive UI
- MVC architecture
- Modular architecture
- Seed data
- README
- .env.example
- Proper .gitignore

The final result should look like a professional junior/full-stack developer assignment submission.

Do not stop after creating the UI.
Do not stop after creating APIs.
Make the complete application work end-to-end.

==================================================
35. FINAL QUALITY CHECK
==================================================

Before finishing, review the entire project as a Senior Developer evaluating it out of 10.

Evaluate:

1. Functionality
2. Architecture
3. MVC implementation
4. Security
5. PostgreSQL integration
6. JWT authentication
7. RBAC
8. Validation
9. Error handling
10. UI/UX
11. Code quality
12. Responsiveness

Identify weaknesses and fix them before final delivery.

The goal is to produce a project strong enough to target 7+/10 in the assignment evaluation.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3a2c554d-980d-4f28-9a9d-d85d93e74a0e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
