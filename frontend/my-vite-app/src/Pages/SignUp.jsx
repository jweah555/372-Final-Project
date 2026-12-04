import './SignUp.css'
import {Link} from 'react-router-dom';


function SignUp() {
    return (
     <>
    <main>
        <section>
        <h1>Sign Up</h1>
        <form>
        <div className='input-list'>
     
        <input placeholder='First Name'></input>
        <input placeholder='Last Name' ></input>
        <input placeholder='Language'></input>
        <input placeholder='Username'></input>
        <input placeholder='Password'></input>
        
        <button>SignUp</button>
        <Link to='/Login'><span>Already Have an Account Login</span></Link>
        </div>
        </form>
        </section>
     </main></>
    )
}

export default SignUp;
