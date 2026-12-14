import React from "react";
import { Modal, Input, Button, Checkbox } from "antd";

const CardModal = ({
  selectedCard,
  setSelectedCard,
  editedName,
  setEditedName,
  editedDesc,
  setEditedDesc,
  handleUpdateCard,
  checklists,
  checklistName,
  setChecklistName,
  handleAddChecklist,
  handleDeleteCard,
  handleDeleteChecklist,
  itemNames,
  setItemNames,
  handleAddItem,
  handleDeleteItem,
  handleToggleItem,
}) => {
  return (
    <Modal
      open={selectedCard !== null}
      onCancel={() => setSelectedCard(null)}
      title={selectedCard?.name}
      footer={null}
    >
      <p>
        <span>Card Name</span>

        <Input
          value={editedName}
          onChange={(e) => setEditedName(e.target.value)}
        />

        <span>Description</span>

        <Input.TextArea
          placeholder="Add a description..."
          value={editedDesc}
          onChange={(e) => setEditedDesc(e.target.value)}
          rows={2}
        />
      </p>
      <h3 className="font-bold mt-4">Checklists</h3>

      {checklists.map((checklist) => (
        <div key={checklist.id} className="mt-4">
          <div className="flex justify-between items-center">
            <span className="font-semibold">{checklist.name}</span>

            <Button
              danger
              type="text"
              onClick={() => handleDeleteChecklist(checklist.id)}
            >
              Delete
            </Button>
          </div>

          <div className="ml-4 mt-2">
            {checklist.checkItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center mb-2"
              >
                <Checkbox
                  checked={item.state === "complete"}
                  onChange={() => handleToggleItem(item.id, item.state)}
                >
                  <span
                    className={
                      item.state === "complete"
                        ? "line-through text-gray-400"
                        : ""
                    }
                  >
                    {item.name}
                  </span>
                </Checkbox>

                <Button
                  danger
                  type="text"
                  onClick={() => handleDeleteItem(checklist.id, item.id)}
                >
                  Delete
                </Button>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mt-2">
            <Input
              placeholder="Enter checklist item..."
              value={itemNames[checklist.id] || ""}
              onChange={(e) =>
                setItemNames({
                  ...itemNames,
                  [checklist.id]: e.target.value,
                })
              }
            />

            <Button type="primary" onClick={() => handleAddItem(checklist.id)}>
              Add Item
            </Button>
          </div>
        </div>
      ))}

      <div className="mt-3">
        <Input
          placeholder="Enter checklist name..."
          value={checklistName}
          onChange={(e) => setChecklistName(e.target.value)}
        />

        <Button type="primary" className="mt-2" onClick={handleAddChecklist}>
          Add Checklist
        </Button>
      </div>

      <div className="flex justify-between mt-4">
        <Button danger onClick={handleDeleteCard}>
          Delete Card
        </Button>

        <Button type="primary" onClick={handleUpdateCard}>
          Save
        </Button>
      </div>
    </Modal>
  );
};

export default CardModal;
