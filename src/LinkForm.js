import React, { useState } from "react";
import "./Form.css";

function LinkForm() {
  const [longURL, setLongURL] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [shortURL, setShortURL] = useState("");

  const handleShorten = () => {
    if (!longURL || !shortCode) {
      alert("Please fill all fields.");
      return;
    }
    setShortURL(`https://cpt405.co/${shortCode}`);
  };

  return (
    <div className="card">
      <h2>Link Shrinker</h2>

      <label>Long URL:</label>
      <input
        type="text"
        value={longURL}
        onChange={(e) => setLongURL(e.target.value)}
        placeholder="Enter a long URL"
      />

      <label>Enter short code:</label>
      <input
        type="text"
        value={shortCode}
        onChange={(e) => setShortCode(e.target.value)}
        placeholder="Example: react101"
      />

      <button onClick={handleShorten}>Shorten</button>

      {shortURL && (
        <p className="result">
          Short URL: <a href={longURL}>{shortURL}</a>
        </p>
      )}
    </div>
  );
}

export default LinkForm;
