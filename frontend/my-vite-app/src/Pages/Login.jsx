import './Login.css'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from "../useAuth.js"
import { useState } from 'react'

function Login({ mode }) {
    const { user, isLoading, authenticate } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const isSignup = mode === 'signup';
    const returnPath = location.state?.from?.pathname || '/';

    if (isLoading) return <p>Checking your session...</p>;
    if (user) return <Navigate to="/" replace />;

    const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      await authenticate(mode, { user_name: username, password });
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
                    <h1>Login</h1>
                    <form onSubmit={handleSubmit}>
                        <div className='input-list'>
                            <input placeholder='Username'
                            id="username"
                            maxLength={50}
                            minLength={isSignup ? 3 : undefined}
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
                            onChange={(event) => {setPassword(event.target.value)}}
                            ></input>
                            <button 
                            disabled={isSubmitting}
                            type="submit">
                                Submit
                            </button>
                            <Link to='/SignUp'><span>Dont Have an Account SignUp</span></Link>
                        </div>
                    </form>
                </section>
            </main></>
    )
}

export default Login;
