import React, { useState } from 'react';
import Modal from 'react-modal';
import './ImageModal.css'; // якщо захочеш стилізувати

// Обов’язково вкажи root-елемент
Modal.setAppElement('#root');

const customStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
    padding: '0',
    border: 'none',
    background: 'transparent',
  },
};

const ImageModal = ({ images }) => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const openModal = (imageUrl) => {
    setSelectedImage(imageUrl);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedImage(null);
  };

  return (
    <div>
      <ul className="gallery">
        {images.map((image) => (
          <li key={image.id}>
            <img
              onClick={() => openModal(image.urls.regular)}
              src={image.urls.small}
              alt={image.alt_description || 'Unsplash image'}
            />
          </li>
        ))}
      </ul>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Image Modal"
      >
        {selectedImage && (
          <img
            src={selectedImage}
            alt="Large preview"
            style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: '8px' }}
          />
        )}
      </Modal>
    </div>
  );
};

export default ImageModal;
