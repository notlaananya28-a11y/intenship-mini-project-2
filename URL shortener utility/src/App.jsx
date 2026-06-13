import { useState } from "react";
import "./App.css";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const shortenUrl = async () => {
    if (!longUrl) return;

    try {
      const res = await fetch("http://localhost:5000/shorten", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ longUrl }),
      });

      const data = await res.json();
      setShortUrl(data.shortUrl);
    } catch (err) {
      console.log(err);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shortUrl);
    alert("Short URL Copied!");
  };

  return (
    <div className="container">
      <div className="overlay">
        <div className="card">
          <h1>🔗 URL Shortener</h1>
          <p>Transform long URLs into clean shareable links</p>

          <input
            type="text"
            placeholder="Paste your long URL here..."
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
          />

          <button onClick={shortenUrl}>
            Generate Short URL
          </button>

          {shortUrl && (
            <div className="result">
              <h3>Your Short Link</h3>

              <a
                href={shortUrl}
                target="_blank"
                rel="noreferrer"
              >
                {shortUrl}
              </a>

              <button
                className="copy-btn"
                onClick={copyLink}
              >
                Copy Link
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;