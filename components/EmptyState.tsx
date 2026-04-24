import Link from 'next/link';
import { Monitor, Plus } from 'lucide-react';

interface EmptyStateProps {
  searchQuery?: string;
}

export default function EmptyState({ searchQuery }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="bg-blue-50 rounded-full p-6 mb-4">
        <Monitor className="w-12 h-12 text-blue-300" />
      </div>
      {searchQuery ? (
        <>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
          <p className="text-gray-500 max-w-sm">
            No listings matched &ldquo;{searchQuery}&rdquo;. Try a different keyword or browse all listings.
          </p>
        </>
      ) : (
        <>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No listings yet</h3>
          <p className="text-gray-500 max-w-sm mb-6">
            Be the first to post a computer product. It only takes a minute!
          </p>
          <Link href="/listings/create" className="btn-primary">
            <Plus className="w-4 h-4" />
            Add First Listing
          </Link>
        </>
      )}
    </div>
  );
}
