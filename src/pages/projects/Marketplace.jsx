// FILE: src/pages/projects/Marketplace.jsx
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiStar } from 'react-icons/fi';
import ProjectCard from '../../components/cards/ProjectCard';
import { projects } from '../../data';
import { INDIAN_CITIES, PROJECT_TYPES } from '../../utils/constants';
import { findTopMatches } from '../../services/aiMatch';
import PageTransition from '../../components/animations/PageTransition';
import useAuthStore from '../../store/authStore';
import usePagination from '../../hooks/usePagination';

const Marketplace = () => {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [urgencyFilter, setUrgencyFilter] = useState('');
  const [appliedIds, setAppliedIds] = useState(new Set());

  const activeProjects = useMemo(() => {
    let filtered = projects.filter(p => p.status === 'active');

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }
    if (cityFilter) filtered = filtered.filter(p => p.city === cityFilter);
    if (typeFilter) filtered = filtered.filter(p => p.type === typeFilter);
    if (urgencyFilter) filtered = filtered.filter(p => p.urgency === urgencyFilter);

    return filtered;
  }, [searchQuery, cityFilter, typeFilter, urgencyFilter]);

  const { paginatedItems, currentPage, totalPages, goToPage } = usePagination(activeProjects, 9);

  // AI recommended
  const recommended = useMemo(() => {
    return projects.filter(p => p.status === 'active').slice(0, 3);
  }, []);

  const handleApply = (projectId) => {
    setAppliedIds(prev => new Set([...prev, projectId]));
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-surface py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-text-base mb-2">Project Marketplace</h1>
            <p className="text-text-muted">Find projects that match your expertise and apply directly</p>
          </div>

          {/* Recommended Section */}
          {recommended.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-text-base mb-4 flex items-center gap-2">
                🤖 Recommended for You
                <span className="badge badge-primary text-xs">AI-Matched</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recommended.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} showApply onApply={handleApply} isApplied={appliedIds.has(project.id)} />
                ))}
              </div>
            </div>
          )}

          {/* Filter Bar */}
          <div className="bg-white rounded-lg shadow-card p-4 mb-6 sticky top-20 z-10">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={14} />
                <input type="text" placeholder="Search projects..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="input-base pl-10" />
              </div>
              <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="input-base">
                <option value="">All Cities</option>
                {INDIAN_CITIES.slice(0, 15).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="input-base">
                <option value="">All Types</option>
                {Object.values(PROJECT_TYPES).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={urgencyFilter} onChange={(e) => setUrgencyFilter(e.target.value)} className="input-base">
                <option value="">All Urgency</option>
                {['Low', 'Medium', 'High', 'Urgent'].map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-text-muted mb-4">
            <span className="font-semibold text-text-base">{activeProjects.length}</span> active projects
          </p>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedItems.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} showApply onApply={handleApply} isApplied={appliedIds.has(project.id)} />
            ))}
          </div>

          {/* Empty State */}
          {activeProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-text-muted mb-4">No projects match your filters</p>
              <button onClick={() => { setSearchQuery(''); setCityFilter(''); setTypeFilter(''); setUrgencyFilter(''); }} className="btn-primary">
                Clear Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button key={page} onClick={() => goToPage(page)} className={`px-4 py-2 rounded-md font-medium transition-all ${page === currentPage ? 'bg-primary text-white' : 'bg-white text-text-base hover:bg-surface'}`}>
                  {page}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Marketplace;
