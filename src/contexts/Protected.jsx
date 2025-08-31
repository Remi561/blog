import React from 'react'
import { useAuth } from './AuthContext'
import { Navigate, replace } from 'react-router'

const Protected = ({ children }) => {
  const { user } = useAuth()
  
  if (!user) {
      return (<Navigate to={'/login?message=you have to login or register first before you can access the page '} replace/>)
  }
  return children
  
}

export default Protected