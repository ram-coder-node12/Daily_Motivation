import { Trash2 } from 'lucide-react';

const LikedQuotesList = ({ likedQuotes, onRemove }) => {
    if (likedQuotes.length === 0) return null;

    return (
        <div>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                Liked Quotes
                <span className="bg-slate-200 text-slate-700 text-xs px-2 py-1 rounded-full">
                    {likedQuotes.length}
                </span>
            </h2>

            <div className="space-y-4">
                {likedQuotes.map((quote) => (
                    <div
                        key={quote._id}
                        className="bg-white border border-slate-200 p-4 rounded-xl flex justify-between items-start gap-4"
                    >
                        <div>
                            <p className="text-slate-800 font-medium mb-1">"{quote.content}"</p>
                            <p className="text-slate-500 text-sm">— {quote.author}</p>
                        </div>
                        <button
                            onClick={() => onRemove(quote)}
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                            aria-label="Remove"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LikedQuotesList;
