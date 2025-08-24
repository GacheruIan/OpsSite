import { useState, useEffect } from 'react'
import { projectAuth } from '../firebase/config'

export const useResetPassword = () => {
  const [isCancelled, setIsCancelled] = useState(false)
  const [error, setError] = useState(null)
  const [isPending, setIsPending] = useState(false)
  const [success, setSuccess] = useState(false)

  const resetPassword = async (email) => {
    setError(null)
    setIsPending(true)
    setSuccess(false)
  
    try {
      // send password reset email
      await projectAuth.sendPasswordResetEmail(email)

      if (!isCancelled) {
        setIsPending(false)
        setError(null)
        setSuccess(true)
      }
    } 
    catch(err) {
      if (!isCancelled) {
        setError(err.message)
        setIsPending(false)
        setSuccess(false)
      }
    }
  }

  useEffect(() => {
    return () => setIsCancelled(true)
  }, [])

  return { resetPassword, isPending, error, success }
}
