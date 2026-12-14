import React from "react";
import { Card } from "antd";

const CardItem = ({ card, onCardClick }) => {
  return (
    <Card size="small" onClick={() => onCardClick(card)}>
      {card.name}
    </Card>
  );
};

export default CardItem;
