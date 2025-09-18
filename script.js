const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');

// Ajustar o tamanho do canvas para a tela inteira
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const numStars = 500;
const stars = [];

for (let i = 0; i < numStars; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.5 + 0.5,
    speed: Math.random() * 0.5 + 0.05,
    opacity: Math.random(),
    twinkle: Math.random() * 0.02 + 0.01
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let star of stars) {
    // Animação de brilho (twinkle)
    star.opacity += (Math.random() - 0.5) * star.twinkle;
    star.opacity = Math.max(0, Math.min(1, star.opacity));

    // Movimento vertical (paralaxe)
    star.y -= star.speed;
    if (star.y < 0) {
      star.y = canvas.height;
      star.x = Math.random() * canvas.width;
    }

    // Desenhar estrela
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
    ctx.fill();
  }

  requestAnimationFrame(drawStars);
}

// Iniciar animação
drawStars();

// Ajustar tamanho do canvas se a janela for redimensionada
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
const buttons = document.querySelectorAll('.btn-glow');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-target');
    const infoBox = document.getElementById(targetId);

    const isVisible = infoBox.classList.contains('show');

    if (isVisible) {
      // Esconde com animação
      infoBox.classList.remove('show');
      setTimeout(() => infoBox.classList.add('hidden'), 500); // mesmo tempo da transição no CSS
    } else {
      // Mostra com animação
      infoBox.classList.remove('hidden');
      setTimeout(() => infoBox.classList.add('show'), 10);
    }
  });
});