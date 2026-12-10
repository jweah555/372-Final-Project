import './Cards.css'
import { useState, useEffect } from 'react';
import DisplayCards from './DisplayCards';
import Header from '../Components/Header';
import { useAuth } from '../useAuth.js';
import apiRequest from '../api.js';


function Cards() {

    const { user, isLoading } = useAuth();
    const [cards, setCards] = useState([]);
    const [search, setSearch] = useState('');
    const [language, setLanguage] = useState('All');

    function removeCard(id) {
        setCards((prev) => prev.filter((card) => card.id !== id));
    }

    useEffect(() => {
        if (!user) return;

        async function fetchCards() {
            try {
                const data = await apiRequest(`/api/userCard/${user.id}/getUserCards`);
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
                
                
            

              
            </form>
            <DisplayCards data={cards} onDelete={removeCard}/>


            </div>
        </section>

    </>
}

export default Cards;
