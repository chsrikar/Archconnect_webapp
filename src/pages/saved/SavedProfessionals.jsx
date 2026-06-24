// FILE: src/pages/saved/SavedProfessionals.jsx
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiSearch } from 'react-icons/fi';
import ProfessionalCard from '../../components/cards/ProfessionalCard';
import { professionals } from '../../data';
import PageTransition from '../../components/animations/PageTransition';

const SavedProfessionals = () => {
  // Mock: randomly pick some as "saved"
  const [savedIds, setSavedIds] = useState(() =>
    new Set(professionals.slice(0, 8).map(p => p.id))
  );
  const [searchQuery, setSearchQuery] = useState('');

  const savedProfessionals = useMemo(() => {
    let saved = professionals.filter(p => savedIds.has(p.id));
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      saved = saved.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
      );
    }
    return saved;
  }, [savedIds, searchQuery]);

  const handleToggleSave = (id) => {
    setSavedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-surface py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-base">Saved Professionals</h1>
              <p className="text-text-muted mt-1">{savedIds.size} professionals saved</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-6 max-w-md">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={14} />
            <input
              type="text"
              placeholder="Search saved professionals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-base pl-10"
            />
          </div>

          {savedProfessionals.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {savedProfessionals.map((pro, i) => (
                <ProfessionalCard
                  key={pro.id}
                  professional={pro}
                  index={i}
                  isSaved={savedIds.has(pro.id)}
                  onSave={handleToggleSave}
                  compact
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <FiHeart size={48} className="mx-auto text-border mb-4" />
              <h2 className="text-xl font-semibold text-text-base mb-2">
                {searchQuery ? 'No results found' : 'No saved professionals yet'}
              </h2>
              <p className="text-text-muted mb-6">
                {searchQuery
                  ? 'Try a different search term'
                  : 'Browse professionals and save the ones you like'}
              </p>
              {!searchQuery && (
                <a href="/discover" className="btn-primary inline-flex items-center gap-2">
                  <FiSearch size={16} /> Browse Professionals
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default SavedProfessionals;
