import React, { useState, useEffect } from 'react';
import GameBoard from './components/GameBoard';
import { getBestScore, setBestScore } from './utils/localStorage';
import { Timer, RotateCcw, Play, Pause } from 'lucide-react';

function App() {
  const [gameState, setGameState] = useState('waiting'); // waiting, playing, paused, completed
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [bestScore, setBestScoreState] = useState(getBestScore());
  const [isNewBest, setIsNewBest] = useState(false);

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [gameState]);

  const startGame = () => {
    setGameState('playing');
  };

  const pauseGame = () => {
    setGameState('paused');
  };

  const resumeGame = () => {
    setGameState('playing');
  };

  const restartGame = () => {
    setGameState('waiting');
    setMoves(0);
    setSeconds(0);
    setIsNewBest(false);
  };

  const handleGameComplete = () => {
    setGameState('completed');
    
    // Check if new best score
    if (moves < bestScore) {
      setBestScore(moves);
      setBestScoreState(moves);
      setIsNewBest(true);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Memory Match</h1>
          <p className="text-gray-600">Find all matching pairs in the fewest moves!</p>
        </div>

        {/* Game Stats */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div className="flex space-x-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{moves}</div>
                <div className="text-sm text-gray-500">Moves</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 flex items-center justify-center">
                  <Timer className="w-5 h-5 mr-1" />
                  {formatTime(seconds)}
                </div>
                <div className="text-sm text-gray-500">Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {bestScore === Infinity ? '--' : bestScore}
                </div>
                <div className="text-sm text-gray-500">Best</div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              {gameState === 'playing' && (
                <button
                  onClick={pauseGame}
                  className="flex items-center space-x-1 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Pause className="w-4 h-4" />
                  <span>Pause</span>
                </button>
              )}
              
              {gameState === 'paused' && (
                <button
                  onClick={resumeGame}
                  className="flex items-center space-x-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>Resume</span>
                </button>
              )}
              
              <button
                onClick={restartGame}
                className="flex items-center space-x-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart</span>
              </button>
            </div>
          </div>
        </div>

        {/* Game Complete Message */}
        {gameState === 'completed' && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6 text-center">
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              🎉 Congratulations!
            </h2>
            <p className="text-gray-700 mb-2">
              You completed the game in {moves} moves and {formatTime(seconds)}!
            </p>
            {isNewBest && (
              <p className="text-yellow-600 font-semibold">
                🏆 New best score!
              </p>
            )}
          </div>
        )}

        {/* Game Board */}
        <GameBoard
          gameState={gameState}
          onStart={startGame}
          onMove={() => setMoves(m => m + 1)}
          onComplete={handleGameComplete}
          key={gameState === 'waiting' ? Math.random() : 'game'}
        />
      </div>
    </div>
  );
}

export default App;