import React from "react";

import "./ui.css";

const Titlebar = () => {
    return (
        <div className="title-bar">
        <span>EPICS UI</span>
        <button className="close-button" onClick={() => window.windowAPI.quit()}>
            ✕
        </button>
        </div>

    )
}

export default Titlebar;