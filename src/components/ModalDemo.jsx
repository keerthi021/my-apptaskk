import React, { useState } from "react";
import "./ModalDemo.css";

const ModalDemo = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <div style={{ padding: "20px" }}>
      <button className="open-button" onClick={openModal}>
        Open Modal
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            <h2>Modal Title</h2>
            <p>This is the modal content in black color.</p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModalDemo;
