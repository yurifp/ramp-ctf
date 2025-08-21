# Ramp CTF – React Typewriter

- Loads the flag from: `https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/73696e` using `fetch` (no external libraries).
- Shows `Loading...` while fetching.
- After load, simulates a typewriter animation: **500 ms** per character.
- Renders each character as a list item (`<li>`).
- Animation starts **after** the flag is loaded and runs **only once**.
- Uses **React APIs only**.

## Bonus (Step 2) – DOM extractor script

```js
(function () {
  const nodes = document.querySelectorAll(
    'section[data-id^="92"] article[data-class$="45"] div[data-tag*="78"] b.ref[value]'
  );
  const url = Array.from(nodes, el => el.getAttribute('value')).join('');
  console.log('URL found:', url);
  try { if (url) window.open(url, '_blank'); } catch (_) {}
  return url;
})();
```

## Run locally

```bash
npm i
npm run dev
```

Then open the printed local URL in your browser.
