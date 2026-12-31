import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';

import AppLayout from './components/AppLayout';
import RecruiterLayout from './components/RecruiterLayout';
import AdminLayout from './components/AdminLayout';

// Public Pages
import Landing from './pages/Landing';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import RecruiterRegister from './pages/RecruiterRegister';
import ForgotPassword from './pages/ForgotPassword';

// Candidate Pages
import Dashboard from './pages/Dashboard';
import Discover from './pages/Discover';
import RecommendedJobs from './pages/RecommendedJobs';
import JobDetails from './pages/JobDetails';
import Applications from './pages/Applications';
import Assessments from './pages/Assessments';
import Results from './pages/Results';
import Learning from './pages/Learning';
import Analytics from './pages/Analytics';
import SavedJobs from './pages/SavedJobs';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import ExamRunner from './pages/ExamRunner';

// Recruiter Pages
import RecruiterOverview from './recruiter/RecruiterOverview';
import RecruiterJobs from './recruiter/RecruiterJobs';
import PostJob from './recruiter/PostJob';
import FindCandidates from './recruiter/FindCandidates';
import RecruiterApplications from './recruiter/RecruiterApplications';
import RecruiterInterviews from './recruiter/RecruiterInterviews';
import SavedCandidates from './recruiter/SavedCandidates';
import CompanyProfile from './recruiter/CompanyProfile';
import RecruiterSettings from './recruiter/RecruiterSettings';

// Admin Pages
import AdminDashboard from './admin/AdminDashboard';
import Candidates from './admin/Candidates';
import JobManagement from './admin/JobManagement';
import FieldManagement from './admin/FieldManagement';
import QuestionBank from './admin/QuestionBank';
import ExamManagement from './admin/ExamManagement';
import ResourceManagement from './admin/ResourceManagement';
import AdminAnalytics from './admin/AdminAnalytics';

function RoleGuard({ allowedRole, children }) {
  const { isAuthenticated, userRole } = useApp();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (userRole !== allowedRole) {
    const homeForRole =
      userRole === 'recruiter'
        ? '/recruiter'
        : userRole === 'admin'
          ? '/admin'
          : '/app/dashboard';
    return <Navigate to={homeForRole} replace />;
  }

  return children;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/recruiter/register" element={<RecruiterRegister />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Candidate Application Routes */}
          <Route
            path="/app"
            element={
              <RoleGuard allowedRole="candidate">
                <AppLayout />
              </RoleGuard>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="discover" element={<Discover />} />
            <Route path="recommended" element={<RecommendedJobs />} />
            <Route path="jobs/:id" element={<JobDetails />} />
            <Route path="applications" element={<Applications />} />
            <Route path="assessments" element={<Assessments />} />
            <Route path="results" element={<Results />} />
            <Route path="results/:attemptId" element={<Results />} />
            <Route path="learning" element={<Learning />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="saved" element={<SavedJobs />} />
            <Route path="profile" element={<Profile />} />
            <Route path="notifications" element={<Notifications />} />
          </Route>

          {/* Dedicated Full-Screen Examination Route (Candidate only) */}
          <Route
            path="/exam/:examId"
            element={
              <RoleGuard allowedRole="candidate">
                <ExamRunner />
              </RoleGuard>
            }
          />

          {/* Recruiter Application Routes */}
          <Route
            path="/recruiter"
            element={
              <RoleGuard allowedRole="recruiter">
                <RecruiterLayout />
              </RoleGuard>
            }
          >
            <Route index element={<RecruiterOverview />} />
            <Route path="jobs" element={<RecruiterJobs />} />
            <Route path="post-job" element={<PostJob />} />
            <Route path="edit-job/:jobId" element={<PostJob />} />
            <Route path="candidates" element={<FindCandidates />} />
            <Route path="applications" element={<RecruiterApplications />} />
            <Route path="interviews" element={<RecruiterInterviews />} />
            <Route path="saved" element={<SavedCandidates />} />
            <Route path="company" element={<CompanyProfile />} />
            <Route path="settings" element={<RecruiterSettings />} />
          </Route>

          {/* Admin Application Routes */}
          <Route
            path="/admin"
            element={
              <RoleGuard allowedRole="admin">
                <AdminLayout />
              </RoleGuard>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="candidates" element={<Candidates />} />
            <Route path="jobs" element={<JobManagement />} />
            <Route path="fields" element={<FieldManagement />} />
            <Route path="questions" element={<QuestionBank />} />
            <Route path="assessments" element={<ExamManagement />} />
            <Route path="resources" element={<ResourceManagement />} />
            <Route path="analytics" element={<AdminAnalytics />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
