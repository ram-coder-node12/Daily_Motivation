

import { useState, useEffect } from 'react';
import QuoteCard from './components/QuoteCard';
import LikedQuotesList from './components/LikedQuotesList';
import { Sparkles } from 'lucide-react';

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [likedQuotes, setLikedQuotes] = useState(() => {
    const saved = localStorage.getItem('likedQuotes');
    return saved ? JSON.parse(saved) : [];
  });

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/quotes/random');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      // Map dummyjson format to existing app format
      setQuote({
        _id: data.id,
        content: data.quote,
        author: data.author
      });
    } catch (error) {
      console.error('Error fetching quote:', error);
      const fallbacks = [
        { _id: 'f1', content: 'Simple is better than complex.', author: 'The Zen of Python' },
        { _id: 'f2', content: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
        { _id: 'f3', content: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt' }
      ];
      setQuote(fallbacks[Math.floor(Math.random() * fallbacks.length)]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  useEffect(() => {
    localStorage.setItem('likedQuotes', JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  const toggleLike = (targetQuote) => {
    if (!targetQuote) return;
    setLikedQuotes((prev) => {
      const isAlreadyLiked = prev.some((q) => q._id === targetQuote._id);
      if (isAlreadyLiked) {
        return prev.filter((q) => q._id !== targetQuote._id);
      } else {
        return [...prev, targetQuote];
      }
    });
  };

  const isLiked = quote && likedQuotes.some((q) => q._id === quote._id);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center py-12 px-4 font-sans">
      <header className="mb-12 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="text-blue-600" size={32} />
          <h1 className="text-4xl font-bold tracking-tight">Daily Motivation</h1>
        </div>
        <p className="text-slate-600">Simple quotes to start your day right.</p>
      </header>

      <main className="w-full max-w-2xl">
        <QuoteCard
          quote={quote}
          loading={loading}
          onFetchNew={fetchQuote}
          onToggleLike={toggleLike}
          isLiked={isLiked}
        />

        <div className="mt-16">
          <LikedQuotesList
            likedQuotes={likedQuotes}
            onRemove={toggleLike}
          />
        </div>
      </main>

      <footer className="mt-auto pt-16 text-slate-400 text-sm">
        &copy; {new Date().getFullYear()} Daily Motivation Dashboard
      </footer>
    </div>
  );
}

export default App;
