import { useState } from 'react'
import './SignUp.css'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../useAuth';


function SignUp({ mode = 'signup' }) {
    const { user, authenticate } = useAuth();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [language, setLanguage] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const location = useLocation();
    const navigate  = useNavigate();
    const isSignup = mode === 'signup';
    const returnPath = location.state?.from?.pathname || '/';
    
      if (user) return <Navigate to="/" replace />;
    
  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      await authenticate(mode, { first_name: firstName, last_name: lastName, language ,user_name: username, password });
      navigate(returnPath, { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };




    return (
     <>
    <main>
        <section>
        <h1>Sign Up</h1>
        <form onSubmit={handleSubmit}>
        <div className='input-list'>
     
        <input placeholder='First Name'
         autoComplete="given-name"
          id="firstName"
          maxLength={20}
          required
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
        ></input>
        <input placeholder='Last Name' 
         autoComplete="family-name"
          id="lastName"
          maxLength={20}
          required
          value={lastName}
          onChange={(event) => setLastName(event.target.value)}
        ></input>
        <input placeholder='Language'
         autoComplete="language"
          id="language"
          maxLength={20}
          required
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
        ></input>
        <input placeholder='Username'
         autoComplete="username"
          id="username"
          maxLength={20}
          required
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        ></input>
        <input placeholder='Password'
          autoComplete={isSignup ? 'new-password' : 'current-password'}
          id="password"
          minLength={isSignup ? 8 : undefined}
          required
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        ></input>
        
        <button type="submit">SignUp</button>
        <Link to='/Login'><span>Already Have an Account Login</span></Link>
        </div>
        </form>
        </section>
     </main></>
    )
}

export default SignUp;
