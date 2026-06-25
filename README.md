# Job Tracker – AI-Powered Job Application Tracker

A full-stack job application tracker that helps users organize applications, monitor progress, and tailor resumes for specific roles using AI.

## Live Demo

**Deployed App:** `https://job-tracker-alpha-gold.vercel.app/`

---

## Overview

Job Tracker is a full-stack web application built to manage the job search process in one place. It allows users to track applications, store a master resume, and generate job-specific tailored resumes using AI based on a job description.

The project focuses on two core workflows:

* **Job tracking** – add, edit, manage, and analyze applications
* **Resume tailoring** – upload one master resume and generate a tailored version for a specific job description

---

## Features

### Job Application Tracking

* Add, edit, and delete job applications
* Track job status, company, role, location, and work mode
* View application data in a structured dashboard
* Monitor progress with analytics and charts

### AI Resume Tailoring

* Upload a **single master resume**
* Save a job description for a specific application
* Generate a **tailored resume** using AI based on the uploaded resume + job description
* Download the job-specific tailored resume

### Authentication & User Management

* Secure authentication with Clerk
* Protected dashboard routes
* Per-user job and resume data

### Resume Storage

* Store uploaded resume in cloud storage
* View uploaded resume directly from the dashboard

---

## Tech Stack

### Frontend

* **Next.js 16**
* **React 19**
* **TypeScript**
* **Tailwind CSS**
* **Radix UI**
* **TanStack Query**

### Backend / Database

* **Prisma**
* **PostgreSQL (Neon)**

### Auth / Storage / AI

* **Clerk** – authentication and user management
* **Vercel Blob** – resume file storage
* **Google Gemini API** – AI resume tailoring

### Deployment

* **Vercel**

---

## How the Resume Tailoring Flow Works

1. The user uploads a **master resume**
2. The user opens a specific job entry from the dashboard
3. A job description is saved for that job
4. The application sends the uploaded resume content + job description to the AI tailoring flow
5. A tailored version of the resume is generated for that role
6. The user can download the job-specific tailored resume

---



## Why I Built This

Most job trackers stop at CRUD for applications. I wanted to extend that idea into something more useful during real job hunting: not just tracking where I applied, but also helping prepare a **better resume for each application**.

The AI tailoring workflow is the main differentiator in this project. Instead of keeping resume management separate, the app connects each job entry with a tailored resume workflow, making it more practical for real use.

---

## Local Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Job-Application-Tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env.local`

Add the required environment variables:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_USER_PROFILE_URL=/user-profile
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard

DATABASE_URL=
DIRECT_URL=

BLOB_READ_WRITE_TOKEN=

GEMINI_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Generate Prisma client

```bash
npx prisma generate
```

### 5. Push database schema

```bash
npx prisma db push
```

### 6. Run the development server

```bash
npm run dev
```

---

## Scripts

```bash
npm run dev           # Start development server
npm run build         # Production build
npm run start         # Start production server
npm run lint          # Run ESLint
npm run typecheck     # Run TypeScript checks
npm run prisma:push   # Push Prisma schema to database
npm run prisma:studio # Open Prisma Studio
```

---

## Future Improvements

* Support multiple saved resumes instead of a single master resume
* Improve tailored resume formatting and export options
* Add interview / deadline reminders
* Add richer job filtering and search
* Improve analytics around application outcomes

---

## Note on Repository History

This project was adapted from an existing base application which can be seen on `https://github.com/arnobt78/Job-Application-Tracker--NextJS-FullStack` and significantly customized with new features, UI changes, and architecture simplifications. The repository history was reset so this repo reflects the current version of the project.

## What I Changed

This project started from an existing job tracker codebase and was **heavily customized** to fit my own product direction and portfolio goals.

Major changes made in this version include:

* Removed unnecessary advanced features and infrastructure from the original base project
* Solved the error with light mode
* Solved the authentication error with clerk
* Solved the CRUD of each job application
* Added **AI-powered resume tailoring** based on job descriptions
* Added **master resume upload** and **tailored resume download** workflow
* Updated landing page content and dashboard UI
* Simplified the project to focus on practical job tracking + resume optimization

---
---

## Author

**Ayush Jha**

If you want, you can also connect with me through GitHub or add this project to your portfolio/resume with the live deployment link above.
