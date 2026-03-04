const card = document.getElementById('card');

card.addEventListener('click', () => {
    // Alterna la clase 'open' para que la tarjeta gire
    card.classList.toggle('open');
});