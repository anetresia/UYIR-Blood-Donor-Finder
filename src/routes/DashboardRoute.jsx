import { lazy } from 'react'
import { Navigate } from 'react-router-dom'
import { useDemo } from '../hooks/useDemo.js'
const Dashboard = lazy(()=>import('../pages/Dashboard.jsx'))
export default function DashboardRoute() {
  const {role} = useDemo()
  return role ? <Dashboard/> : <Navigate to="/login" replace/>
}
