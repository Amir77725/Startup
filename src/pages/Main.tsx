import React, { useMemo, useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockOpportunities } from '../utils/mockData';
import { OpportunityCard } from '../components/OpportunityCard';
import { Category, City } from '../utils/types';
export function Main() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>(
    'All'
  );
  const [selectedCity, setSelectedCity] = useState<City | 'All'>('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const categories: (Category | 'All')[] = [
  'All',
  'Small Business',
  'Medium Business',
  'Store',
  'Retail',
  'Manufacturing',
  'Agriculture',
  'Service'];

  const cities: (City | 'All')[] = [
  'All',
  'Tashkent',
  'Samarkand',
  'Bukhara',
  'Andijan',
  'Namangan',
  'Fergana'];

  const filteredOpportunities = useMemo(() => {
    return mockOpportunities.filter((opp) => {
      const matchesSearch =
      opp.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
      selectedCategory === 'All' || opp.category === selectedCategory;
      const matchesCity =
      selectedCity === 'All' || opp.location === selectedCity;
      const matchesRating = opp.rating >= minRating;
      return matchesSearch && matchesCategory && matchesCity && matchesRating;
    });
  }, [searchQuery, selectedCategory, selectedCity, minRating]);
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCity('All');
    setMinRating(0);
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-tez-slate mb-2">
          {t('main.title')}
        </h1>
        <p className="text-tez-gray text-lg max-w-2xl">{t('main.subtitle')}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
          className="lg:hidden flex items-center justify-center gap-2 w-full py-3 bg-white border border-gray-200 rounded-xl font-medium text-tez-slate">
          
          <Filter className="w-5 h-5" />
          {t('main.filters')}
        </button>

        {/* Sidebar Filters */}
        <div
          className={`lg:w-64 flex-shrink-0 ${isMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-lg text-tez-slate">
                {t('main.filters')}
              </h2>
              {(selectedCategory !== 'All' ||
              selectedCity !== 'All' ||
              minRating > 0 ||
              searchQuery) &&
              <button
                onClick={clearFilters}
                className="text-sm text-tez-emerald hover:underline">
                
                  {t('main.clear_filters')}
                </button>
              }
            </div>

            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-tez-gray" />
                <input
                  type="text"
                  placeholder={t('main.search.placeholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-tez-light border-transparent focus:bg-white focus:border-tez-emerald focus:ring-2 focus:ring-tez-emerald/20 rounded-xl text-sm transition-all" />
                
                {searchQuery &&
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2">
                  
                    <X className="w-4 h-4 text-tez-gray hover:text-tez-slate" />
                  </button>
                }
              </div>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-tez-slate mb-3">
                {t('filter.category')}
              </h3>
              <div className="space-y-2">
                {categories.map((cat) =>
                <label
                  key={cat}
                  className="flex items-center gap-2 cursor-pointer group">
                  
                    <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                    className="w-4 h-4 text-tez-emerald focus:ring-tez-emerald border-gray-300" />
                  
                    <span
                    className={`text-sm ${selectedCategory === cat ? 'text-tez-slate font-medium' : 'text-tez-gray group-hover:text-tez-slate'}`}>
                    
                      {cat === 'All' ? t('filter.all') : cat}
                    </span>
                  </label>
                )}
              </div>
            </div>

            {/* City Filter */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-tez-slate mb-3">
                {t('filter.city')}
              </h3>
              <select
                value={selectedCity}
                onChange={(e) =>
                setSelectedCity(e.target.value as City | 'All')
                }
                className="w-full p-2.5 bg-tez-light border-transparent focus:bg-white focus:border-tez-emerald focus:ring-2 focus:ring-tez-emerald/20 rounded-xl text-sm text-tez-slate transition-all outline-none">
                
                {cities.map((city) =>
                <option key={city} value={city}>
                    {city === 'All' ? t('filter.all') : city}
                  </option>
                )}
              </select>
            </div>

            {/* Rating Filter */}
            <div>
              <h3 className="text-sm font-semibold text-tez-slate mb-3">
                {t('filter.rating')}
              </h3>
              <input
                type="range"
                min="0"
                max="5"
                step="0.5"
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                className="w-full accent-tez-emerald" />
              
              <div className="flex justify-between text-xs text-tez-gray mt-2">
                <span>Any</span>
                <span>{minRating > 0 ? `${minRating}+ Stars` : ''}</span>
                <span>5 Stars</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="flex-1">
          {filteredOpportunities.length > 0 ?
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredOpportunities.map((opp) =>
            <OpportunityCard key={opp.id} opportunity={opp} />
            )}
            </div> :

          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center flex flex-col items-center justify-center h-64">
              <div className="w-16 h-16 bg-tez-light rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-tez-gray" />
              </div>
              <h3 className="text-lg font-bold text-tez-slate mb-2">
                No opportunities found
              </h3>
              <p className="text-tez-gray mb-6 max-w-md">
                {t('main.no_results')}
              </p>
              <button
              onClick={clearFilters}
              className="px-6 py-2 bg-tez-light hover:bg-gray-200 text-tez-slate rounded-xl font-medium transition-colors">
              
                {t('main.clear_filters')}
              </button>
            </div>
          }
        </div>
      </div>
    </div>);

}