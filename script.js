const sun = document.getElementById('sun');
const leftEye = document.querySelector('.left');

sun.addEventListener('mousedown', () => {
  // Blink the eye
  leftEye.style.transform = 'scaleY(0.1)';
});

sun.addEventListener('mouseup', () => {
  // Re-open the eye
  leftEye.style.transform = 'scaleY(1)';
});