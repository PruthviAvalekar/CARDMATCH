import React from 'react';

function Card({ id, symbol, isFlipped, isMatched, onClick, disabled }) {
  const handleClick = () => {
    if (!disabled && !isFlipped && !isMatched) {
      onClick(id);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`
        relative w-16 h-20 sm:w-20 sm:h-24 cursor-pointer transform transition-all duration-300
        ${!disabled && !isFlipped && !isMatched ? 'hover:scale-105 hover:shadow-lg' : ''}
        ${disabled ? 'cursor-not-allowed' : ''}
      `}
      style={{ perspective: '1000px' }}
    >
      <div
        className={`
          relative w-full h-full transition-transform duration-500 transform-style-preserve-3d
          ${isFlipped || isMatched ? 'rotate-y-180' : ''}
        `}
      >
        {/* Card Back */}
        <div
          className={`
            absolute inset-0 w-full h-full rounded-lg shadow-md flex items-center justify-center
            backface-hidden border-2
            ${isMatched 
              ? 'bg-green-100 border-green-300' 
              : 'bg-gradient-to-br from-blue-400 to-blue-600 border-blue-700 hover:from-blue-500 hover:to-blue-700'
            }
          `}
        >
          {!isMatched && (
            <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-white bg-opacity-40 rounded-sm"></div>
            </div>
          )}
        </div>
        
        {/* Card Front */}
        <div
          className={`
            absolute inset-0 w-full h-full rounded-lg shadow-md flex items-center justify-center
            backface-hidden rotate-y-180 border-2
            ${isMatched 
              ? 'bg-green-50 border-green-200' 
              : 'bg-white border-gray-200'
            }
          `}
        >
          <span className="text-2xl sm:text-3xl">{symbol}</span>
        </div>
      </div>
    </div>
  );
}

export default Card;