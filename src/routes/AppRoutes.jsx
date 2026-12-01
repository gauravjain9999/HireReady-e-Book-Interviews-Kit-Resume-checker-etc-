import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import ProtectedRoute from './ProtectedRoute'
import Home from '../pages/Home'

/* Code-split every page except Home so the first load stays small. */
const InterviewQuestions = lazy(() => import('../pages/InterviewQuestions'))
const Ebooks = lazy(() => import('../pages/Ebooks'))
const ResumeBuilder = lazy(() => import('../pages/ResumeBuilder'))
const Login = lazy(() => import('../pages/auth/Login'))
const Signup = lazy(() => import('../pages/auth/Signup'))
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'))
const Account = lazy(() => import('../pages/Account'))
const InfoPage = lazy(() => import('../pages/InfoPage'))
const NotFound = lazy(() => import('../pages/NotFound'))

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="interview-questions" element={<InterviewQuestions />} />
        <Route path="interview-questions/:slug" element={<InterviewQuestions />} />
        <Route path="ebooks" element={<Ebooks />} />
        <Route path="resume-builder" element={<ResumeBuilder />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route element={<ProtectedRoute />}>
          <Route path="account" element={<Account />} />
        </Route>
        <Route path="about" element={<InfoPage page="about" />} />
        <Route path="contact" element={<InfoPage page="contact" />} />
        <Route path="privacy-policy" element={<InfoPage page="privacy" />} />
        <Route path="refund-policy" element={<InfoPage page="refund" />} />
        <Route path="terms" element={<InfoPage page="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
