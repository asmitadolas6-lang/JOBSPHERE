# JOBSPHERE - Smart Placement & Recruitment Management Portal

> **"Connecting Talent With Opportunity"**

A modern, professional, realistic, startup-grade campus placement and corporate recruitment portal connecting **Colleges**, **Companies**, and **Students** through an end-to-end placement pipeline:

$$\text{College} \longrightarrow \text{Companies} \longrightarrow \text{Job Posting} \longrightarrow \text{Student Application} \longrightarrow \text{Application Review} \longrightarrow \text{Interview} \longrightarrow \text{Final Selection} \longrightarrow \text{Placement}$$

---

## 🚀 Key Features

### 🚫 Strict No-AI Architecture
- **Pure Rule-Based and Frontend Logic**: Dynamic search, multi-faceted filtering, progress state machines, form validation, and reactive Local Storage data management.
- **No AI APIs**, no AI career matching, no AI chatbots, and no AI resume analysis.

### 🎨 Design System
- **100% Custom CSS**: No Tailwind, Bootstrap, or Material UI. Built on clean corporate design tokens:
  - Primary Navy: `#0A1F44`
  - Primary Blue: `#1E4ED8`
  - Accent Red: `#E63946`
  - Success Green: `#10B981`
  - Light Background: `#F8FAFC`
- **Responsive Layout**: Desktop sidebar, tablet adaptive layouts, and mobile collapsible drawer.
- **Micro-interactions & Transitions**: Card elevations, status timeline progress bars, and modal dialogues.

### 🔐 Pre-Configured Demo Credentials

| Role | Email | Password | Dashboard Route |
|---|---|---|---|
| **Student** (Aarav Sharma) | `student@jobsphere.com` | `student123` | `/student/dashboard` |
| **Recruiter** (Priya Deshmukh - TechNova) | `recruiter@jobsphere.com` | `recruiter123` | `/recruiter/dashboard` |
| **Administrator** (Dr. Rajesh Kulkarni) | `admin@jobsphere.com` | `admin123` | `/admin/dashboard` |

> *A 1-click **Demo Switcher Bar** is permanently fixed at the top of the portal for instant switching between user roles during evaluation.*

---

## 🏛 Portals & Functionality

### 1. Public Portal
- **Home (`/`)**: Hero with 3-in-1 multi-field search (Role, Company, Location), verified stats counters (500+ Students, 50+ Companies, 200+ Jobs, 150+ Placed), featured recruiters, latest jobs, interactive 6-step recruitment workflow, placed student testimonials, and CTA banners.
- **Job Board (`/jobs` & `/jobs/:id`)**: Search by keywords, filter by job type (Full Time, Internship, Remote), workplace mode, salary range slider, location, and skill tags. Full job view with eligibility criteria, compensation, and application modal.
- **Recruiting Partners (`/companies` & `/companies/:id`)**: Corporate directory with verified recruiter badges, company overviews, perks, and active campus openings.
- **Placement Preparation Hub (`/placement-preparation`)**: Comprehensive modules for Quantitative Aptitude, Logical Reasoning, Verbal Ability, Technical Fundamentals (DSA, OOP, DBMS, OS), STAR method HR framework, and interactive practice questions with show/hide explanations.
- **About (`/about`) & Contact (`/contact`)**: Placement advisory leadership, vision, and inquiry submission forms with instant validation.

### 2. Student Portal (`/student/*`)
- **Dashboard**: Welcome banner, profile strength meter, KPI cards (Applied, Saved, Upcoming, Resume Status), and quick recommendations.
- **Student Profile**: Academic qualifications, branch, CGPA, graduation batch, interactive skills chips editor, capstone projects, and certifications.
- **Applications Tracking**: Real-time status pipeline (`Applied` $\rightarrow$ `Under Review` $\rightarrow$ `Shortlisted` $\rightarrow$ `Interview Scheduled` $\rightarrow$ `Selected` / `Rejected`) with full date and notes audit log.
- **Resume Hub**: PDF upload dropzone, metadata display (file size, upload date, status), download sample PDF, and replace/remove actions.
- **Interview Calendar**: Upcoming and past interview schedules with round details (Aptitude, Technical, HR) and direct meeting links.
- **Notifications**: System alerts for new job postings, shortlisted profiles, and interview calls with read/unread filters.

### 3. Corporate Recruiter Portal (`/recruiter/*`)
- **Dashboard**: Open positions, total candidates, shortlisted count, scheduled interviews, and accepted offers.
- **Job Management**: Create, edit, toggle active/closed, and delete job postings with full validation.
- **Candidate Pipeline**: Filter applicants by job opening and recruitment stage, view student profiles and resumes, shortlist, reject, and select candidates.
- **Interview Scheduler**: Built-in modal to schedule Aptitude, Technical, and HR rounds with dates, times, and meeting links that immediately reflect on both the recruiter and candidate portals.
- **Company Profile**: Update branding, website, bio, and HR contact person.

### 4. Institutional Admin Portal (`/admin/*`)
- **Executive Dashboard**: Campus-wide metrics, active recruitment season status, and demo database reset button.
- **Manage Students**: Candidate directory, verify academic percentages, enroll new students, and toggle active/blocked account status.
- **Manage Companies**: Review pending company registrations, verify accredited employers, and block suspicious recruiters.
- **Job Compliance**: Overview and moderation of all campus job posts.
- **All Applications**: Track campus-wide application conversion rates.
- **Placement Analytics**: Interactive Chart.js charts for branch-wise placement percentages, salary bracket distributions, monthly drive activity trends, and top hiring volume recruiters.
- **Accreditation Reports**: Printable official audit document with CSV data export and institutional officer signature lines.

---

## 🛠 Technology Stack
- **Frontend Framework**: React 18
- **Routing**: React Router DOM v7
- **Icons**: Lucide React
- **Charts & Visualization**: Chart.js & React-Chartjs-2
- **State Management**: React Context API (`AuthContext`, `JobContext`, `NotificationContext`)
- **Persistence**: Local Storage with automated JSON hydration (`src/data/*.json`)
- **Styling**: Custom CSS Modular Design System

---

## 🏁 Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Run Vite local development server
npm run dev

# 3. Build for production
npm run build
```
