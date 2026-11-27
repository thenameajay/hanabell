import React, { useState, useEffect } from 'react';
import '../Styles/Thoughts.css'; // Assuming you have a CSS file for styling the thoughts
import thoughts from '../Data/quotes';

// Thoughts component: Handles the logic and display of random thoughts
const Thoughts = () => {
    // State to hold the current thought being displayed
    const [currentThought, setCurrentThought] = useState('');
    // Array of thoughts to choose from


    // Function to select and set a random thought
    const getRandomThought = () => {
        const randomIndex = Math.floor(Math.random() * thoughts.length);
        setCurrentThought(thoughts[randomIndex]);
    };

    // Effect to set an initial random thought when the component mounts
    useEffect(() => {
        getRandomThought();
    }, []); // Empty dependency array ensures this runs only once on mount

    return (
        <div id='thoughts-container'>
            <div id='thoughts-content-div'>
                <div id='thoughts-content'>
                    <p id='thoughts-text'>
                        "{currentThought.quoteText}"
                    </p>
                    <p id='thoughts-author'>
                        - {currentThought.quoteAuthor}
                    </p>
                </div>
            </div>
            <button className='theme-btns'
                onClick={getRandomThought}
            >
                Next
            </button>
        </div>
    );
};

export default Thoughts;