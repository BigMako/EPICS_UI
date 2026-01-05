import React from "react";
import Project from "./projectPlaceholder.jsx";
import "./ui.css";

// Placeholder Projects
const projects = [
  "Project A",
  "Project B",
  "Project C",
  "Project D",
  "Project E",
  // "Project F",
  "Rover"
]

const ProjectGrid = ({ pageSelect }) => {
  return (
    <div
      id="grid-container"
    >
      {projects.map((projName, index) => (
        <Project
          key={index}
          onClick={() => pageSelect(projName)}
        >
          {projName}
        </Project>
      ))}
    </div>
  )
} 

export default ProjectGrid;