const secciones = document.querySelectorAll(".seccion");

secciones.forEach((seccion) => {
  seccion.classList.add("reveal");
});

const observer = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observer.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

secciones.forEach((seccion) => observer.observe(seccion));
