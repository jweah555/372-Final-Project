import './Login.css'
import {Link} from 'react-router-dom';


function Login() {
    return (
     <>
    <main>
        <section>
        <h1>Login</h1>
        <form>
        <div className='input-list'>
        <input placeholder='Username'></input>
        <input placeholder='Password'></input>
        <button>SignUp</button>
        <Link to='/SignUp'><span>Dont Have an Account SignUp</span></Link>
        </div>
        </form>
        </section>
     </main></>
    )
}

export default Login;
