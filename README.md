# PTFUE v1.0

An unofficial, fan-made personality test based on *The Coffin of Andy and Leyley*, with a twist: a not-so-nice narrator (*the "truth teller"*) chimes in as you go.

> *Maybe it's just a test. Maybe it isn't. idk.*

> [!WARNING]
> Content warning: incest, murder, crude language, insults and story spoilers.

## Features

- **49 statements** matching you against seven characters
- **Interactive narrator** commenting on your answers
- **Character descriptions and a built-in dictionary**
- **Built-in English, Polish and French** (French in `PTFUE-1-fr.html`)

## Getting Started

No build step or server required, we're not that rich: just open the HTML file in your browser!

```bash
git clone https://github.com/natiannnatiann1-web/PTFUE-v1.0.git
cd PTFUE-v1.0
```

- **English:** open `PTFUE-1.html`
- **Français:** open `PTFUE-1-fr.html` (picked automatically if your browser is in French, otherwise use the language selector)

The French page needs the `css/` and `js/` folders next to it, so don't move the HTML file on its own.

## Project Structure

```text
.
├── PTFUE-1.html       # Original single-file version
├── PTFUE-1-fr.html    # French-ready page
├── css/
│   └── style.css      # Styles
└── js/
    ├── data.js        # English strings, quiz data, title image
    ├── lang-pl.js     # Polish translation
    ├── lang-fr.js     # French translation
    └── app.js         # Logic
```

`css/` and `js/` are only used by `PTFUE-1-fr.html`. The scripts must load in this order: `data.js`, `lang-pl.js`, `lang-fr.js`, `app.js`.

## Credits

- *The Coffin of Andy and Leyley* was created by **Nemlei** and is published by **Kit9 Studio**. This is an unofficial fan project, not affiliated with or endorsed by either.
- Want to play the game in your browser? [try TCOAAL web loader](https://tcoaal.app) that works with your own copy (from Steam, for example).
