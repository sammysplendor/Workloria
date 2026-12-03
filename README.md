
# Workloria

### A simple job board platform built to demonstrate relational database design, authentication, authorization, and role-based access control.
🚀 **[Live Demo](https://workloria.vercel.app)** | 💻 **[Source Code](https://github.com/sammysplendor/Workloria.git)**

Workloria is a job board platform where job seekers can explore job opportunities and submit applications, while employers can publish job listings. The project was developed primarily as a practical exercise in designing relational databases, managing data relationships, and implementing secure, role-based access control.

## 🛠️ Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)

![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![Neon PostgreSQL](https://img.shields.io/badge/Neon_PostgreSQL-00E599?style=for-the-badge&logo=postgresql&logoColor=black)
![Better Auth](https://img.shields.io/badge/Better_Auth-000000?style=for-the-badge&logo=auth0&logoColor=white)

![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![Resend](https://img.shields.io/badge/Resend-000000?style=for-the-badge&logo=resend&logoColor=white)

## ✨ Core Features

- User registration and authentication.
- Email verification and Google OAuth.
- Role-based accounts: Job Seeker, Employer, and Admin.
- Separate dashboards for each user role.
- Protected routes and server-side authorization.
- Employer job posting functionality.
- Job seekers can browse and apply for jobs.
- Prevention of duplicate applications through database constraints.
- Responsive and minimal user interface.

## 🗄️ Database Models

| Model       | Purpose                                                                   |
|-------------|---------------------------------------------------------------------------|
| User        | Stores user information, authentication-related data, and account roles. |
| Job         | Stores job listings created by employers.                                 |
| Application | Connects job seekers to the jobs they apply for.                          |
| Account     | Stores linked authentication provider accounts.                          |
| Session     | Manages authenticated user sessions.                                      |

## 🔗 Key Database Relationships

- **User → Job:** One-to-many relationship. An employer can publish multiple job listings.
- **User → Application:** One-to-many relationship. A job seeker can submit multiple applications.
- **Job → Application:** One-to-many relationship. A job listing can receive multiple applications.
- **User → Account:** One-to-many relationship. A user can have linked authentication accounts.
- **User → Session:** One-to-many relationship. A user can have multiple sessions.

Additional database design considerations include:

- UUID-based primary keys.
- Foreign key relationships and referential integrity.
- Unique constraints to prevent duplicate job applications.
- Enums for employment type, workplace type, experience level, account type and application status.
- Appropriate cascading delete behaviour.

## 🔐 Authentication & Authorization
Better Auth handles authentication, including email/password registration, email verification, and Google OAuth.

Authorization is implemented through role-based access control:

- **Job Seeker:** Can browse jobs and submit applications.
- **Employer:** Can access employer features and publish job listings.
- **Admin:** Has access to the administrative dashboard.

Admin privileges are assigned privately rather than through public registration.

Protected routes and server-side checks ensure users can only access functionality permitted by their roles.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- A Neon PostgreSQL database
- A Resend account
- Google OAuth credentials (for Google sign-in)

### Installation

1. Clone the repository:
```
git clone https://github.com/sammysplendor/Workloria.git
```

3. Navigate into the project:
```
cd workloria
```

5. Install dependencies:
```
npm install
```

7. Create a .env file in the project root and configure the required environment variables:
```
DATABASE_URL=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
RESEND_API_KEY=
EMAIL_FROM_RESEND=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```
5. Generate the Prisma client and apply database migrations using the project's configured Prisma commands.

6. Start the development server:
```
npm run dev
```

8. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Scope

Workloria focuses on the foundational architecture of a role-based job board, particularly relational data modelling, database relationships, authentication, and authorization.

Advanced features such as employer application management, notifications, and comprehensive administrative management are outside the current project scope.

**Workloria** - Built as a practical demonstration of database architecture and full-stack development.
