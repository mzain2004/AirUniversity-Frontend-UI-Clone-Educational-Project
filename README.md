# Air University website, a student redesign

A six-page site for Air University in Islamabad, made to practise web design. Plain HTML, CSS and JavaScript, with nothing to build. It is not the university's website: that is [au.edu.pk](https://www.au.edu.pk/).

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Pages

| Page | What is on it |
| --- | --- |
| `index.html` | Faculties, rankings and campus life |
| `pages/about.html` | Vision, mission and values |
| `pages/programs.html` | Eight degrees, with a filter and a search |
| `pages/admissions.html` | The admission year as a calendar, and what to bring |
| `pages/gallery.html` | Pictures by theme, with a viewer |
| `pages/contact.html` | Contact details, a demo form and common questions |

## Where things are

- `assets/css/site.css` has every style. Colours are at the top.
- `assets/js/site.js` runs the menu. `programs.js`, `gallery.js` and `contact.js` each serve one page.
- `assets/img/` has the campus photograph in two sizes. The other gallery pictures come from Unsplash.
- `assets/fonts/` has Schibsted Grotesk, under the SIL Open Font License.

Every page works without JavaScript, except for the filters, the picture viewer and the phone menu.

## License

[MIT](LICENSE)
