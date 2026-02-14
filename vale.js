// ===== Image Viewer with Navigation =====
const images = Array.from(document.querySelectorAll('.photo-container img'));
let currentIndex = 0;

images.forEach((img, index) => {
  img.addEventListener('click', () => {
    currentIndex = index;
    openViewer();
  });
});

function openViewer() {
  // Create overlay
  const viewer = document.createElement('div');
  viewer.className = 'image-viewer';
  viewer.innerHTML = `
    <span class="viewer-arrow left">&#10094;</span>
    <img src="${images[currentIndex].src}" alt="${images[currentIndex].alt}">
    <span class="viewer-arrow right">&#10095;</span>
  `;
  document.body.appendChild(viewer);

  // Close viewer when clicking background
  viewer.addEventListener('click', e => {
    if (e.target === viewer) viewer.remove();
  });

  const imgElement = viewer.querySelector('img');

  // Navigation arrows
  viewer.querySelector('.left').addEventListener('click', e => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    imgElement.src = images[currentIndex].src;
    imgElement.alt = images[currentIndex].alt;
  });

  viewer.querySelector('.right').addEventListener('click', e => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % images.length;
    imgElement.src = images[currentIndex].src;
    imgElement.alt = images[currentIndex].alt;
  });
}