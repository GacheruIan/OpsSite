import { useState } from 'react'
import { useResetPassword } from '../../hooks/useResetPassword'
import './ResetPassword.css'

export default function ResetPassword() {
  const [email, setEmail] = useState('')
  const { resetPassword, error, isPending, success } = useResetPassword()
  
  const handleSubmit = (e) => {
    e.preventDefault()
    resetPassword(email)
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Reset Password</h2>
      <p className="reset-instructions">
        Enter your email address and we'll send you a link to reset your password.
      </p>
      <label>
        <span>Email:</span>
        <input
          required 
          type="email" 
          onChange={(e) => setEmail(e.target.value)} 
          value={email}
          placeholder="Enter your email address"
        />
      </label>
      {!isPending && <button className="btn">Send Reset Link</button>}
      {isPending && <button className="btn" disabled>sending...</button>}
      {error && <div className="error">{error}</div>}
      {success && (
        <div className="success">
          Password reset link sent! Check your email for further instructions.
        </div>
      )}
      <div className="back-to-login">
        <a href="/login">Back to Login</a>
      </div>
    </form>
  )
}
