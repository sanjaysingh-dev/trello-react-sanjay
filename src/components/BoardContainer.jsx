import React, { useState, useEffect } from "react";
import { Skeleton, Card } from "antd";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBoards } from "../redux/slices/boardsSlice";

const BoardContainer = () => {
  const dispatch = useDispatch();

  const boards = useSelector((state) => state.boards.boards);
  const loading = useSelector((state) => state.boards.loading);
  const error = useSelector((state) => state.boards.error);

  useEffect(() => {
    dispatch(fetchBoards());
  }, [dispatch]);

  const starredBoards = boards.filter((board) => board.starred);

  if (loading) {
    return <Skeleton />;
  }

  return (
    <div className="w-full min-h-[calc(100vh-64px)] bg-gray-100 p-10">
      {/* Starred Boards */}
      <h2 className="text-xl font-bold mb-4 mt-10">Starred Boards</h2>

      <div className="flex flex-wrap gap-5">
        {starredBoards.map((board) => (
          <Card key={board.id}>
            <Link to={`/boards/${board.id}`}>{board.name}</Link>
          </Card>
        ))}
      </div>

      {/* All Boards */}
      <h2 className="text-xl font-bold mb-4 mt-10">All Boards</h2>

      <div className="flex flex-wrap gap-5">
        {boards.map((board) => (
          <Card key={board.id}>
            <Link to={`/boards/${board.id}`}>{board.name}</Link>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default BoardContainer;
