// ── Elementos ──
const btnNo    = document.getElementById('btnNo');
const btnSi    = document.getElementById('btnSi');
const pregunta = document.getElementById('pregunta');
const exito    = document.getElementById('exito');

let intentos = 0;

// ── Mover el botón a un lugar aleatorio de la pantalla ──
function escapar() {
  // El truco maestro: Volverlo absoluto SOLO cuando empieza a escapar
  if (btnNo.style.position !== 'absolute') {
    btnNo.style.position = 'absolute';
  }

  const margen = 60;
  const maxX = window.innerWidth  - btnNo.offsetWidth  - margen;
  const maxY = window.innerHeight - btnNo.offsetHeight - margen;

  btnNo.style.left = (Math.random() * (maxX - margen) + margen) + 'px';
  btnNo.style.top  = (Math.random() * (maxY - margen) + margen) + 'px';

  intentos++;
  btnNo.textContent = mensajes[Math.min(intentos, mensajes.length - 1)];

  if (intentos >= 40) {
    btnNo.style.fontSize = Math.max(10, 16 - intentos * 1.2) + 'px';
  }
}

// ── Respuesta positiva con animación de brinco ──
function aceptar() {
  btnNo.style.display = 'none';
  pregunta.classList.add('saliendo');

  setTimeout(() => {
    pregunta.hidden = true;
    pregunta.classList.remove('saliendo');
    exito.hidden = false;
    exito.classList.add('entrando');
    exito.addEventListener('animationend', () => exito.classList.remove('entrando'), { once: true });
  }, 260);
}

// ── Eventos ──
btnNo.addEventListener('mouseenter', escapar);
btnNo.addEventListener('touchstart',  escapar);
btnSi.addEventListener('click', aceptar);