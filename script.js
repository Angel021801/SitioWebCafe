// Abrir y cerrar menú lateral
const toggleMenu = document.getElementById('toggleMenu');
const sidebar = document.getElementById('sidebar');

toggleMenu.addEventListener('click', () => {
  if (sidebar.style.left === '0px') {
    sidebar.style.left = '-250px';
  } else {
    sidebar.style.left = '0px';
  }
});

// Cambiar foto de usuario
const fotoInput = document.getElementById('fotoInput');
const imagenUsuario = document.getElementById('imagenUsuario');

fotoInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      imagenUsuario.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Mostrar sección al hacer clic
const menuBtns = document.querySelectorAll('.menu-btn');
const secciones = document.querySelectorAll('.contenido');

menuBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    secciones.forEach(sec => sec.classList.remove('visible'));
    document.getElementById(btn.dataset.section).classList.add('visible');
    sidebar.style.left = '-250px';
  });
});

// Carrusel de imágenes
document.querySelectorAll('.carousel').forEach(carousel => {
  let index = 0;
  const images = carousel.querySelectorAll('img');

  if (images.length > 0) {
    images[0].classList.add('active');
  }

  function showImage(i) {
    images.forEach(img => img.classList.remove('active'));
    images[i].classList.add('active');
  }

  function nextImage() {
    index = (index + 1) % images.length;
    showImage(index);
  }

  setInterval(nextImage, 3000); // Cambia cada 3s
});

// Comentarios dinámicos
document.getElementById("comentarioForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const comentario = document.getElementById("comentario").value;

  if (nombre && comentario) {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${nombre}:</strong> ${comentario}`;
    document.getElementById("listaComentarios").appendChild(li);

    // Limpiar inputs
    document.getElementById("nombre").value = "";
    document.getElementById("comentario").value = "";
  }
});

// Funcionalidad de Like en cada comentario
function activarLikes() {
  const botones = document.querySelectorAll(".like-btn");
  botones.forEach((btn) => {
    btn.addEventListener("click", () => {
      const count = btn.querySelector(".like-count");
      count.textContent = parseInt(count.textContent) + 1;
    });
  });
}

// Activar likes en los comentarios existentes
activarLikes();

// Cuando se agregue un nuevo comentario también tendrá botón de like
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const comentario = document.getElementById("comentario").value.trim();

  if (nombre && comentario) {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${nombre}:</strong> ${comentario} 
                    <button class="like-btn">👍 <span class="like-count">0</span></button>`;
    lista.appendChild(li);

    // Actualizar contador de comentarios
    contador.textContent = lista.children.length;

    // Limpiar inputs
    document.getElementById("nombre").value = "";
    document.getElementById("comentario").value = "";

    // Activar like en el nuevo comentario
    activarLikes();
  }
});