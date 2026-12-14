import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import BoardDetails from "./pages/BoardDetails";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/boards/:boardId" element={<BoardDetails />}></Route>
    </Routes>
  );
};

export default App;
