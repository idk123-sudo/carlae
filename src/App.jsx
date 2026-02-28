import React, { useState } from 'react';

export default function App() {
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 70, y: 50 });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleYesClick = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setYesButtonSize(1);
      setNoButtonPosition({ x: 70, y: 50 });
      setShowSuccess(false);
    }, 5000);
  };

  const handleNoMouseEnter = () => {
    let newX, newY;
    do {
      newX = Math.random() * 90 + 5;
      newY = Math.random() * 90 + 5;
    } while (newX < 45 && Math.abs(newY - 50) < 20);
    
    setNoButtonPosition({ x: newX, y: newY });
    setYesButtonSize(prev => Math.min(prev + 0.25, 4));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 flex items-center justify-center p-4 relative overflow-hidden">
      {showSuccess && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
          <div className="bg-white rounded-3xl p-8 text-center max-w-md mx-4 border-4 border-pink-300 shadow-2xl">
            <div className="text-6xl mb-4">🌟</div>
            <h2 className="text-3xl font-bold text-pink-600 mb-4">Gracias Carla</h2>
            <p className="text-gray-700 text-lg mb-6">
              Sabia que ibas a decir que si eres la mejor
            </p>
            <div className="text-4xl animate-bounce">✨💕✨</div>
          </div>
        </div>
      )}
      
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center relative z-10 border-4 border-pink-200">
        <div className="text-5xl mb-6">👑</div>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Carla</h1>
        <p className="text-xl text-pink-600 font-semibold mb-8">
          Nos volvemos a hablar??
        </p>
        
        <div className="relative h-32 flex items-center justify-center">
          <button
            onClick={handleYesClick}
            className="bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 z-10"
            style={{
              padding: '1rem 2rem',
              fontSize: `${16 * yesButtonSize}px`,
              minWidth: `${140 * yesButtonSize}px`,
              minHeight: `${50 * yesButtonSize}px`,
              position: 'absolute',
              left: '30%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            claro que siii 
          </button>
          
          <button
            onMouseEnter={handleNoMouseEnter}
            className="absolute bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold rounded-full shadow-lg transition-all duration-300 hover:scale-105"
            style={{
              padding: '1rem 2rem',
              fontSize: '16px',
              left: `${noButtonPosition.x}%`,
              top: `${noButtonPosition.y}%`,
              transform: 'translate(-50%, -50%)',
              minWidth: '140px',
              minHeight: '50px',
              zIndex: 5,
            }}
          >
            qva sorry
          </button>
        </div>
        
        <p className="text-gray-600 mt-8 text-sm italic">
          enga ya
        </p>
      </div>
      
      <div className="absolute inset-0 pointer-events-none opacity-15">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-400 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 25 + 15}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>
    </div>
  );
}
