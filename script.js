function toggleInfo() {
  const info = document.querySelector('.info');
  const button = document.querySelector('button');

  if (info.style.display === 'none') {
    info.style.display = 'block';
    button.textContent = 'Hide Details';
  } else {
    info.style.display = 'none';
    button.textContent = 'Show Details';
  }
}
