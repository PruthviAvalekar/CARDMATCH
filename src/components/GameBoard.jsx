import React, { useState, useEffect } from 'react';
import Card from './Card';

const CARD_SYMBOLS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

function GameBoard({ gameState, onStart, onMove, onComplete }) {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [isChecking, setIsChecking] = useState(false);

  // Initialize cards
  useEffect(() => {
    const shuffledCards = [...CARD_SYMBOLS, ...CARD_SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({
        id: index,
        symbol,
        isFlipped: false,
        isMatched: false
      }));
    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setIsChecking(false);
  }, []);

  // Check for matches when 2 cards are flipped
  useEffect(() => {
    if (flippedCards.length === 2) {
      setIsChecking(true);
      const [first, second] = flippedCards;
      
      if (cards[first].symbol === cards[second].symbol) {
        // Match found
        setTimeout(() => {
          setMatchedCards(prev => [...prev, first, second]);
          setFlippedCards([]);
          setIsChecking(false);
        }, 800);
      } else {
        // No match
        setTimeout(() => {
          setFlippedCards([]);
          setIsChecking(false);
        }, 1200);
      }
      
      onMove();
    }
  }, [flippedCards, cards, onMove]);

  // Check for game completion
  useEffect(() => {
    if (matchedCards.length === cards.length && cards.length > 0) {
      setTimeout(() => {
        onComplete();
      }, 500);
    }
  }, [matchedCards, cards, onComplete]);

  const handleCardClick = (cardId) => {
    // Start game on first click
    if (gameState === 'waiting') {
      onStart();
    }
    
    // Don't allow clicks when paused, checking, or game completed
    if (gameState === 'paused' || isChecking || gameState === 'completed') {
      return;
    }
    
    // Don't allow clicking already flipped or matched cards
    if (flippedCards.includes(cardId) || matchedCards.includes(cardId)) {
      return;
    }
    
    // Don't allow more than 2 flipped cards
    if (flippedCards.length >= 2) {
      return;
    }
    
    setFlippedCards(prev => [...prev, cardId]);
  };

  if (cards.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading game...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {gameState === 'waiting' && (
        <div className="text-center mb-6">
          <p className="text-gray-600 mb-4">Click any card to start the game!</p>
        </div>
      )}
      
      {gameState === 'paused' && (
        <div className="text-center mb-6 bg-yellow-50 p-4 rounded-lg">
          <p className="text-yellow-700 font-semibold">Game Paused</p>
          <p className="text-yellow-600 text-sm">Click Resume to continue</p>
        </div>
      )}

      <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-md mx-auto">
        {cards.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            symbol={card.symbol}
            isFlipped={flippedCards.includes(card.id)}
            isMatched={matchedCards.includes(card.id)}
            onClick={() => handleCardClick(card.id)}
            disabled={gameState === 'paused' || isChecking || gameState === 'completed'}
          />
        ))}
      </div>
    </div>
  );
}

export default GameBoard;