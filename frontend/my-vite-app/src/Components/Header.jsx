import './Header.css'
import {Link} from 'react-router-dom';


function Header() {
    return (
        <>
        <nav>
            <a className='home'>Home</a>
            <ul>
                <li>Translate</li>
                <li>Cards</li>
                <li>Profile</li>
                <li>SignUp</li>
<Link></Link>

            </ul>
        </nav>
        </>
    )
}

export default Header;
