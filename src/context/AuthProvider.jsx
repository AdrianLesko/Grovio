import { AuthContext } from './AuthContext.js'
import { useState, useEffect } from 'react'
import { userLogin, userRegister } from '../services/authApi.js'

export const AuthProvider = ({ children }) => {

  const clearStorage = (item) => {
    sessionStorage.removeItem(item)
    localStorage.removeItem(item)
  }

  const [token, setToken] = useState( () => {
   
    const localToken = localStorage.getItem('token') || null 

    if (!localToken) {
      return sessionStorage.getItem('token') || null
    }

    return localToken
   
  })

  const [user, setUser] = useState( () => {

    const localUser = localStorage.getItem('user') || null
    if (!localUser) {
      try {
        return JSON.parse(sessionStorage.getItem('user')) || null
      } catch (err) {
        clearStorage('user')
        clearStorage('token')
        void err 
        return null
      }
      
    }
    try {
      return JSON.parse(localUser)
    } catch (err) {
      clearStorage('user')
      clearStorage('token')
      void err
      return null
    }
    
  })

  const isAuthenticated = Boolean(token)

  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)


  useEffect(() => {
    if (!error) return
    const timer = setTimeout(() => setError(null), 3000)
    return () => clearTimeout(timer)
  }, [error])

  const login = async (email, password, rememberMe) => {
    try {
      setIsLoading(true)
      const {token, user} = await userLogin(email, password, rememberMe)

      setUser({...user, token: token})
      setToken(token)

      if (rememberMe) {
        clearStorage('user')
        clearStorage('token')
        localStorage.setItem('user', JSON.stringify({...user, token: token, rememberMe}))
        localStorage.setItem('token', token)
      } else if (!rememberMe) {
        clearStorage('user')
        clearStorage('token')
        sessionStorage.setItem('user', JSON.stringify({...user, token: token, rememberMe}))
        sessionStorage.setItem('token', token)
      }
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (username, email, password, rememberMe) => {
    try {
      setIsLoading(true)
      const {token, user} = await userRegister(username, email, password, rememberMe)

      setUser({...user, token: token})
      setToken(token)
      if (rememberMe) {
        clearStorage('user')
        clearStorage('token')
        localStorage.setItem('user', JSON.stringify({...user, token: token, rememberMe}))
        localStorage.setItem('token', token)
      } else if (!rememberMe) {
        clearStorage('user') 
        clearStorage('token')
        sessionStorage.setItem('user', JSON.stringify({...user, token: token, rememberMe}))
        sessionStorage.setItem('token', token)
      }
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    clearStorage('user')
    clearStorage('token')
  }


  return (
    <AuthContext.Provider value={{token, user, error, isLoading, isAuthenticated, login, register, logout}}>
      {children}
    </AuthContext.Provider>
  )
} 