# Student One Stop

Student One Stop is a frontend education and career planning application for students, colleges and administrators. It helps students understand their skills, explore careers, compare colleges and keep application steps organized.

This project is a UI prototype. It uses local demo data and browser state only. It does not connect to a backend, database or live AI service.

## Main Features

### Public Website

- Home and platform introduction
- About and Features pages
- College search and filters
- Public college profiles
- Login and forgot-password screens
- Student and college registration screens

### Student Portal

- Student dashboard
- Personal and academic profile
- Skill assessment
- Career help chat demonstration
- Career recommendations
- College search and college details
- College comparison
- Application tracking
- Notifications
- Settings and theme control

### College Portal

- College dashboard
- College profile
- Course management
- Fee management
- Scholarship management
- Student application review
- Student document verification
- Admission information and stages

### Admin Portal

- Admin dashboard
- Student management
- College management
- College verification
- Platform reports
- Career-help tool settings
- Platform settings

## Technologies Used

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- React Router DOM 7
- Lucide React
- Framer Motion
- Recharts
- Axios
- React Hook Form
- Zod
- Vitest
- Oxlint

## Project Structure

```text
src/
  components/
    cards/          Shared dashboard and college cards
    charts/         Chart containers
    common/         Search, headers, states and chat components
    layouts/        Shared portal layout
    navbar/         Notification and profile controls
    public/         Public navigation, footer and page components
    sidebar/        Shared portal navigation
    ui/             Buttons, inputs, select, modal and loading components
  context/          Authentication and theme providers
  data/             Local demo college and platform data
  hooks/            Auth and theme hooks
  layouts/          Public, student, college and admin layouts
  pages/            Public and portal page components
  routes/           Route configuration and route tests
  services/         Axios API client setup
  types/            Shared TypeScript types
  utils/            Brand and utility functions
```

## Routes

| Area | Example routes |
| --- | --- |
| Public | `/`, `/about`, `/features`, `/explore-colleges`, `/colleges/:collegeId` |
| Access | `/login`, `/register`, `/register/:role`, `/forgot-password` |
| Student | `/student`, `/student/profile`, `/student/skill-match`, `/student/ai-counsellor` |
| Student | `/student/career-recommendations`, `/student/explore-colleges`, `/student/compare-colleges` |
| College | `/college`, `/college/profile`, `/college/courses`, `/college/fees`, `/college/scholarships` |
| College | `/college/applications`, `/college/student-verification`, `/college/admission-management` |
| Admin | `/admin`, `/admin/students`, `/admin/colleges`, `/admin/verification` |
| Admin | `/admin/reports`, `/admin/ai-management`, `/admin/settings` |

## Installation

Requirements:

- Node.js 20 or newer
- npm

```bash
npm install
```

## Run the Project

```bash
npm run dev
```

Open `http://localhost:5173`.

To create a production build:

```bash
npm run build
```

To run route tests:

```bash
npm test
```

To preview the production build:

```bash
npm run preview
```

## Demo Data and Browser State

College records are stored in `src/data/demoData.ts`. Search, filters, comparison, shortlist and application-related interactions use React state and local browser storage where appropriate.

The public college catalogue includes five Chennai institutions:

- SRM Institute of Science and Technology, Kattankulathur
- Rajalakshmi Engineering College, Thandalam
- Agni College of Technology, Thalambur
- Saveetha Engineering College, Thandalam
- Rajalakshmi Institute of Technology, Kuthambakkam

Official website links are stored with each college record. College fees and placement figures are shown as “Not available” when a current official source could not verify them.

Login, registration and password reset screens demonstrate validation and success states. They do not authenticate users.

The AI counsellor uses local predefined responses and a visual recording demonstration. It does not request microphone permission or call an external AI service.

## Prototype Status

The public website, student portal, college portal and admin portal are implemented as frontend prototypes. Existing pages support local navigation, forms, filters, tables, dialogs, status changes and demo confirmations.

The Axios client is configured for future use, but no real application API is currently required or connected.

## Pending Integration

- Spring Boot backend
- MySQL database
- Real user authentication
- Password reset email service
- Real AI counselling and recommendation service
- Real speech recording and speech recognition
- Verified college, course, fee and placement data

## Future Improvements

- Connect authenticated accounts to the backend
- Store student, college and application records in MySQL
- Replace demo college data with verified data
- Add real career recommendation and skill assessment services
- Add server-side search and filtering
- Add role-based access control
- Add automated end-to-end UI tests
