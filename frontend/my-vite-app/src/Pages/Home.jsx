import './Home.css'
import {useState} from 'react';
import { Link } from 'react-router-dom';
import Header from '../Components/Header'
<style>
@import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:ital,wght@0,100..900;1,100..900&display=swap');
</style>


function Home() {
    const [source, setSource] = useState('');
    const [translation, setTranslation] = useState('');

    function handleSource() {
        setSource(event.target.value)
        console.log(source)
    }

    return (
        <section >
            <Header />
          
            <div className='main'>
            <form>
                <h1>Hi Try out the Translate Feature!</h1>
                <div className='lang-tabs'>
                    
                <select>
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                </select>
                <span>Select Language</span>
                <select>
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>

                </select>

                </div>
                <div className='text-input' >
                    <div onChange={handleSource} ><textarea></textarea></div>
                    <div><textarea></textarea></div>
                </div>
                <div className='btns'><button> Traslate </button>
                <button> Add </button>
                </div>
                
            </form>
            </div>
            
        </section>
    )
}

export default Home;
