const kinds = document.getElementById('kinds');
const viewer = document.getElementById('viewer');
const items = [...document.querySelectorAll('#gallery li')];
let current = 0;

const shown = () => items.filter((item) => !item.hidden);

function show(index) {
  const visible = shown();
  current = (index + visible.length) % visible.length;
  const small = visible[current].querySelector('img');
  const large = viewer.querySelector('img');
  large.src = small.src.replace('?w=700', '?w=1600').replace('campus-960', 'campus-1920');
  large.alt = small.alt;
  viewer.querySelector('figcaption').textContent = visible[current].textContent;
}

kinds.hidden = false;
kinds.addEventListener('change', () => {
  const kind = kinds.elements.kind.value;
  for (const item of items) item.hidden = kind !== 'all' && item.dataset.kind !== kind;
});

document.getElementById('gallery').addEventListener('click', (event) => {
  const item = event.target.closest('li');
  if (!item) return;
  show(shown().indexOf(item));
  viewer.showModal();
});

viewer.addEventListener('click', (event) => {
  const { step } = event.target.dataset;
  if (step) show(current + Number(step));
  // A click on the dialog itself is a click on the backdrop
  if (event.target === viewer || 'close' in event.target.dataset) viewer.close();
});
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});

// A stock picture that can't be loaded leaves its caption on a plain tile
for (const { firstElementChild: button } of items) {
  const image = button.querySelector('img');
  const mark = () => button.classList.add('no-picture');
  if (image.complete && !image.naturalWidth && image.loading !== 'lazy') mark();
  image.addEventListener('error', mark);
}
