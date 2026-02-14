import { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function DocumentSearch({ content, onSearchResults }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [currentResultIndex, setCurrentResultIndex] = useState(-1);

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setResults([]);
      setCurrentResultIndex(-1);
      onSearchResults([]);
      return;
    }

    if (!content) return;

    const searchTerm = query.toLowerCase();
    const foundResults = [];
    let index = 0;

    while ((index = content.toLowerCase().indexOf(searchTerm, index)) !== -1) {
      foundResults.push({
        start: index,
        end: index + searchTerm.length,
        text: content.substring(Math.max(0, index - 50), Math.min(content.length, index + searchTerm.length + 50)),
      });
      index += 1;
    }

    setResults(foundResults);
    setCurrentResultIndex(foundResults.length > 0 ? 0 : -1);
    onSearchResults(foundResults);
  };

  const handleNext = () => {
    if (results.length === 0) return;
    setCurrentResultIndex((prev) => (prev + 1) % results.length);
  };

  const handlePrev = () => {
    if (results.length === 0) return;
    setCurrentResultIndex((prev) => (prev - 1 + results.length) % results.length);
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
        <input
          type="text"
          placeholder="Search in document..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
        />
        {searchQuery && (
          <button
            onClick={() => handleSearch('')}
            className="absolute right-3 top-3 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {results.length > 0 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">
            Found {results.length} match{results.length !== 1 ? 'es' : ''}
          </span>
          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded transition"
            >
              ← Prev
            </button>
            <span className="text-slate-400 px-2 py-1">
              {currentResultIndex + 1} / {results.length}
            </span>
            <button
              onClick={handleNext}
              className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded transition"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
