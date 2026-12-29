// Filters the list by field and by words. Without this script the page shows every program.
const finder = document.getElementById('finder');
const programs = [...document.querySelectorAll('#programs li')];

function showMatches() {
  const field = finder.elements.field.value;
  const words = finder.elements.words.value.toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const program of programs) {
    const text = program.textContent.toLowerCase();
    const matches = (field === 'all' || program.dataset.field === field) && words.every((word) => text.includes(word));
    program.hidden = !matches;
    if (matches) count += 1;
  }
  document.getElementById('none').hidden = count > 0;
  document.getElementById('found').textContent = `${count} ${count === 1 ? 'program' : 'programs'} shown`;
}

// Links from the home page name a field, such as programs.html#computing
function readAddress() {
  const choice = [...finder.elements.field].find((input) => input.value === location.hash.slice(1));
  if (choice) choice.checked = true;
  showMatches();
}

finder.hidden = false;
finder.addEventListener('input', showMatches);
finder.addEventListener('submit', (event) => event.preventDefault());
window.addEventListener('hashchange', readAddress);
readAddress();
