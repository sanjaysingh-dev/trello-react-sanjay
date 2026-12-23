import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Skeleton, Input, Button } from "antd";
import CardModal from "../components/CardModal";
import ListColumn from "../components/ListColumn";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBoardDetails,
  addList,
  addCard,
  deleteCard,
  updateCard,
  deleteList,
  fetchChecklists,
  addChecklist,
  deleteChecklist,
  addChecklistItem,
  deleteChecklistItem,
  toggleChecklistItem,
} from "../redux/slices/boardDetailsSlice";

const BoardDetails = () => {
  const { boardId } = useParams();
  const dispatch = useDispatch();

  const [listName, setListName] = useState("");
  const [cardName, setCardName] = useState("");
  const [activeListId, setActiveListId] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [editedName, setEditedName] = useState("");
  const [editedDesc, setEditedDesc] = useState("");
  const [checklistName, setChecklistName] = useState("");
  const [itemNames, setItemNames] = useState({});

  const { board, lists, cards, checklists, loading, error } = useSelector(
    (state) => state.boardDetails,
  );

  useEffect(() => {
    dispatch(fetchBoardDetails(boardId));
  }, [dispatch, boardId]);

  if (loading) return <Skeleton active />;

  if (error) return <p>Failed to load board: {error}</p>;

  if (!board) return <p>Board not found.</p>;

  const handleAddList = async () => {
    try {
      await dispatch(addList({ boardId: board.id, listName })).unwrap();
      setListName("");
    } catch (error) {
      alert(error);
    }
  };

  const handleDeleteList = async (listId) => {
    try {
      await dispatch(deleteList(listId)).unwrap();
    } catch (error) {
      alert(error);
    }
  };

  const handleAddCard = async (listId) => {
    try {
      await dispatch(addCard({ listId, cardName })).unwrap();
      setCardName("");
      setActiveListId(null);
    } catch (error) {
      alert(error);
    }
  };

  const handleDeleteCard = async () => {
    try {
      await dispatch(deleteCard(selectedCard.id)).unwrap();
      setSelectedCard(null);
    } catch (error) {
      alert(error);
    }
  };

  const handleUpdateCard = async () => {
    try {
      await dispatch(
        updateCard({
          cardId: selectedCard.id,
          name: editedName,
          desc: editedDesc,
        }),
      ).unwrap();

      setSelectedCard(null);
      setEditedName("");
    } catch (error) {
      alert(error);
    }
  };

  const handleCardClick = async (card) => {
    setSelectedCard(card);
    setEditedName(card.name);
    setEditedDesc(card.desc || "");

    try {
      await dispatch(fetchChecklists(card.id)).unwrap();
    } catch (error) {
      alert(error);
    }
  };

  const handleAddChecklist = async () => {
    try {
      await dispatch(
        addChecklist({
          cardId: selectedCard.id,
          checklistName,
        }),
      ).unwrap();

      setChecklistName("");
    } catch (error) {
      alert(error);
    }
  };

  const handleDeleteChecklist = async (checklistId) => {
    try {
      await dispatch(deleteChecklist({ checklistId })).unwrap();
    } catch (error) {
      alert(error);
    }
  };

  const handleAddItem = async (checklistId) => {
    try {
      const itemName = itemNames[checklistId];

      await dispatch(addChecklistItem({ checklistId, itemName })).unwrap();

      setItemNames((prev) => ({
        ...prev,
        [checklistId]: "",
      }));
    } catch (error) {
      alert(error);
    }
  };

  const handleDeleteItem = async (checklistId, itemId) => {
    try {
      await dispatch(deleteChecklistItem({ checklistId, itemId })).unwrap();
    } catch (error) {
      alert(error);
    }
  };

  const handleToggleItem = async (itemId, currentState) => {
    try {
      const state = currentState === "complete" ? "incomplete" : "complete";

      await dispatch(
        toggleChecklistItem({
          cardId: selectedCard.id,
          itemId,
          state,
        }),
      ).unwrap();
    } catch (error) {
      alert(error);
    }
  };

  return (
    <>
      <title>{board.name}</title>
      <div className="min-h-screen bg-gray-100 p-4 ">
        <h1 className="text-2xl m-5 font-bold">{board.name}</h1>
        <div className="flex gap-2 m-5">
          <div className="ml-auto">
            <Input
              placeholder="Enter list name..."
              value={listName}
              onChange={(e) => setListName(e.target.value)}
            />
          </div>

          <Button type="primary" onClick={handleAddList}>
            Add List
          </Button>
        </div>

        <div className="flex gap-4 items-start overflow-x-auto p-10">
          {lists.map((list) => (
            <ListColumn
              key={list.id}
              list={list}
              cards={cards}
              activeListId={activeListId}
              setActiveListId={setActiveListId}
              cardName={cardName}
              setCardName={setCardName}
              handleAddCard={handleAddCard}
              onCardClick={handleCardClick}
              handleDeleteList={handleDeleteList}
            />
          ))}
        </div>
        <CardModal
          selectedCard={selectedCard}
          setSelectedCard={setSelectedCard}
          editedName={editedName}
          setEditedName={setEditedName}
          editedDesc={editedDesc}
          setEditedDesc={setEditedDesc}
          handleUpdateCard={handleUpdateCard}
          checklists={checklists}
          checklistName={checklistName}
          setChecklistName={setChecklistName}
          handleAddChecklist={handleAddChecklist}
          handleDeleteCard={handleDeleteCard}
          handleDeleteChecklist={handleDeleteChecklist}
          itemNames={itemNames}
          setItemNames={setItemNames}
          handleAddItem={handleAddItem}
          handleToggleItem={handleToggleItem}
          handleDeleteItem={handleDeleteItem}
        />
      </div>
    </>
  );
};

export default BoardDetails;
