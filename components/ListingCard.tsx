'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Monitor, Edit2, Trash2 } from 'lucide-react';
import { Listing } from '@/types';
import { formatPrice, getConditionColor } from '@/lib/utils';
import { deleteListing } from '@/lib/api';

interface ListingCardProps {
  listing: Listing;
  onDelete: () => void;
}

export default function ListingCard({ listing, onDelete }: ListingCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleDelete = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDeleting(true);
    try {
      await deleteListing(listing.id);
      onDelete();
    } catch (err) {
      alert('Failed to delete listing.');
    } finally {
      setDeleting(false);
      setShowConfirm(false);
    }
  };

  return (
    <>
      <div className="card group flex flex-col overflow-hidden">
        {/* Image */}
        <Link href={`/listings/${listing.id}`} className="block">
          <div className="relative h-44 bg-gray-100 overflow-hidden">
            {listing.image_url && !imgError ? (
              <Image
                src={listing.image_url}
                alt={listing.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
                <Monitor className="w-12 h-12 text-blue-300" />
              </div>
            )}
            {/* Condition Badge */}
            <span className={`absolute top-2 right-2 text-xs font-semibold px-2 py-0.5 rounded-full ${getConditionColor(listing.condition)}`}>
              {listing.condition}
            </span>
          </div>
        </Link>

        {/* Content */}
        <div className="flex flex-col flex-1 p-4">
          <Link href={`/listings/${listing.id}`} className="block flex-1">
            <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
              {listing.title}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{listing.brand}</p>
            {listing.description && (
              <p className="text-xs text-gray-400 mt-2 line-clamp-2">{listing.description}</p>
            )}
          </Link>

          {/* Footer */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <span className="text-lg font-bold text-blue-600">{formatPrice(listing.price)}</span>
            <div className="flex items-center gap-1">
              <Link
                href={`/listings/${listing.id}/edit`}
                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Edit listing"
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => e.stopPropagation()}
              >
                <Edit2 className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => { e.preventDefault(); e.stopPropagation(); setShowConfirm(true); }}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete listing"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowConfirm(false)}>
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6" onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Listing?</h3>
            <p className="text-gray-600 text-sm mb-5">
              Are you sure you want to delete <span className="font-medium">{listing.title}</span>? This cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="btn-secondary text-sm"
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="btn-danger text-sm disabled:opacity-60"
                disabled={deleting}
              >
                <Trash2 className="w-3.5 h-3.5" />
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
