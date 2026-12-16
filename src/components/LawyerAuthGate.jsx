import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useLawyerAuth } from '../services/lawyerAuth.js'

export default function LawyerAuthGate() {
  const session = useLawyerAuth()
  const location = useLocation()

  if (!session || !session.isLawyer) {
    return <Navigate to="/lawyer/login" state={{ from: location }} replace />
  }

  return <Outlet />
}