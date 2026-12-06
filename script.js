const luckyButton = document.getElementById('lucky');

luckyButton.addEventListener('click', () => {
  const query = document.querySelector('input[name="q"]').value.trim();
  if (!query) {
    alert('Please enter something to search first.');
    document.querySelector('input[name="q"]').focus();
    return;
  }
  window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=1`;
});
