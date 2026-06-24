// FILE: src/pages/discovery/Discover.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiStar, FiMapPin, FiBriefcase, FiCheck } from 'react-icons/fi';
import { professionals } from '../../data';
import useSearch from '../../hooks/useSearch';
import usePagination from '../../hooks/usePagination';
import { formatCurrency } from '../../utils/formatters';
import { INDIAN_CITIES, DESIGN_STYLES } from '../../utils/constants';

const Discover = () => {
  const {
    searchQuery,
    setSearchQuery,
    filters,
    updateFilter,
    clearFilters,
    filteredData,
    hasActiveFilters,
  } = useSearch(professionals, ['name', 'city', 'specializations', 'styles']);

  const { paginatedItems, currentPage, totalPages, goToPage } = usePagination(filteredData, 12);

  const [viewMode, setViewMode] = useState('grid');

  return (
    <div className="min-h-screen bg-surface py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold text-text-base mb-2">
            Discover Professionals
          </h1>
          <p className="text-text-muted">
            Find the perfect architect or designer for your project
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-card p-4 mb-6 sticky top-20 z-10">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                placeholder="Search by name, city, or specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-base pl-10"
              />
            </div>

            {/* City Filter */}
            <select
              value={filters.city || ''}
              onChange={(e) => updateFilter('city', e.target.value)}
              className="input-base"
            >
              <option value="">All Cities</option>
              {INDIAN_CITIES.slice(0, 15).map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            {/* Type Filter */}
            <select
              value={filters.type || ''}
              onChange={(e) => updateFilter('type', e.target.value)}
              className="input-base"
            >
              <option value="">All Types</option>
              <option value="architect">Architects</option>
              <option value="designer">Designers</option>
              <option value="firm">Firms</option>
            </select>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="btn-outline whitespace-nowrap"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-text-muted">
            Found <span className="font-semibold text-text-base">{filteredData.length}</span>{' '}
            professionals
          </p>
        </div>

        {/* Professionals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedItems.map((professional, index) => (
            <motion.div
              key={professional.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={`/profile/${professional.id}`}
                className="card-hover h-full flex flex-col"
              >
                {/* Avatar */}
                <div className="relative mb-4">
                  <img
                    src={professional.avatar}
                    alt={professional.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  {professional.isVerified && (
                    <div className="absolute top-2 right-2 bg-primary text-white rounded-full p-1">
                      <FiCheck size={16} />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-text-base mb-1">
                    {professional.name}
                  </h3>
                  <p className="text-sm text-text-muted capitalize mb-2">
                    {professional.type.replace('_', ' ')}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-text-muted mb-3">
                    <span className="flex items-center">
                      <FiMapPin className="mr-1" size={14} />
                      {professional.city}
                    </span>
                    <span className="flex items-center">
                      <FiBriefcase className="mr-1" size={14} />
                      {professional.yearsExperience} yrs
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      <FiStar className="text-warning fill-current mr-1" size={14} />
                      <span className="font-semibold text-text-base">
                        {professional.rating}
                      </span>
                    </div>
                    <span className="text-sm text-text-muted">
                      ({professional.reviewCount} reviews)
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {professional.specializations.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="badge badge-primary text-xs"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Starting Rate */}
                  <div className="mt-auto pt-3 border-t border-border">
                    <p className="text-sm text-text-muted">Starting from</p>
                    <p className="text-lg font-semibold text-primary">
                      {formatCurrency(professional.startingRate)}
                      {professional.rateType === 'sqft' ? '/sqft' : '/project'}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-text-muted mb-4">
              No professionals found matching your criteria
            </p>
            <button onClick={clearFilters} className="btn-primary">
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => goToPage(page)}
                className={`px-4 py-2 rounded-md font-medium transition-all ${
                  page === currentPage
                    ? 'bg-primary text-white'
                    : 'bg-white text-text-base hover:bg-surface'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Discover;
