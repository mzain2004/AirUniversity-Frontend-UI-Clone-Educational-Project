// The browser checks the fields and points at the first problem
document.getElementById('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = event.target.elements.name.value.trim();
  event.target.reset();
  document.getElementById('form-result').textContent =
    `Thank you, ${name}. Your message has everything it needs. This is a demonstration, so it was not sent.`;
});
