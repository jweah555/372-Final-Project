import './Cards.css'
import { useState, useEffect } from 'react';
import DisplayCards from './DisplayCards';
import Header from '../Components/Header';
import { useAuth } from '../useAuth.js';


function Cards() {

    const { user, isLoading } = useAuth();
    const [cards, setCards] = useState([]);
    const [search, setSearch] = useState('');
    const [language, setLanguage] = useState('All');

    function removeCard(id) {
        setCards((prev) => prev.filter((card) => card.id !== id));
    }

    useEffect(() => {
        async function fetchCards() {
            try {
                const res = await fetch(`http://localhost:3000/api/userCard/${user.id}/getUserCards`);
                if(!res.ok) {
                    throw new Error(await res.text());
                }
                const data = await res.json();
                setCards(data);
                console.log("These are the cards", data);
            } catch (err) {
                console.error("Failed to load cards", err);
            } finally {
                
            }
        }

        fetchCards();

    }, [user])

    function handleClear(event) {
        event.preventDefault();
        setSearch('');
        setLanguage('All')
    }

    return <>
    <Header/>
        <section>
            <div className='cards' >
                <h1>My Cards</h1>
            <form onSubmit={handleClear}>
                <input
                type="text"
                id="search"
                value={search}
                placeholder=' Filter Cards '
                onChange={(event) => setSearch(event.target.value)}
                
                ></input>
                
                <select
                id="language"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                >
                    <option value="All">All Languages</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="jp">Japanese</option>
                    <option value="en">English</option>

                </select>

                <button type="submit">Clear</button>

            </form>
            <DisplayCards data={cards} onDelete={removeCard}/>


            </div>
        </section>

    </>
}

export default Cards;
