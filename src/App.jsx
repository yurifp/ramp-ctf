// Bonus (Step 2 script) – paste this comment in CodeSandbox if needed:
//
// (function () {{
//   const nodes = document.querySelectorAll(
//     'section[data-id^="92"] article[data-class$="45"] div[data-tag*="78"] b.ref[value]'
//   );
//   const url = Array.from(nodes, el => el.getAttribute('value')).join('');
//   console.log('URL found:', url);
//   try {{ if (url) window.open(url, '_blank'); }} catch (_) {{}}
//   return url;
// }})();

import React from "react";

export default function App() {{
  // URL captured in Step 2:
  const FLAG_URL = "https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/73696e";

  const [loading, setLoading] = React.useState(true);
  const [flag, setFlag] = React.useState("");     // full word
  const [shown, setShown] = React.useState([]);   // characters rendered
  const startedRef = React.useRef(false);         // ensure animation runs only once

  // Step 4: load the flag using browser APIs only
  React.useEffect(() => {{
    let cancelled = false;
    (async () => {{
      try {{
        const res = await fetch(FLAG_URL, {{ cache: "no-store" }});
        const text = await res.text();
        if (cancelled) return;
        setFlag(text.trim());
      }} catch (e) {{
        console.error("Failed to load flag:", e);
      }} finally {{
        if (!cancelled) setLoading(false);
      }}
    }})();
    return () => {{ cancelled = true; }};
  }}, [FLAG_URL]);

  // Step 5: typewriter – 0.5s per character, start after load, run once
  React.useEffect(() => {{
    if (loading || !flag || startedRef.current) return;
    startedRef.current = true;      // prevents re-runs on re-render
    setShown([]);                   // start showing nothing

    const chars = Array.from(flag); // handles unicode correctly
    let i = 0;
    const id = setInterval(() => {{
      i += 1;
      setShown(chars.slice(0, i));
      if (i >= chars.length) clearInterval(id);
    }}, 500);

    return () => clearInterval(id);
  }}, [loading, flag]);

  if (loading) return <div>Loading...</div>;

  return (
    <main>
      <ul>
        {{shown.map((ch, idx) => (
          <li key={{idx}}>{{ch}}</li>
        ))}}
      </ul>
    </main>
  );
}}
