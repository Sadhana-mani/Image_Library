import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dummy from "./components/Dummy";
import Photolibrary from "./components/Photolibrary";
import Header from "./components/Header";
import HomePage from "./components/HomePage";

function App() {
  return (
  
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/photo" element={<Photolibrary />} />
        <Route path="/dummy" element={<Dummy />} />
      </Routes>
  );
}

export default App;
