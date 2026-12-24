import type { RouteObject } from 'react-router-dom'
import { PagePlaceholder } from '../components/common/PagePlaceholder'
import { AdminLayout, CollegeLayout, PublicLayout, StudentLayout } from '../layouts'
import About from '../pages/public/About'
import Features from '../pages/public/Features'
import ForgotPassword from '../pages/public/ForgotPassword'
import Home from '../pages/public/Home'
import Login from '../pages/public/Login'
import Register from '../pages/public/Register'
import PublicExploreColleges from '../pages/public/ExploreColleges'
import PublicCollegeDetails from '../pages/public/CollegeDetails'
import AdminDashboard from '../pages/admin/Dashboard'
import AIManagement from '../pages/admin/AIManagement'
import ManageColleges from '../pages/admin/ManageColleges'
import ManageStudents from '../pages/admin/ManageStudents'
import AdminReports from '../pages/admin/Reports'
import AdminSettings from '../pages/admin/Settings'
import Verification from '../pages/admin/Verification'
import AdmissionManagement from '../pages/college/AdmissionManagement'
import CollegeApplications from '../pages/college/Applications'
import CollegeDashboard from '../pages/college/Dashboard'
import CollegeProfile from '../pages/college/CollegeProfile'
import ManageCourses from '../pages/college/ManageCourses'
import StudentVerification from '../pages/college/StudentVerification'
import StudentAICounsellor from '../pages/student/AICounsellor'
import StudentApplications from '../pages/student/Applications'
import StudentCollegeDetails from '../pages/student/CollegeDetails'
import CompareColleges from '../pages/student/CompareColleges'
import StudentDashboard from '../pages/student/Dashboard'
import StudentExploreColleges from '../pages/student/ExploreColleges'
import StudentNotifications from '../pages/student/Notifications'
import MyProfile from '../pages/student/MyProfile'
import StudentSettings from '../pages/student/Settings'
import SkillMatch from '../pages/student/SkillMatch'
import CareerRecommendations from '../pages/student/CareerRecommendations'
import CollegeFees from '../pages/college/Fees'
import CollegeScholarships from '../pages/college/Scholarships'

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'features', element: <Features /> },
      { path: 'explore-colleges', element: <PublicExploreColleges /> },
      { path: 'colleges/:collegeId', element: <PublicCollegeDetails /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'register/:role', element: <Register /> },
      { path: 'forgot-password', element: <ForgotPassword /> },
      { path: '*', element: <PagePlaceholder title="Page not found" /> },
    ],
  },
  {
    path: '/student',
    element: <StudentLayout />,
    children: [
      { index: true, element: <StudentDashboard /> },
      { path: 'profile', element: <MyProfile /> },
      { path: 'ai-counsellor', element: <StudentAICounsellor /> },
      { path: 'skill-match', element: <SkillMatch /> },
      { path: 'career-recommendations', element: <CareerRecommendations /> },
      { path: 'explore-colleges', element: <StudentExploreColleges /> },
      { path: 'colleges/:collegeId', element: <StudentCollegeDetails /> },
      { path: 'compare-colleges', element: <CompareColleges /> },
      { path: 'applications', element: <StudentApplications /> },
      { path: 'notifications', element: <StudentNotifications /> },
      { path: 'settings', element: <StudentSettings /> },
    ],
  },
  {
    path: '/college',
    element: <CollegeLayout />,
    children: [
      { index: true, element: <CollegeDashboard /> },
      { path: 'profile', element: <CollegeProfile /> },
      { path: 'courses', element: <ManageCourses /> },
      { path: 'fees', element: <CollegeFees /> },
      { path: 'scholarships', element: <CollegeScholarships /> },
      { path: 'applications', element: <CollegeApplications /> },
      { path: 'student-verification', element: <StudentVerification /> },
      { path: 'admission-management', element: <AdmissionManagement /> },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'students', element: <ManageStudents /> },
      { path: 'colleges', element: <ManageColleges /> },
      { path: 'verification', element: <Verification /> },
      { path: 'reports', element: <AdminReports /> },
      { path: 'ai-management', element: <AIManagement /> },
      { path: 'settings', element: <AdminSettings /> },
    ],
  },
]

