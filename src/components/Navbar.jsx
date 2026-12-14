import React, { useState } from "react";
import { Button, Input, Modal } from "antd";
import { PlusCircleTwoTone } from "@ant-design/icons";
import { useNavigate, Link } from "react-router-dom";
import trelloApi from "../api/trello";
import TrelloLogo from "../assets/Trello.png";

const Navbar = () => {
  const [showModal, setShowModal] = useState(false);
  const [boardName, setBoardName] = useState("");

  const navigate = useNavigate();

  const handleCreateBoard = async () => {
    try {
      const response = await trelloApi.post("/boards", {
        name: boardName,
      });

      setBoardName("");
      setShowModal(false);

      navigate(`/boards/${response.data.id}`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-between items-center gap-3 bg-linear-to-r from-[#1D4ED8] via-[#4338CA] to-[#6D28D9] text-white p-3">
      <img
        src={TrelloLogo}
        alt="Trello Logo"
        className="h-9 w-9 object-contain"
      />

      <Link to="/">
        <span className="font-['Pacifico'] text-3xl">Trello</span>
      </Link>
      <Button size="large" onClick={() => setShowModal(true)}>
        <PlusCircleTwoTone />
        Create
      </Button>

      <Modal
        title="Create a new board"
        open={showModal}
        onCancel={() => setShowModal(false)}
        footer={null}
      >
        <Input
          placeholder="Enter board name..."
          value={boardName}
          onChange={(e) => setBoardName(e.target.value)}
        />

        <Button
          type="primary"
          className="mt-3"
          block
          disabled={!boardName.trim()}
          onClick={handleCreateBoard}
        >
          Create Board
        </Button>
      </Modal>
    </div>
  );
};

export default Navbar;
