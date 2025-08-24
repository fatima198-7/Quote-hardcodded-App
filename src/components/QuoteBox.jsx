import React from "react";

const QuoteBox = ({ quote, author, onNewQuote, onCopyQuote, currentIndex, total }) => {
  return (
    <div className="quote-box">
      <p className="quote-text">“{quote}”</p>
      <h4 className="quote-author">- {author || "Unknown"}</h4>

      <div className="buttons">
        <button onClick={onNewQuote} className="btn">New Quote</button>
        <button onClick={onCopyQuote} className="btn">Copy Quote</button>
      </div>

      <p className="quote-count">Quote {currentIndex + 1} of {total}</p>
    </div>
  );
};

export default QuoteBox;