import React from 'react';
import './Home.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagic } from '@fortawesome/free-solid-svg-icons';// Import the crystal ball icon

const Home = () => {
    return (
        <div className="home-container">
            <h1 className="home-title">
                <FontAwesomeIcon icon={faMagic} className="icon" /> {/* Crystal ball icon */}
                MysticNums
            </h1>
            <p className="home-description">
                Welcome to <strong>MysticNums</strong>! Experience the magic of mind reading with numbers.
                Think of a number, follow the steps, and let the golden magic reveal your thoughts!
            </p>
            <button
                className="home-button"
                onClick={() => window.location.href = '/game'}
            >
                Start the Magic
            </button>
        </div>
    );
};

export default Home;