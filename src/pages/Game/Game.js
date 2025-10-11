import './Game.css';
import { symbols } from '../../symbols';
import InstructionModal from '../../modals/instructionmodal/InstructionModal';
import { useEffect, useState } from 'react';
import RevealModal from '../../modals/revealmodal/RevealModal';

const Game = () => {
    // create array 1..99
    const numbers = Array.from({ length: 99 }, (_, i) => i + 1);

    const shuffleArray = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
    const buildSymbolMap = () => {
    const shuffled = shuffleArray(symbols);
    const special = shuffled[0]; // symbol for multiples of 9
    const pool = shuffled.slice(1);
    const map = {};
    for (let n = 1; n <= 99; n++) {
      map[n] = (n % 9 === 0) ? special : pool[Math.floor(Math.random() * pool.length)];
    }
    return map;
  };

     const [symbolMap, setSymbolMap] = useState(() => buildSymbolMap());
  const [revealOpen, setRevealOpen] = useState(false);
  const [revealSymbol, setRevealSymbol] = useState(symbolMap[9] || '');
  const [isInstructionsModalOpen, setIsInstructionsModalOpen] = useState(true);

  const closeInstructionsModal = () => {
    setIsInstructionsModalOpen(false);
  };

  const refreshGame = () => {
    const newMap = buildSymbolMap();
    setSymbolMap(newMap);
    setRevealSymbol(newMap[9] || '');
    // reset other game state here if needed (selection, highlights, etc.)
  };

  useEffect(() => {
    if (symbolMap) setRevealSymbol(symbolMap[9] || '');
  }, [symbolMap]);


    useEffect(() => {
        // shuffle symbols each load
        const shuffled = [...symbols].sort(() => Math.random() - 0.5);
        // pick a symbol that will be used for all multiples of 9
        const target = shuffled[0];

        const map = {};
        const nonTarget = shuffled.filter((s) => s !== target);
        for (let n = 1; n <= 99; n++) {
            if (n % 9 === 0) {
                map[n] = target;
            } else {
                // assign a random symbol (can repeat) but prefer non-target symbols
                map[n] = nonTarget[Math.floor(Math.random() * nonTarget.length)];
            }
        }

        setSymbolMap(map);
    }, []);

    return (
        <div className="game-container">    
        
            {isInstructionsModalOpen && (
                <InstructionModal
                    isInstructionsModalOpen={isInstructionsModalOpen  }
                    closeModal={closeInstructionsModal}
                />
            )}
            <div className='header'>
              
            <p className="game-description">Search for the result number and concentrate on it's symbol.. Click reveal after 3 seconds.  
              <span className="instructions" onClick={()=>setIsInstructionsModalOpen(true)}>  Instructions</span>
            </p>
            </div>
            

            <div className="numbers-grid" role="list" aria-label="Numbers 1 to 99">
                {numbers.map((n) => (
                    <div key={n} className="number-item" role="listitem" tabIndex={0}>
                        <div className="symbol" aria-hidden="true">{symbolMap[n] || '•'}</div>
                        <div className="num">{n}</div>
                    </div>
                ))}
            </div>
          <div className="game-footer">
    <button
      className="reveal-btn"
      onClick={() => {
        setRevealSymbol(symbolMap?.[9] || '★');
        setRevealOpen(true);
      }}
      type="button"
    >
      Reveal
    </button>
  </div>

  {revealOpen && (
    <RevealModal
    open={revealOpen}
    symbol={revealSymbol}
    onClose={() => {
      setRevealOpen(false);
      refreshGame();
    }}
  />
  )}
        </div>
    );
};

export default Game;