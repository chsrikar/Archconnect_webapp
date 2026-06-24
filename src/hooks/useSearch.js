// FILE: src/hooks/useSearch.js
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useDebounce from './useDebounce';

const useSearch = (data, searchFields = []) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState({});
  
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Sync search query with URL
  useEffect(() => {
    if (debouncedSearchQuery) {
      searchParams.set('q', debouncedSearchQuery);
    } else {
      searchParams.delete('q');
    }
    setSearchParams(searchParams, { replace: true });
  }, [debouncedSearchQuery]);

  // Search and filter logic
  const filteredData = useMemo(() => {
    let result = [...data];

    // Apply search query
    if (debouncedSearchQuery) {
      const query = debouncedSearchQuery.toLowerCase();
      result = result.filter((item) => {
        return searchFields.some((field) => {
          const value = field.split('.').reduce((obj, key) => obj?.[key], item);
          if (Array.isArray(value)) {
            return value.some(v => String(v).toLowerCase().includes(query));
          }
          return String(value).toLowerCase().includes(query);
        });
      });
    }

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '' && value !== 'all') {
        result = result.filter((item) => {
          const itemValue = item[key];
          
          if (Array.isArray(value)) {
            // Multiple values filter
            if (Array.isArray(itemValue)) {
              return value.some(v => itemValue.includes(v));
            }
            return value.includes(itemValue);
          }
          
          if (Array.isArray(itemValue)) {
            // Item value is array, check if filter value is in it
            return itemValue.includes(value);
          }
          
          return itemValue === value || String(itemValue).toLowerCase() === String(value).toLowerCase();
        });
      }
    });

    return result;
  }, [data, debouncedSearchQuery, filters, searchFields]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchQuery('');
  };

  const autocomplete = useMemo(() => {
    if (!debouncedSearchQuery || debouncedSearchQuery.length < 2) return [];
    
    const suggestions = new Set();
    const query = debouncedSearchQuery.toLowerCase();
    
    data.forEach((item) => {
      searchFields.forEach((field) => {
        const value = field.split('.').reduce((obj, key) => obj?.[key], item);
        if (Array.isArray(value)) {
          value.forEach(v => {
            if (String(v).toLowerCase().includes(query)) {
              suggestions.add(String(v));
            }
          });
        } else if (String(value).toLowerCase().includes(query)) {
          suggestions.add(String(value));
        }
      });
    });
    
    return Array.from(suggestions).slice(0, 5);
  }, [data, debouncedSearchQuery, searchFields]);

  return {
    searchQuery,
    setSearchQuery,
    filters,
    updateFilter,
    clearFilters,
    filteredData,
    autocomplete,
    hasActiveFilters: Object.keys(filters).length > 0 || searchQuery !== '',
  };
};

export default useSearch;
