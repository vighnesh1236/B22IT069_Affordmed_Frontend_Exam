// App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, useParams } from "react-router-dom";

function UrlShortener() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleShorten = () => {
    if (!url) return;
    const code = Math.random().toString(36).substring(2, 8);
    const short = `${window.location.origin}/r/${code}`;
    localStorage.setItem(code, url);
    setShortUrl(short);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">URL Shortener</h1>
      <div className="bg-white p-6 rounded-2xl shadow-md w-96">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter your URL"
          className="w-full p-2 border rounded-lg mb-4"
        />
        <button
          onClick={handleShorten}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Shorten
        </button>
        {shortUrl && (
          <div className="mt-4">
            <p className="text-gray-700">Your short URL:</p>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              {shortUrl}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function Redirect() {
  const { code } = useParams();
  React.useEffect(() => {
    const originalUrl = localStorage.getItem(code);
    if (originalUrl) {
      window.location.href = originalUrl;
    } else {
      alert("URL not found!");
    }
  }, [code]);
  return <p>Redirecting...</p>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UrlShortener />} />
        <Route path="/r/:code" element={<Redirect />} />
      </Routes>
    </Router>
  );
}
