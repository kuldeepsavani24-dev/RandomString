
import React, { useState, useCallback, useEffect } from "react";

function RandomStringGenerator() {
  const [length, setLength] = useState(10);
  const [randomString, setRandomString] = useState("");

  const generateRandomString = useCallback(() => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < length; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }

    setRandomString(result);
  }, [length]);

  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  return (
     <div className="generator-container">
    <h1>Random String Generator</h1>

    <div className="input-group">
      <label>Enter String Length</label>
      <input
        type="number"
        value={length}
        min="1"
        max="50"
        onChange={(e) => setLength(Number(e.target.value))}
      />
    </div>

    <button onClick={generateRandomString}>
      Generate Random String
    </button>

    <div className="output-section">
      <h3>Generated String</h3>
      <textarea
        value={randomString}
        readOnly
      />
    </div>

    <p className="info-text">
      Click the button to generate a new random string.
    </p>
  </div>
  );
}

export default RandomStringGenerator;




