import {
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Stethoscope,
  X,
} from 'lucide-react';
import { useState } from 'react';
import ServiceCard from '../../components/cards/ServiceCard';
import TopHeader from '../../components/navigation/TopHeader';
import { SERVICE_CATEGORIES, SERVICES } from '../../data/services';

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Services');
  const [viewMode, setViewMode] = useState('grid');

  const filteredServices = SERVICES.filter((service) => {
    const matchesCategory =
      selectedCategory === 'All Services' ||
      service.category === selectedCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.shortDescription
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Services');
  };

  return (
    <div className="animate-fade-up">
      <TopHeader
        title="Explore Healthcare Services"
        subtitle="Find the right care for every need."
      />

      <div className="space-y-4 px-4 pt-4">
        {/* Search Input */}
        <div className="relative flex items-center rounded-full border border-brand-100 bg-white p-1.5 shadow-sm focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
            <Stethoscope className="h-4 w-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search healthcare services..."
            aria-label="Search services"
            className="w-full bg-transparent px-3 text-xs font-medium text-slate-800 placeholder-slate-400 outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="mr-1 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <Search className="mr-2.5 h-4 w-4 shrink-0 text-slate-500" />
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {SERVICE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-brand-700 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Results Count & View Toggle */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing <strong className="text-slate-800">{filteredServices.length}</strong> of{' '}
            {SERVICES.length} services
          </span>
          <div className="flex items-center gap-2">
            {(searchQuery || selectedCategory !== 'All Services') && (
              <button
                type="button"
                onClick={clearFilters}
                className="font-semibold text-brand-700 hover:underline"
              >
                Clear filters
              </button>
            )}
            <div className="flex items-center rounded-xl border border-brand-100 bg-white p-0.5 shadow-xs">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`rounded-lg p-1.5 transition ${
                  viewMode === 'grid'
                    ? 'bg-brand-600 text-white'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`rounded-lg p-1.5 transition ${
                  viewMode === 'list'
                    ? 'bg-brand-600 text-white'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Service Grid / List or Empty State */}
        {filteredServices.length > 0 ? (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-2 gap-3'
                : 'grid grid-cols-1 gap-3'
            }
          >
            {filteredServices.map((service, idx) => (
              <ServiceCard
                key={service.id}
                service={service}
                grid={viewMode === 'grid'}
                featured={viewMode === 'grid' && idx === 0}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <SlidersHorizontal className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">
              No matching services found
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Try adjusting your search term or selecting a different category.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-xl bg-brand-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-800"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
