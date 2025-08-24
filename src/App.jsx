import React, { useEffect, useState } from "react";
import QuoteBox from "./components/QuoteBox";
import "./App.scss";

const colors = ["#ff6a6a8f", "#6bcb78a2", "#4d97ffa6", "#ffd83da9", "#9d4edda8"];

const localQuotes = [
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Don’t count the days, make the days count.", author: "Muhammad Ali" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "Keep going. Be all in.", author: "Bryan Hutchinson" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "With the new day comes new strength and new thoughts.", author: "Eleanor Roosevelt" },
  { text: "Do not wait to strike till the iron is hot, but make it hot by striking.", author: "William Butler Yeats" },
  { text: "Courage is grace under pressure.", author: "Ernest Hemingway" },
  { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "Great minds discuss ideas; average minds discuss events; small minds discuss people.", author: "Eleanor Roosevelt" },
  { text: "Change your life today. Don’t gamble on the future, act now, without delay.", author: "Simone de Beauvoir" },
  { text: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky" },
  { text: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "Fall seven times and stand up eight.", author: "Japanese Proverb" },
  { text: "Opportunities don't happen, you create them.", author: "Chris Grosser" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" },
  { text: "The harder I work, the luckier I get.", author: "Samuel Goldwyn" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
  { text: "Don’t be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Doubt kills more dreams than failure ever will.", author: "Suzy Kassem" }
];

function App() {
  const [quotes, setQuotes] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bgColor, setBgColor] = useState(colors[0]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

 
  useEffect(() => {
    setQuotes(localQuotes);
    setCurrentIndex(0);
    setLoading(false);
  }, []);

  // function for new quote
  const handleNewQuote = () => {
    const newIndex = Math.floor(Math.random() * quotes.length);
    setCurrentIndex(newIndex);
    setBgColor(colors[Math.floor(Math.random() * colors.length)]);
  };

  // function to coppy Quote to clipboard
  const handleCopyQuote = () => {
    if (quotes.length > 0) {
      navigator.clipboard.writeText(`"${quotes[currentIndex].text}" - ${quotes[currentIndex].author || "Unknown"}`);
      alert("Quote copped to clipboard ");
    }
  };

  if (loading) return <div className="loader">Loading----</div>;
  if (error) return <div className="error">{error}</div>;


  
  return (
    <div className="App" style={{ backgroundColor: bgColor, transition: "background-color 0.6s ease" }}>
      {quotes.length > 0 && (
        <QuoteBox
          quote={quotes[currentIndex].text}
          author={quotes[currentIndex].author}
          onNewQuote={handleNewQuote}
          onCopyQuote={handleCopyQuote}
          currentIndex={currentIndex}
          total={quotes.length}
        />
      )}
    </div>
  );
}

export default App;