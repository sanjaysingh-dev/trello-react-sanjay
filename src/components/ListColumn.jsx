import React from "react";
import { Card, Button, Input } from "antd";
import CardItem from "./CardItem";

const ListColumn = ({
  list,
  cards,
  activeListId,
  setActiveListId,
  cardName,
  setCardName,
  handleAddCard,
  onCardClick,
  handleDeleteList,
}) => {
  return (
    <Card
      key={list.id}
      title={list.name}
      className="w-72 shrink-0"
      extra={
        <Button danger type="text" onClick={() => handleDeleteList(list.id)}>
          Delete
        </Button>
      }
    >
      {cards
        .filter((card) => card.idList === list.id)
        .map((card) => (
          <div key={card.id} className="mb-2">
            <CardItem card={card} onCardClick={onCardClick} />
          </div>
        ))}
      <Button onClick={() => setActiveListId(list.id)}>+ Add a card</Button>
      {activeListId === list.id && (
        <div>
          <Input
            placeholder="Enter card name..."
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
          />

          <Button type="primary" onClick={() => handleAddCard(list.id)}>
            Add
          </Button>
        </div>
      )}
    </Card>
  );
};

export default ListColumn;
