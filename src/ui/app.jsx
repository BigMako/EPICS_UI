import React, { useState } from "react";

import ProjectGrid from "./projectGrid.jsx";
import Rover from "./rover.jsx";
import Titlebar from "./titlebar.jsx";

import "./ui.css";

// Creates Root component
// Put global state here & component layout

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <div className="app-shell">

        <Titlebar />

        {(page === "home") && (
          <ProjectGrid
          pageSelect={(proj) => setPage(proj)}
          />
        )}

        {(page === "Rover") && (
          <Rover 
          onBack={() => setPage("home")}
          />
        )}

      </div>
    </>
 
  );

}

