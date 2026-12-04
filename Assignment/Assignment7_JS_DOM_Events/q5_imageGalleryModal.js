// Q5: Image Gallery with Modal Preview
const galleryGrid = document.getElementById('galleryGrid');
const imageModal = document.getElementById('imageModal');
const modalContent = document.getElementById('modalContent');
const modalImage = document.getElementById('modalImage');

// Open modal with clicked image
galleryGrid.addEventListener('click', (event) => {
  if (event.target.tagName === 'IMG') {
    modalImage.src = event.target.src;
    modalImage.alt = event.target.alt;
    imageModal.classList.add('open');
  }
});

// Prevent clicks inside modal content from closing the modal
modalContent.addEventListener('click', (event) => {
  event.stopPropagation();
});

// Clicking outside modal content closes the modal
imageModal.addEventListener('click', () => {
  imageModal.classList.remove('open');
});
