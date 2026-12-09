import './Home.css'
import { Link } from 'react-router-dom';
import Header from '../Components/Header'
import { useEffect, useState } from 'react';
import apiRequest from "../api.js"
import { useAuth } from '../useAuth.js';




function Home() {
    const { user } = useAuth();
    const [source, setSource] = useState('en');
    const [input, setInput] = useState('');
    const [result, setResult] = useState('es');
    const [translation, setTranslation] = useState('');
    

    const handleSubmit = async (event) => {
        event.preventDefault();
    
        



        if(source === result) {
            alert("You must choose two different language")
        } else {
            try {
            const results = await apiRequest('/api/translate', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ input, source, result })
            });
            setTranslation(results.data);
        } catch (requestError) {
            setError(requestError.message);
        } 
        } 
    }

    function clear() {
        setTranslation('');
        setInput('')
    }

    return (
        <>
           <Header />
        <section >
         
          
            <div className='main'>
            <form onSubmit={handleSubmit}>
                <h1>Hi Try out the Translate Feature!</h1>
                <div className='lang-tabs'>
                    

                     <select id="source" value={source} onChange={(e) => setSource(e.target.value)}> 
                    <option value='es'>Spanish</option>
                    <option value='ja'>Japanese</option>
                    <option value='en'>English</option>

                    <option value='fr'>French</option>

                </select>
               
                <span>Select Language</span>
                <select id="result" value={result} onChange={(e) => setResult(e.target.value)}> 
                    <option value='es'>Spanish</option>
                    <option value='ja'>Japanese</option>
                    <option value='en'>English</option>

                    <option value='fr'>French</option>

                </select>

                </div>
                <div className='text-input' >
                    <div>
                    <textarea id='input' value={input} onChange={(e) => setInput(e.target.value)} required></textarea></div>
                    <div><textarea value={translation}></textarea></div>
                </div>
                <div className='btns'><button type="submit"> Traslate </button>
                <button type="submit"> Add </button>
                <button onClick={clear}> Clear </button>

                </div>
                
            </form>
            </div>
            
        </section>
        </>
    )
}

export default Home;
