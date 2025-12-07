import React, { useEffect, useState } from "react";

export default function Quotes() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  // Change backend URL if you hosted your API
  const API = "https://api.quotable.io/random";

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch(API)
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return;
        setQuote({ text: data.content, author: data.author });
      })
      .catch(() => {
        if (!mounted) return;
        setQuote({
          text: "Stay strong. You are not alone in this.",
          author: "Community",
        });
      })
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  return (
    <section id="quotes" className="quotes-section">
      <div className="container">
        <div className="card quote-card">
          <h3>Today’s Motivation</h3>
          {loading ? (
            <p className="muted">Loading...</p>
          ) : (
            <>
              <blockquote className="quote">“{quote.text}”</blockquote>
              <p className="quote-author">— {quote.author}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
