import React from 'react'
import { Navigate,Outlet } from 'react-router-dom'
import { useUserContext } from './Contexts/UserContext'
function ProtectedRoute() {
    const { state} = useUserContext()
    if (state.user==null){
        return <Navigate to="/"></Navigate>
    }
  return <Outlet></Outlet>
    
  
}

export default ProtectedRoute