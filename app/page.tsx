'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Plus, Monitor, RefreshCw } from 'lucide-react';
import { getListings } from '@/lib/api';
import { Listing } from '@/types';
import ListingCard from '@/components/ListingCard';
import EmptyState from '@/components/EmptyState';
import LoadingGrid from '@/components/LoadingGrid';

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [filteredListings, setFilteredListings] = useState<Listing[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchListings = async (query?: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getListings(query);
      setListings(data);
      setFilteredListings(data);
    } catch (err) {
      setError('Failed to load listings. Please check your Supabase configuration.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchListings(searchQuery.trim() || undefined);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value === '') {
      fetchListings();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Monitor className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">CompuList</h1>
                <p className="text-xs text-gray-500 hidden sm:block">Computer Products Directory</p>
              </div>
            </div>
            <Link href="/listings/create" className="btn-primary text-sm">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Listing</span>
              <span className="sm:hidden">Add</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero / Search Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Find Your Perfect Computer
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Browse hundreds of computer listings from individuals across the community
          </p>
          <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title, brand, or keyword..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-3 rounded-lg border-0 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 text-base"
              />
            </div>
            <button type="submit" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-5 py-3 rounded-lg transition-colors duration-200 whitespace-nowrap">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">
              {searchQuery ? `Results for "${searchQuery}"` : 'All Listings'}
            </h3>
            {!loading && !error && (
              <p className="text-sm text-gray-500 mt-1">
                {filteredListings.length} {filteredListings.length === 1 ? 'listing' : 'listings'} found
              </p>
            )}
          </div>
          <button
            onClick={() => { setSearchQuery(''); fetchListings(); }}
            className="btn-secondary text-sm"
            title="Refresh listings"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center mb-6">
            <p className="text-red-600 font-medium">{error}</p>
            <p className="text-red-500 text-sm mt-2">
              Make sure your Supabase environment variables are configured correctly.
            </p>
            <button onClick={() => fetchListings()} className="mt-4 btn-danger text-sm">
              Retry
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingGrid />}

        {/* Empty State */}
        {!loading && !error && filteredListings.length === 0 && (
          <EmptyState searchQuery={searchQuery} />
        )}

        {/* Listings Grid */}
        {!loading && !error && filteredListings.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onDelete={() => fetchListings(searchQuery || undefined)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="bg-blue-600 p-1.5 rounded">
              <Monitor className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-gray-900">CompuList</span>
          </div>
          <p className="text-sm text-gray-500">Computer Products Directory — Browse, list, and connect.</p>
        </div>
      </footer>
    </div>
  );
}
