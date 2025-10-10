import './Game.css';
import { symbols } from '../../symbols';
import InstructionModal from '../../modals/instructionmodal/InstructionModal';
import { useEffect, useState } from 'react';

const Game = () => {
    // create array 1..99
    const numbers = Array.from({ length: 99 }, (_, i) => i + 1);

    const [symbolMap, setSymbolMap] = useState({});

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
            <InstructionModal openInitially={true} />
            <h1 className="game-title">Choose a Number</h1>
            <p className="game-description">Each number has a symbol — try to remember the symbol for your number.</p>

            <div className="numbers-grid" role="list" aria-label="Numbers 1 to 99">
                {numbers.map((n) => (
                    <div key={n} className="number-item" role="listitem" tabIndex={0}>
                        <div className="symbol" aria-hidden="true">{symbolMap[n] || '•'}</div>
                        <div className="num">{n}</div>
                    </div>
                ))}
            </div>
            <div className="game-footer">
                <button className="btn reveal-btn" type="button">Reveal</button>
            </div>
        </div>
    );
};

export default Game;