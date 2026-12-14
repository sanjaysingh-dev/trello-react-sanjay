import React, { useState, useEffect } from "react";
import trelloApi from "../api/trello";
import { Skeleton, Card } from "antd";
import { Link } from "react-router-dom";

const BoardContainer = () => {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBoards = async () => {
    try {
      const response = await trelloApi.get("/members/me/boards");
      setBoards(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);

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
