import React, { useState } from "react";

export default function EmojiReveal() {
  const emojiMeanings = {
    "😄": "This emoji represents happiness",
    "😢": "This emoji represents sadness",
    "😡": "This emoji represents anger",
    "😴": "This emoji represents tiredness",
    "😍": "This emoji represents love",
    "😲": "This emoji represents surprise",
    "😎": "This emoji represents confidence",
    "🤢": "This emoji represents disgust",
    "😱": "This emoji represents fear",
    "🥳": "This emoji represents celebration"
  };

  const emojiList = Object.keys(emojiMeanings);
  const [selectedText, setSelectedText] = useState("Click an emoji to see what it means");

  const handleEmojiClick = (emoji) => {
    setSelectedText(emojiMeanings[emoji]);
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", textAlign: "center", fontFamily: "sans-serif" }}>
      <h2>Choose an Emoji</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: "10px",
        margin: "20px 0"
      }}>
        {emojiList.map((emoji) => (
          <span
            key={emoji}
            onClick={() => handleEmojiClick(emoji)}
            style={{ fontSize: "32px", cursor: "pointer" }}
          >
            {emoji}
          </span>
        ))}
      </div>

      <div style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        fontSize: "16px",
        background: "#f9f9f9"
      }}>
        {selectedText}
      </div>
    </div>
  );
}