import { useState } from 'react';
import Quotes from 'inspirational-quotes';
export default function App() {
  const [quote, setQuote] = useState(Quotes.getQuote());
  function vernieuwQuote() { setQuote(Quotes.getQuote()); }
  return (
    <main className="motivatie-page">
      <h1>Muziekschool H&amp;J - Motivatie</h1>
      <p className="intro">Deze React-pagina sluit qua kleur en stijl aan op de andere pagina's van de website.</p>
      <article className="quote-card">
        <p className="quote">“{quote.text}”</p>
        <p className="author">— {quote.author || 'Onbekend'}</p>
        <button onClick={vernieuwQuote}>Nieuwe boodschap</button>
      </article>
    </main>
  );
}
