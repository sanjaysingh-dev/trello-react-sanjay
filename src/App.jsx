import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import MainLayout from "./layouts/MainLayout";

import BoardDetails from "./pages/BoardDetails";

const App = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/boards/:boardId" element={<BoardDetails />} />
      </Route>
    </Routes>
  );
};

export default App;
