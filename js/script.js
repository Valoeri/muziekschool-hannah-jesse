
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Het contactformulier is een oefenformulier en hoeft niet echt te werken.');
    });
  }
});
