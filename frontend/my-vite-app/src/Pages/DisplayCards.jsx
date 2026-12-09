import './DisplayCards.css'
import { useState, useEffect } from 'react';



function DisplayCards({data}) {
    if (data.length == 0) {
        return <p className='no-cards'>No cards found</p>
    }
    return <div className='card-container'> 
        {data.map((card) => (
            <div className="card" key={card.id}>
                <p className='lang'>{card.language}</p>
                <p className='original'>{card.phrase}</p>
                <hr/>
                <p className='translation'>{card.translation}</p>
                

            </div>
        ))}

    </div>
}

export default DisplayCards;
