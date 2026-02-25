import { Heart, RefreshCw, Loader2 } from 'lucide-react';

const QuoteCard = ({ quote, loading, onFetchNew, onToggleLike, isLiked }) => {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <div className="min-h-[160px] flex flex-col justify-center mb-8">
                {loading ? (
                    <div className="flex flex-col items-center justify-center">
                        <Loader2 className="animate-spin text-blue-600 mb-2" size={32} />
                        <p className="text-slate-500 font-medium">Loading quote...</p>
                    </div>
                ) : (
                    <div>
                        <p className="text-2xl font-semibold leading-relaxed text-slate-800 mb-4">
                            "{quote?.content}"
                        </p>
                        <p className="text-slate-500 font-medium">— {quote?.author || 'Unknown'}</p>
                    </div>
                )}
            </div>

            <div className="flex gap-4">
                <button
                    onClick={onFetchNew}
                    disabled={loading}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                    New Quote
                </button>

                <button
                    onClick={() => onToggleLike(quote)}
                    disabled={loading || !quote}
                    className={`px-6 py-3 rounded-xl border flex items-center justify-center gap-2 font-semibold transition-all ${isLiked
                            ? 'bg-red-50 border-red-200 text-red-600'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                >
                    <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
                    {isLiked ? 'Liked' : 'Like'}
                </button>
            </div>
        </div>
    );
};

export default QuoteCard;
