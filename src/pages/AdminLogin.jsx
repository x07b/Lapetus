import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function AdminLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (login(password)) {
      navigate('/admin/portfolio')
    } else {
      setError('Invalid password')
      setPassword('')
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.loginBox}>
        <div style={styles.logo}>
          <img 
            src="https://cdn.builder.io/api/v1/image/assets%2F2f5d317238cc4637b792f179a8d9746b%2F6c44769eecd449cabf66e73880935c8a?format=webp&width=800&height=1200" 
            alt="Lapetus Logo"
            style={styles.logoImg}
          />
        </div>
        <h1 style={styles.title}>Admin Login</h1>
        
        {error && <div style={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              placeholder="Enter admin password"
              style={styles.input}
              autoFocus
            />
          </div>
          
          <button type="submit" style={styles.submitBtn}>
            Login
          </button>
        </form>
        
        <p style={styles.hint}>
          Default password: <code style={styles.code}>admin123</code>
        </p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: '#121212',
    fontFamily: 'Arial, sans-serif',
    padding: '20px'
  },
  loginBox: {
    background: '#1f1f1f',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 0 20px rgba(220, 20, 60, 0.2)',
    width: '100%',
    maxWidth: '400px'
  },
  logo: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  logoImg: {
    width: '80px',
    height: 'auto'
  },
  title: {
    textAlign: 'center',
    color: '#fff',
    marginBottom: '30px',
    margin: '0 0 30px 0'
  },
  formGroup: {
    marginBottom: '20px'
  },
  input: {
    width: '100%',
    padding: '12px',
    background: '#121212',
    border: '1px solid #2d2d2d',
    borderRadius: '4px',
    color: 'white',
    fontSize: '14px',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    marginTop: '8px'
  },
  submitBtn: {
    width: '100%',
    padding: '12px',
    background: '#dc143c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '16px',
    marginTop: '10px'
  },
  error: {
    background: '#8B0000',
    color: '#fff',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px',
    textAlign: 'center',
    fontSize: '14px'
  },
  hint: {
    textAlign: 'center',
    color: '#a8a8a8',
    fontSize: '12px',
    marginTop: '20px',
    margin: '20px 0 0 0'
  },
  code: {
    background: '#121212',
    padding: '2px 6px',
    borderRadius: '3px',
    fontFamily: 'monospace',
    color: '#dc143c'
  }
}
