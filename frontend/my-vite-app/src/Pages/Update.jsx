import './Update.css'
import { useState, useEffect } from 'react';
import { useAuth } from '../useAuth.js';
import apiRequest from '../api.js';
import Header from '../Components/Header.jsx';


function Update() {
    const { user, isLoading } = useAuth(null);
     const [cards, setCards] = useState([]);
    const [refresh , setRefresh] = useState(0)
       const updateCard = async (e, id) => {
        e.preventDefault();

        const phrase = e.target.phrase.value;
        const translation = e.target.translation.value;
        const language = e.target.language.value;
          
        try {
            const results = await apiRequest(`/api/userCard/${id}`, {
                method: 'PUT',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ phrase, translation, language})
            });
            console.log("Card updated")
           
            setRefresh(prev => prev + 1)
        } catch (error) {
            console.log("Failed to update", error)
        }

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

    }, [user, refresh])

   


    return <>
    <Header/>
      <h1>Update Your Cards</h1>
    <section id="update-section">
      
     {cards.map((card) => (

            <div id="update-cards" key={card.id} >
                <form onSubmit={(e) => updateCard(e, card.id)}>
                    <h3>{card.language}</h3>
                    <input name="language" defaultValue={card.language}/>

                    <input name="phrase" defaultValue={card.phrase}/>
                    <input  name="translation" defaultValue={card.translation}/>
                  
                    <hr />
                    <p className='translation'></p>
                    <div id="card-btn-set">
                        <button type="submit"   className='card-btn'>
                            Update
                        </button>
                    </div>

                </form>

            </div>
         ))} 
</section>
    
    </>
}

export default Update;
