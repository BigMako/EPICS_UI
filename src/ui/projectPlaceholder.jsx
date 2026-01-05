import React from "react";
import "./ui.css";

const Project = ({ onClick, children }) => {
    return (
        <div
            className="project"
            onClick={onClick}
        >
            {children}
        </div>
    );
}

export default Project;