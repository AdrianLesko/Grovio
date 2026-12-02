import { useNavigate, Navigate } from 'react-router-dom'
import { useAuthContext } from '../context/AuthContext.js'
import { useState } from 'react'

import ErrorToast from '../components/publicUI/errorToast.jsx'

export default function AuthPage () {
  const { login, register, error, isAuthenticated} = useAuthContext()
  const navigate = useNavigate()

  const [isLogin, setIsLogin] = useState(true)
  const [showPass, setShowPass] = useState(false)

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [rememberMe, setRememberMe] = useState(true)


  if (isAuthenticated) {
    return <Navigate to='/groups' replace />
  }
  
  const handleRegister = async (e) => {
    e.preventDefault()
    const success = await register(username, email, password, rememberMe)
    if (success) {
      window.umami?.track('user_registered')
      navigate('/groups')
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    const success = await login(email, password, rememberMe)
    if (success) {
      window.umami?.track('user_logged_in')
      navigate('/groups')
    }
  }

  return (
  <>
    <div className='flex-1 w-full px-4 py-8 bg-base-200 flex flex-col items-center justify-center'>
      <div className='p-6 md:p-8 border border-base-300 bg-base-100 rounded-xl shadow-xl w-full max-w-sm sm:max-w-md'>
        <div id='auth-switcher' className='flex flex-row mb-8'>
          <div className="join">
            <button type='button' className={`join-item btn ${isLogin === true && 'btn-primary'}`} onClick={() => setIsLogin(true)}>Prihlásenie</button>
            <button type='button' className={`join-item btn ${isLogin === false && 'btn-primary'}`} onClick={() => setIsLogin(false)}>Registrácia</button>
          </div>
        </div>

        <form onSubmit={e => isLogin ? handleLogin(e) : handleRegister(e)}>
          <fieldset className='fieldset rounded-box'>
            <legend className='fieldset-legend mb-4'>{isLogin ? 'Prihlásenie' : 'Registrácia'}</legend>
            <ErrorToast error={error} />
            {!isLogin && (
              <div className='mb-4'>
                <label className='label'>Používateľské meno</label>
                <input type='text' className='input w-full' placeholder='Vytvorte používateľské meno' value={username} onChange={e => setUsername(e.target.value)}/>
              </div>
            )}
            <div className='mb-8'>
              <div className="">
                <label className='label'>Email</label>
                <input type='email' className='input w-full' placeholder='email' autoComplete='email' value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div>
                <label className='label'>Heslo</label>
                <input type={showPass ? 'text' : 'password'} className='input w-full mb-2'
                placeholder='heslo'
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                />
                <div className='flex flex-row items-center gap-2'>
                  <input type='checkbox' className='checkbox checkbox-xs checkbox-primary' checked={showPass} onChange={ () => setShowPass(prev => !prev)} />
                  <label className='label'>Ukázať heslo</label>
                </div>
                <div className='flex flex-row items-center gap-2'>
                  <input type='checkbox' className='checkbox checkbox-xs checkbox-primary' checked={rememberMe} onChange={ () => setRememberMe(prev => !prev)} />
                  <label className='label'>Zapamätať si ma</label>
                </div>
              </div>
            </div>
            
            
        
            
            <button type="submit" className='btn w-full btn-primary ml-auto mr-auto'>{isLogin ? 'prihlasit' : 'registrovat'}</button>
          </fieldset>
        </form>
      </div>

    </div>
    
  
  </>
  
  )
}