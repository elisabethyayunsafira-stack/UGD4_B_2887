import React from 'react';
import { FaQuestion } from 'react-icons/fa';

function Card({ card, isFlipped, isMatched, onFlip }) {
  const handleClick = () => {
    if (!isFlipped && !isMatched) {
      onFlip(card.id);
    }
  };

  const isOpen = isFlipped || isMatched;
  const IconComponent = card.icon;

  return (
    <div className={`card-scene ${isMatched ? 'card-matched' : ''}`}>
      <div className={`card-inner ${isOpen ? 'flipped' : ''}`}>
        
        {/* Sisi belakang - kartu tertutup */}
        <div className="card-face card-back" onClick={handleClick}>
          <FaQuestion className="text-white/70 text-xl" />
        </div>

        {/* Sisi depan - kartu terbuka */}
        <div className={`card-face card-front ${isMatched ? 'card-matched' : ''}`}>
          {isOpen && (
            <span className="icon-pop">
              <IconComponent style={{ color: card.color, fontSize: '2rem' }} />
            </span>
          )}
        </div>

      </div>
    </div>
  );
}

export default Card;