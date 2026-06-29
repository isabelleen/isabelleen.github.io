# Learn web development with this project

This portfolio is intentionally small so you can understand **every line**. This
guide walks through the concepts in the order they matter. It assumes you can
program (you know .NET/C#) but are new to the web. Read it top to bottom once,
then keep it open as a reference while you tinker.

---

## 1. The three languages of the web

Every website is made of three layers. Keeping them separate in your head is the
single most useful mental model:

| Language       | Role                          | C# analogy (rough)                       |
| -------------- | ----------------------------- | ---------------------------------------- |
| **HTML**       | Structure & content           | The objects/data — *what exists*         |
| **CSS**        | Presentation & layout         | Styling/themes — *what it looks like*    |
| **JavaScript** | Behavior & interactivity      | The runtime logic — *what it does*       |

The browser downloads HTML, applies CSS to it, and runs JavaScript against it.
Our files map cleanly onto these three:

- HTML lives in the `.astro` files (`components/`, `pages/`, `layouts/`).
- CSS is mostly **Tailwind utility classes** in that HTML, plus a little in
  `styles/global.css`.
- JavaScript lives in `scripts/*.js`.

---

## 2. What Astro is and why we use it

Plain HTML gets repetitive fast — every page would repeat the same `<head>`,
nav, and footer. **Astro** is a tool that lets us:

1. Split the page into reusable **components** (`Nav.astro`, `Hero.astro`, …).
2. Share a **layout** (`Layout.astro`) so the HTML shell is written once.
3. **Build** all of that down to plain, fast HTML/CSS/JS files — there is no
   Astro running on the server at visit time. This is why hosting is free: we're
   just serving static files.

Think of Astro like a Razor/Blazor-style component model, but the output is
static files instead of a running server.

### Anatomy of an `.astro` file

```astro
---
// "Code fence". This is TypeScript and runs at BUILD time (never in the
// browser). Imports, data, props go here.
import Nav from "../components/Nav.astro";
const year = new Date().getFullYear();
---

<!-- Below the fence: the HTML template. `{year}` injects a value. -->
<footer>© {year}</footer>
```

Open `src/pages/index.astro` and you'll see it just imports the sections and
arranges them. That's the whole page.

### How a request flows

`Layout.astro` (the shell) wraps `index.astro` (the page), which renders
`Nav` + `Hero` + `About` + `Contact`. Components can use other components — e.g.
`Nav.astro` renders `ThemeToggle.astro`.

---

## 3. CSS with Tailwind (utility classes)

Instead of writing CSS in a separate file and inventing class names, Tailwind
gives you tiny single-purpose classes you compose directly in the HTML:

```html
<div class="flex items-center gap-3 px-4 py-2 text-lg font-medium">
```

- `flex` → `display: flex` (lay children out in a row)
- `items-center` → vertically center them
- `gap-3` → space between them (3 × 0.25rem = 0.75rem)
- `px-4 py-2` → horizontal/vertical padding
- `text-lg font-medium` → font size & weight

It feels verbose at first, but you stop inventing names, you never fight a giant
global stylesheet, and unused styles are stripped at build time.

**Responsive design** uses breakpoint prefixes. Classes are mobile-first: a
bare class applies everywhere; a prefixed one applies *from that width up*.

```html
<div class="hidden md:flex">  <!-- hidden on phones, flex on md (768px+) -->
<h1 class="text-4xl sm:text-5xl"> <!-- bigger heading on small screens and up -->
```

So we design for the phone first, then layer on changes for wider screens. Try
resizing the browser and watch the nav switch between the hamburger and the
inline links at 768px.

**Dark mode** uses the `dark:` prefix: `dark:bg-slate-950` means "use this
background when dark mode is on". See section 5 for how the toggle works.

---

## 4. JavaScript: making it interactive

HTML + CSS are static. **JavaScript** runs in the browser and reacts to the
user. The fundamental pattern is the **event listener**:

```js
button.addEventListener("click", () => {
  // this runs every time the button is clicked
});
```

You: (1) find an element, (2) listen for an event on it, (3) change the page in
response. "Changing the page" means editing the **DOM** (Document Object Model) —
the browser's live, in-memory tree of your HTML. Adding a CSS class, changing
text, hiding an element — all DOM edits.

Common ways we find elements:

```js
document.getElementById("theme-toggle");      // by id
button.querySelector("[data-copy-label]");     // first match of a CSS selector
document.querySelectorAll("[data-reveal]");    // ALL matches (a list)
```

`data-*` attributes (like `data-email="..."`) are how we attach custom data to
an element for JS to read later (`element.dataset.email`).

Each script file is loaded via a `<script>` tag inside the component it belongs
to (Astro bundles them into real browser JS). Read them in this order — they go
from simplest to most advanced:

### `theme.js` — events + saving state

The simplest example. On click, it toggles the `dark` class on `<html>` and
saves the choice to **`localStorage`** (a small key/value store that persists
between visits). Concepts: `addEventListener`, `classList.toggle`, `localStorage`.

> Why is some theme code *inlined in `Layout.astro`'s `<head>`* instead? To
> avoid a "flash" of the wrong theme. That tiny script applies your saved theme
> *before the page draws*. `theme.js` only handles later button clicks. This
> split is a real, common technique worth understanding.

### `clipboard.js` — async/await + browser APIs

Copies the email using the **Clipboard API**. `navigator.clipboard.writeText()`
returns a **Promise** (an operation that finishes later), and we `await` it —
the same `async/await` you know from C#. Then it shows "Copied!" briefly using
`setTimeout`. Concepts: Promises, `async/await`, `try/catch`, `setTimeout`.

### `nav.js` — accessible state + keyboard

Opens/closes the mobile menu. Notice it keeps `aria-expanded` in sync (so screen
readers announce the state) and closes on the **Escape** key and on link clicks.
Concepts: `classList.toggle(name, force)`, `setAttribute`, multiple listeners,
accessibility (`aria-*`).

### `reveal.js` — IntersectionObserver

Fades sections in as they scroll into view. Instead of listening to every scroll
event (slow), it uses **`IntersectionObserver`**, the browser's efficient
"tell me when this element is visible" tool. The animation itself is pure CSS
(see `global.css`); JS only adds one class. Concepts: `IntersectionObserver`,
separating animation (CSS) from triggering (JS), `prefers-reduced-motion`.

---

## 5. How dark mode actually works (end to end)

Follow the thread across files — this is a great example of the three layers
cooperating:

1. **CSS** (`global.css`): `@custom-variant dark (&:where(.dark, .dark *))`
   tells Tailwind that `dark:` styles apply when an ancestor has class `dark`.
2. **HTML head** (`Layout.astro`): an inline script reads `localStorage`/OS
   preference and adds `dark` to `<html>` before paint.
3. **JS** (`theme.js`): clicking the button toggles that class and saves it.

One class on `<html>` flips the entire color scheme, because every color utility
in the markup has a `dark:` counterpart.

---

## 6. Accessibility & why it's in here

"Accessibility" (a11y) = usable by everyone, including keyboard-only and
screen-reader users. It's also just good engineering. What we did:

- **Semantic HTML**: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` —
  these convey meaning, not just `<div>`s.
- **`aria-*`** attributes on the menu/toggle so assistive tech knows the state.
- **Visible focus rings** (`focus-visible:ring-*`) so keyboard users can see
  where they are. Try pressing **Tab** repeatedly on the page.
- **`prefers-reduced-motion`** — animations turn off for users who ask the OS to
  reduce motion.

---

## 7. Try it yourself (small exercises)

Best way to learn is to break things on purpose. Run `npm run dev` and try:

1. **Change content.** Edit your name in `Hero.astro` and `Nav.astro`; watch the
   browser hot-reload.
2. **Restyle.** In `Hero.astro`, change `bg-sky-600` on the button to
   `bg-emerald-600`. Explore Tailwind colors at <https://tailwindcss.com/docs/colors>.
3. **Add a nav link.** Add `{ href: "#about", label: "About" }`-style entries in
   `Nav.astro`'s `links` array and a matching `<section id="...">`.
4. **Change the copy feedback.** In `clipboard.js`, make the label say
   "Copied ✓" and stay for 3 seconds instead of 1.5.
5. **Tweak the animation.** In `global.css`, change the `[data-reveal]` transform
   from `translateY(1.5rem)` to `translateX(-2rem)` to slide in from the left.
6. **Inspect it.** Open the browser DevTools (F12) → Elements tab. Toggle dark
   mode and watch the `class="dark"` appear on `<html>`.

---

## 8. The road ahead

When you're comfortable, here are natural next steps — none require rework:

- **More pages.** Add `src/pages/projects.astro` → it's automatically at
  `/projects`. Link to it from the nav.
- **Components from a framework (Astro "Islands").** Astro can embed interactive
  React/Preact/Svelte components on a page when you outgrow vanilla JS. You'd run
  `npx astro add preact`, write a `.jsx` component, and add it with a
  `client:visible` directive so it hydrates in the browser. Good for genuinely
  app-like widgets.
- **Python / FastAPI backend (the dynamic step).** The moment you want server
  logic — say, a contact form that emails you — add a sibling `backend/` folder:

  ```
  devportfolio/
  ├─ frontend/     # this Astro site (unchanged)
  └─ backend/      # new: a FastAPI app
     └─ main.py
  ```

  A minimal FastAPI endpoint:

  ```python
  # backend/main.py  — run with:  uvicorn main:app --reload
  from fastapi import FastAPI
  from pydantic import BaseModel

  app = FastAPI()

  class Message(BaseModel):
      name: str
      email: str
      body: str

  @app.post("/api/contact")
  def contact(msg: Message):
      # ...send an email, store it, etc...
      return {"ok": True}
  ```

  The frontend would call it with the browser's `fetch()`:

  ```js
  await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, body }),
  });
  ```

  FastAPI is a great first Python web framework: type hints (familiar from C#),
  automatic validation via Pydantic, and free interactive API docs at `/docs`.
  Deploy it cheaply later (Cloudflare/Workers, Fly.io, or a free tier) — the
  static frontend stays free and unchanged.

Happy building. Edit boldly; you can always undo.
