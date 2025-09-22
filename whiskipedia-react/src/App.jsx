import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./Homepage";
import RecipeFeed from "./RecipeFeed";
import Instructions from "./Instructions"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/recipes" element={<RecipeFeed />} />
        <Route path="/recipe/:id" element={<Instructions />} /> 
      </Routes>
    </Router>
  );
}

export default App;
