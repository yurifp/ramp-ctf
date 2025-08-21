import React from "react";

export default function App() {
  const FLAG_URL =
    "https://wgg522pwivhvi5gqsn675gth3q0otdja.lambda-url.us-east-1.on.aws/73696e";

  const [loading, setLoading] = React.useState(true);
  const [flag, setFlag] = React.useState("");
  const [shown, setShown] = React.useState([]);
  const startedRef = React.useRef(false);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(FLAG_URL, { cache: "no-store" });
        const text = await res.text();
        if (cancelled) return;
        setFlag(text.trim());
      } catch (e) {
        console.error("Failed to load flag:", e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [FLAG_URL]);

  React.useEffect(() => {
    if (loading || !flag || startedRef.current) return;
    startedRef.current = true;
    setShown([]);

    const chars = Array.from(flag);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(chars.slice(0, i));
      if (i >= chars.length) clearInterval(id);
    }, 500);

    return () => clearInterval(id);
  }, [loading, flag]);

  if (loading) return <div>Loading...</div>;

  return (
    <main>
      <ul>
        {shown.map((ch, idx) => (
          <li key={idx}>{ch}</li>
        ))}
      </ul>
    </main>
  );
}