import './DisplayCards.css'
import { useState, useEffect } from 'react';
import { useAuth } from '../useAuth.js';
import apiRequest from '../api.js';


function DisplayCards({ data, onDelete}) {
    const { user, isLoading } = useAuth();


    if (data.length == 0) {
        return <p className='no-cards'>No cards found</p>
    }

    const deleteCard = async (id) => {
          
        try {
            const results = await apiRequest(`/api/userCard/card/${id}`, {
                method: 'DELETE'
            });
            onDelete(id);

        } catch (error) {
            next(error)
        }

    }




    function updateCard() {

    }

    return <div className='card-container'>
        {data.map((card) => (

            <div className="card" key={card.id}>
                <form>
                    <p value={card.language} className='lang'>{card.language}</p>
                    <p value={card.phrase} className='original'>{card.phrase}</p>
                    <hr />
                    <p value={card.translation} className='translation'>{card.translation}</p>
                    <div id="card-btn-set">
                        <button type="button" onClick={() => deleteCard(card.id)}  className='card-btn'>
                            Delete
                        </button>
                        <button type="button" className='card-btn'>
                            Update
                        </button>
                    </div>

                </form>

            </div>
        ))}

    </div>
}

export default DisplayCards;
