import React from 'react';  
import { useState } from 'react';

import "./ui.css";

/** Components for Rover Page */
const Rover = ({onBack}) => {
    const [direction, setDirection] = useState("Rover idle");
    
    return (
        <div id="rover-container">
            <h1>Rover</h1>

            <div className="rover-header">
                <button className="back-button" onClick={onBack}>
                    Back to Projects
                </button>

                <p className="rover-status">
                {direction ? `Status: ${direction}` : "\u00A0"}
                </p>
            </div>

            <RoverButtons setDirection={setDirection} />

        </div>
        
    );
}

const RoverButtons = ({setDirection}) => {
    
    return (
        // ai slop
        <div className="dpad">
            <button
            className="dpad-btn up"
            onClick={() => setDirection("Rover moving forward")}
            >
            ▲
            </button>

            <button
            className="dpad-btn left"
            onClick={() => setDirection("Rover turning left")}
            >
            ◀
            </button>

            <button
            className="dpad-btn right"
            onClick={() => setDirection("Rover turning right")}
            >
            ▶
            </button>

            <button
            className="dpad-btn down"
            onClick={() => setDirection("Rover moving backward")}
            >
            ▼
            </button>
        </div>
    )
}

export default Rover;   