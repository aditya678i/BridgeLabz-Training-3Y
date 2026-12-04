// Q7: Detect Mouse Path & Coordinates Logger
const trackingBox = document.getElementById('trackingBox');
const coordsDisplay = document.getElementById('coordsDisplay');

trackingBox.addEventListener('mousemove', (event) => {
  coordsDisplay.textContent = `clientX: ${event.clientX}, clientY: ${event.clientY}`;
});

trackingBox.addEventListener('dblclick', (event) => {
  const rect = trackingBox.getBoundingClientRect();
  const dot = document.createElement('div');
  dot.className = 'red-dot';
  dot.style.left = `${event.clientX - rect.left}px`;
  dot.style.top = `${event.clientY - rect.top}px`;
  trackingBox.appendChild(dot);
});
