import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectUser } from '../store/slices/authSlice'

/* Sends signed-out visitors to /login and brings them back afterwards. */
export default function ProtectedRoute() {
  const user = useSelector(selectUser)
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
