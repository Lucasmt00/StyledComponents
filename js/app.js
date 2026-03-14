let index = 0;
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel img');
const totalSlides = slides.length;

setInterval(() => {
  index = (index + 1) % totalSlides;
  track.style.transform = `translateX(-${index * 100}%)`;
}, 3000);

// Carrossel
let index = 0;
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel img');
const totalSlides = slides.length;

setInterval(() => {
    index = (index + 1) % totalSlides;
    track.style.transform = `translateX(-${index * 100}%)`;
}, 3000);

// Clique nos cards para abrir a página do produto
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', e => {
        // Evita que o clique no botão "Adicionar ao Carrinho" redirecione
        if (!e.target.classList.contains('add-to-cart-btn')) {
            const link = card.getAttribute('data-link');
            if (link) {
                window.location.href = link;
            }
        }
    });
});

