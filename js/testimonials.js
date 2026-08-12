const testimonialCarousel = document.querySelector("[data-testimonial-carousel]");

if (testimonialCarousel) {
  const testimonials = [
    {
      company: "VerdFrut",
      quote: "A economia de energia fez com que tivéssemos mais recursos para investir em negócios internos da empresa, como a expansão de novas unidades.",
      name: "Jefferson",
      role: "CEO, VerdFrut",
    },
    {
      company: "Pizza Hut Pernambuco",
      quote: "Em mais de 2 anos juntos com a Setta Energia, já conseguimos economizar em torno de 250 mil reais, sem nenhum investimento!",
      name: "Victor",
      role: "CEO, Pizza Hut Pernambuco",
    },
    {
      company: "Varanda do Parque",
      quote: "Com a economia em nossa conta de energia conseguimos investir ainda mais em nosso condomínio!",
      name: "Paulo",
      role: "Síndico, Varanda do Parque",
    },
  ];

  const brands = [...testimonialCarousel.querySelectorAll("[data-testimonial]")];
  const copy = testimonialCarousel.querySelector("[data-testimonial-copy]");
  const current = testimonialCarousel.querySelector("[data-testimonial-current]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeIndex = 0;
  let autoplayId;

  const positionBrands = () => {
    const previousIndex = (activeIndex - 1 + brands.length) % brands.length;
    const nextIndex = (activeIndex + 1) % brands.length;

    brands.forEach((brand, index) => {
      brand.classList.toggle("is-active", index === activeIndex);
      brand.classList.toggle("is-prev", index === previousIndex);
      brand.classList.toggle("is-next", index === nextIndex);
      brand.setAttribute("aria-current", index === activeIndex ? "true" : "false");
    });
  };

  const render = () => {
    const testimonial = testimonials[activeIndex];
    copy.innerHTML = `
      <p class="testimonial-company">${testimonial.company}</p>
      <blockquote>“${testimonial.quote}”</blockquote>
      <p class="testimonial-author"><strong>${testimonial.name}</strong><span>${testimonial.role}</span></p>
    `;
    current.textContent = String(activeIndex + 1).padStart(2, "0");
    positionBrands();
  };

  const select = (index) => {
    activeIndex = (index + testimonials.length) % testimonials.length;
    render();
  };

  const stopAutoplay = () => {
    window.clearInterval(autoplayId);
  };

  const startAutoplay = () => {
    if (reducedMotion) return;
    stopAutoplay();
    autoplayId = window.setInterval(() => select(activeIndex + 1), 5000);
  };

  brands.forEach((brand) => brand.addEventListener("click", () => { select(Number(brand.dataset.testimonial)); startAutoplay(); }));
  testimonialCarousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") select(activeIndex - 1);
    if (event.key === "ArrowRight") select(activeIndex + 1);
  });
  testimonialCarousel.addEventListener("mouseenter", stopAutoplay);
  testimonialCarousel.addEventListener("mouseleave", startAutoplay);
  testimonialCarousel.addEventListener("focusin", stopAutoplay);
  testimonialCarousel.addEventListener("focusout", startAutoplay);

  render();
  startAutoplay();
}
