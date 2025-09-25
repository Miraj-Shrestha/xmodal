import { useState } from "react";
import Modal from "./Modal";
import UserForm from "./UserForm";
import "./App.css";

export default function App(){
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleFormSubmit = () => {
    closeModal();
  };

  return (
    <div className="App">
      <h1>User Details Modal</h1>
      <button onClick={openModal}>Open Form</button>

      {isModalOpen && (
        <Modal onClose={closeModal}>
          <UserForm onSubmit={handleFormSubmit} />
        </Modal>
      )}
    </div>
  );
}