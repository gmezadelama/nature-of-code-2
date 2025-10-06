# Nature of Code - p5.js Experiments

This project is a personal lab to organize my experiments while studying _The Nature of Code (2nd Edition)_ by Daniel Shiffman.

I use **Vite**, **p5.js**, and a custom **module setup** so I can code experiments cleanly and test them easily.

---

## 🧰 How it works

- Each experiment is a **p5 sketch** exported as a module.
- **Vite** runs a local server for hot-reloading and easy testing.
- A **dropdown menu** lets me switch between different experiments dynamically.
- **VSCode** is used as editor with **p5.js intellisense enabled**.

---

## 🚀 Running locally

```bash
npm install
npm run dev
```

Open the link shown (usually [http://localhost:5173](http://localhost:5173)).

---

## 📦 Project Structure

```
nature-of-code-2/
├── index.html
├── vite.config.js
├── package.json
├── README.md
├── src/
│   ├── main.js
│   ├── constants.js
│   ├── style.css
│   └── chapters/
│       ├── chapter0/
│       │   ├── example_0_1_....js
│       │   ├── example_0_2_....js
│       ├── chapter1/
│       │   ├── example_1_1_....js
│       │   ├── example_1_2_....js
├── public/
│   └── (assets)
└── node_modules/
```

---

## p5.js Autocomplete Setup (VSCode)

To enable smart p5.js autocomplete:

1. Install p5 types:

```bash
npm install --save-dev @types/p5
```

2. At the top of each `sketch.js`, add:

```javascript
// @ts-check
/// <reference path="../../../../node_modules/@types/p5/global.d.ts" />

/**
 * @param {p5} p
 */
export default function (p) {
  p.setup = function () {
    p.createCanvas(400, 400);
  };
}
```

---

## Special notes about classes

If you want to create **your own classes** (like `Mover`, `Vehicle`, etc.), you can:

- **Option 1:** Create the class **inside the sketch** (simple, quick).
- **Option 2:** Create the class **in a separate file** and import it (recommended for bigger projects).

---

### Example - Declaring a Class inside the Sketch

```javascript
export default function (p) {
  class Mover {
    constructor(x, y) {
      this.x = x;
      this.y = y;
    }

    display() {
      p.ellipse(this.x, this.y, 50, 50);
    }
  }

  let mover;

  p.setup = function () {
    p.createCanvas(400, 400);
    mover = new Mover(p.width / 2, p.height / 2);
  };

  p.draw = function () {
    p.background(220);
    mover.display();
  };
}
```

Works fine for small experiments

---

### Example - Declaring a Class outside the Sketch

**1. Create `Mover.js`:**

```javascript
// @ts-check

export class Mover {
  /**
   * @param {p5} p
   */
  constructor(p) {
    this.p = p;
    this.x = p.width / 2;
    this.y = p.height / 2;
  }

  display() {
    this.p.ellipse(this.x, this.y, 50, 50);
  }
}
```

**2. In your `sketch.js`:**

```javascript
// @ts-check
/// <reference path="../../../../node_modules/@types/p5/global.d.ts" />
import { Mover } from "./Mover.js";

/**
 * @param {p5} p
 */
export default function (p) {
  let mover;

  p.setup = function () {
    p.createCanvas(400, 400);
    mover = new Mover(p);
  };

  p.draw = function () {
    p.background(220);
    mover.display();
  };
}
```

## Book and Examples

- The [book's website](http://natureofcode.com) includes the full text of the book, additional reading and references, and all code examples.
- The [GitHub repositories](https://github.com/nature-of-code) contain the raw source code for the book's website, the book's build process, and all code examples.
- In addition to the website and GitHub repositories, you can also access the code by viewing the list of sketches in the [p5.js web editor](https://editor.p5js.org/natureofcode/sketches).
