# Frontend Mentor - solution

This is a solution to the [Conference ticket generator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/conference-ticket-generator-oq5gFIU12w). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- Complete the form with their details
- Receive form validation messages if:
  - Any field is missed
  - The email address is not formatted correctly
  - The avatar upload is too big or the wrong image format
- Complete the form only using their keyboard
- Have inputs, form field hints, and error messages announced on their screen reader
- See the generated conference ticket when they successfully submit the form
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: [Add solution URL here](https://github.com/Zuzana83/conference-ticket-generator)
- Live Site URL: [Add live site URL here](https://zuzana83.github.io/conference-ticket-generator/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

This project was less about layout and more about interaction and accessibility: a custom upload widget that replaces a native control, validation that has to work for mouse, keyboard, and screen-reader users alike, and a screen swap after submission.

The avatar dropzone was the biggest challenge. I replaced the native file input with a custom upload button and a drag-and-drop zone, which meant rebuilding everything the browser normally does for free:

- Keeping the real input accessible by hiding it visually with `.sr-only` instead of `display: none` — anything inside a `display: none` element is removed from the accessibility tree entirely, so assistive tech would never see it.
- Learning that the drag-and-drop events (`dragenter`, `dragover`, `dragleave`, `drop`) all need `preventDefault()` before the browser lets a `drop` event actually happen — by default, dropping a file just opens it in the tab.
- Handing dropped files to the hidden input via `e.dataTransfer.files`, so dropped and browsed files follow the exact same code path:

```js
formRowImageEl.addEventListener("drop", function(e) { 
    avatarInputEl.files = e.dataTransfer.files;
    handleAvatarFile();
});
```

- Managing three visual states for one input (empty, preview-loaded, error) with "Change image" / "Remove image" buttons that proxy back to the same hidden input.
- Discovering that `FileReader` is asynchronous: `readAsDataURL()` returns immediately and the result only exists later inside the `onload` callback. That created a "hand-off problem" — the data URL was produced on upload but needed on submit — which I solved by capturing it into a top-level variable that outlives the function that created it.

```js
const reader = new FileReader();
reader.onload = () => {
  avatarImage.src = reader.result;
  avatarDataUrl = reader.result; 
};
reader.readAsDataURL(file);
```

Validation was another tough part. Each field has its own failure modes (empty vs. invalid email, missing vs. oversized vs. wrong-format avatar), and every message has to appear at the right time without flickering. The trickiest accessibility piece was the aggregated announcement: instead of relying on individual messages popping in, a single `role="alert"` region summarizes all errors ("2 errors. Email: …; GitHub username: …"), which screen readers announce reliably.

I also learned why live regions have to live outside content that gets hidden: my form section is toggled with `display: none` after submission, which would silence any announcements inside it — so the alert/status regions sit at the top level of `main` where they stay rendered for the whole flow.

### Continued development

I deliberately scoped this project without the decorative background ornaments (abstract line patterns, squiggles, and circle graphics). Reproducing design-file artwork in the browser turned out to be its own discipline, and wrestling with it taught me what I actually need to learn next. Together with accessibility these are the areas where I need to improve most.


### Useful resources

- [MDN Web Docs](https://developer.mozilla.org/) — my first stop throughout: FileReader, DataTransfer and drag-and-drop events, `aria-live` / `role="alert"` / `role="status"`, `tabindex`, `:focus-visible`, and `aspect-ratio`.
- After reading MDN, I generally search for real-world implementations of the same concept to see the theory applied in an actual project, which usually helps it click faster than the reference documentation alone.

### AI Collaboration

I used AI as a mentor(Claude), the same way as my previous projects — working through concepts in plain English before writing code, drafting my own implementations, testing against real data, and iterating on what I observed.

## Acknowledgments

Thanks to this AI mentor/guide approach I am able to solve more complex projects, learn new concepts, explore more advanced javascript which I would not be able to do just on my own, without verifying I understand theory and implement it correctly.

