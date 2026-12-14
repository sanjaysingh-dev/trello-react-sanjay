import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import trelloApi from "../api/trello";
import { Skeleton, Input, Button } from "antd";
import CardModal from "../components/CardModal";
import ListColumn from "../components/ListColumn";
import NavBar from "../components/Navbar";

const BoardDetails = () => {
  const { boardId } = useParams();
  const [board, setBoard] = useState({});
  const [lists, setLists] = useState([]);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeListId, setActiveListId] = useState(null);
  const [listName, setListName] = useState("");
  const [cardName, setCardName] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [editedName, setEditedName] = useState("");
  const [editedDesc, setEditedDesc] = useState("");
  const [checklists, setChecklists] = useState([]);
  const [checklistName, setChecklistName] = useState("");
  const [itemNames, setItemNames] = useState({});

  const fetchBoard = async () => {
    try {
      const response = await trelloApi.get(`/boards/${boardId}`);
      setBoard(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchList = async () => {
    try {
      const response = await trelloApi.get(`/boards/${boardId}/lists`);
      setLists(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchCards = async () => {
    try {
      const response = await trelloApi.get(`/boards/${boardId}/cards`);
      setCards(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchChecklists = async (cardId) => {
    try {
      const response = await trelloApi.get(`/cards/${cardId}/checklists`);

      setChecklists(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      await Promise.all([fetchCards(), fetchList(), fetchBoard()]);

      setLoading(false);
    };

    fetchData();
  }, [boardId]);

  const handleAddList = async () => {
    try {
      const response = await trelloApi.post(`/boards/${board.id}/lists`, {
        name: listName,
      });

      setLists((prevLists) => [...prevLists, response.data]);
      setListName("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddCard = async (listId) => {
    try {
      const response = await trelloApi.post("/cards", {
        name: cardName,
        idList: listId,
      });

      setCards((prevCards) => [...prevCards, response.data]);
      setCardName("");
      setActiveListId(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdateCard = async () => {
    try {
      const response = await trelloApi.put(`/cards/${selectedCard.id}`, null, {
        params: {
          name: editedName,
          desc: editedDesc,
        },
      });

      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === selectedCard.id ? response.data : card,
        ),
      );

      setSelectedCard(null);
      setEditedName("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddChecklist = async () => {
    try {
      const response = await trelloApi.post(
        `/cards/${selectedCard.id}/checklists`,
        {
          name: checklistName,
        },
      );

      setChecklists((prevChecklists) => [...prevChecklists, response.data]);

      setChecklistName("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteCard = async () => {
    try {
      await trelloApi.delete(`/cards/${selectedCard.id}`);

      setCards((prevCards) =>
        prevCards.filter((card) => card.id !== selectedCard.id),
      );

      setSelectedCard(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleCardClick = (card) => {
    setSelectedCard(card);
    setEditedName(card.name);
    setEditedDesc(card.desc || "");
    setChecklists([]);
    fetchChecklists(card.id);
  };

  const handleDeleteList = async (listId) => {
    try {
      await trelloApi.put(`/lists/${listId}/closed`, {
        value: true,
      });

      setLists((prevLists) => prevLists.filter((list) => list.id !== listId));
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteChecklist = async (checklistId) => {
    try {
      await trelloApi.delete(`/checklists/${checklistId}`);

      setChecklists((prevChecklists) =>
        prevChecklists.filter((checklist) => checklist.id !== checklistId),
      );
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddItem = async (checklistId) => {
    try {
      const response = await trelloApi.post(
        `/checklists/${checklistId}/checkItems`,
        {
          name: itemNames[checklistId],
        },
      );

      setChecklists((prevChecklists) =>
        prevChecklists.map((checklist) =>
          checklist.id === checklistId
            ? {
                ...checklist,
                checkItems: [...checklist.checkItems, response.data],
              }
            : checklist,
        ),
      );

      setItemNames((prev) => ({
        ...prev,
        [checklistId]: "",
      }));
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteItem = async (checklistId, itemId) => {
    try {
      await trelloApi.delete(`/checklists/${checklistId}/checkItems/${itemId}`);

      setChecklists((prevChecklists) =>
        prevChecklists.map((checklist) =>
          checklist.id === checklistId
            ? {
                ...checklist,
                checkItems: checklist.checkItems.filter(
                  (item) => item.id !== itemId,
                ),
              }
            : checklist,
        ),
      );
    } catch (error) {
      console.log(error);
    }
  };

  const handleToggleItem = async (itemId, currentState) => {
    try {
      const newState = currentState === "complete" ? "incomplete" : "complete";

      const response = await trelloApi.put(
        `/cards/${selectedCard.id}/checkItem/${itemId}`,
        null,
        {
          params: {
            state: newState,
          },
        },
      );

      setChecklists((prevChecklists) =>
        prevChecklists.map((checklist) => ({
          ...checklist,
          checkItems: checklist.checkItems.map((item) =>
            item.id === itemId ? { ...item, state: response.data.state } : item,
          ),
        })),
      );
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <Skeleton> </Skeleton>;
  }

  return (
    <>
      <NavBar />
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

/**
 * Made states for lists,cards and loading
 * useEffect() to fetch data. [boarderId] so it executes on changing the boardId
 *
 */
