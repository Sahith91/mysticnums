import React from 'react';
import './Home.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagic } from '@fortawesome/free-solid-svg-icons';// Import the crystal ball icon
import { Link } from 'react-router-dom';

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
            <Link to="/game" className="start-btn">
                <button
                className="home-button"
                
            >
                Start the Magic
            </button>
            </Link>
        </div>
    );
};

export default Home;