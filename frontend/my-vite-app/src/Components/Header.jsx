import './Header.css'
import {Link} from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../useAuth';



function Header() {
    const { logout } = useAuth();
    const [ logoutError, setLogoutError ] = useState('');

    const handleLogout = async () => {
        setLogoutError('');
        try {
            await logout();
        } catch (requestError) {
            setLogoutError(requestError.message);
        }
    }


    return (
        <>
        <nav>
           
            <Link to='/' className='no-underline'> <span className='home'>Home</span></Link>

            <ul>
        
            <Link to='/' className='no-underline' ><li>Translate</li></Link>
           
            <Link to='/cards'  className='no-underline'><li>Cards</li></Link>
            <Link to='/update' className='no-underline'><li>Update Card</li></Link>

           
            <button className='header-btn' onClick={handleLogout} type="button"><li>Logout</li></button>
           


            </ul>
        </nav>
        </>
    )
}

export default Header;
