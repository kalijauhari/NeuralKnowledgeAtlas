import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Input } from './ui/Input';
import { searchTechnologies } from '../data/knowledgeGraphs';
import { useStore } from '../store/useStore';

export const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  const { setCurrentTechnology, setSearchQuery } = useStore();

  const handleSearch = (value: string) => {
    setQuery(value);
    setSearchQuery(value);
    
    if (value.length > 0) {
      const results = searchTechnologies(value);
      setSuggestions(results);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectTechnology = (tech: string) => {
    setCurrentTechnology(tech);
    setQuery(tech);
    setShowSuggestions(false);
    navigate(`/explorer/${tech}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelectTechnology(suggestions[0]);
    }
  };

  return (
    <div className="relative w-full max-w-2xl">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Input
            type="text"
            placeholder="Search for any technology... (e.g., Kubernetes, React, AWS)"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => query && setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            icon={<Search className="w-5 h-5" />}
            className="text-lg py-4 pr-12"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-gradient-to-r from-primary-600 to-primary-500 text-white"
          >
            <Sparkles className="w-5 h-5" />
          </motion.button>
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full mt-2 w-full glass rounded-xl overflow-hidden z-50 border border-white/10"
        >
          {suggestions.map((tech) => (
            <motion.button
              key={tech}
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              onClick={() => handleSelectTechnology(tech)}
              className="w-full px-6 py-3 text-left text-white hover:bg-white/10 transition-colors flex items-center gap-3"
            >
              <Search className="w-4 h-4 text-primary-400" />
              <span className="capitalize">{tech.replace('-', ' ')}</span>
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  );
};

