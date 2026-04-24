'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Monitor, Edit2, Trash2, Tag, Cpu, DollarSign, Phone, Calendar } from 'lucide-react';
import { getListing, deleteListing } from '@/lib/api';
import { Listing } from '@/types';
import { formatPrice, formatDate, getConditionColor } from '@/lib/utils';

export default function ListingDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const fetchListing = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getListing(params.id);
        if (!data) {
          setError('Listing not found.');
        } else {
          setListing(data);
        }
      } catch (err) {
        setError('Failed to load listing.');
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [params.id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteListing(params.id);
      router.push('/');
    } catch (err) {
      setDeleting(false);
      setShowDeleteConfirm(false);
      alert('Failed to delete listing. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-gray-500 hover:text-gray-700 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div className="flex items-center gap-3">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Monitor className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-lg font-bold text-gray-900">CompuList</h1>
              </div>
            </div>
            {listing && (
              <div className="flex items-center gap-2">
                <Link
                  href={`/listings/${params.id}/edit`}
                  className="btn-secondary text-sm"
                >
                  <Edit2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Edit</span>
                </Link>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="btn-danger text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Loading */}
        {loading && (
          <div className="animate-pulse">
            <div className="bg-gray-200 rounded-xl h-64 mb-6" />
            <div className="h-8 bg-gray-200 rounded w-2/3 mb-4" />
            <div className="h-4 bg-gray-200 rounded w-full mb-2" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
            <p className="text-red-600 font-medium text-lg">{error}</p>
            <Link href="/" className="mt-4 btn-primary inline-flex">
              Back to Listings
            </Link>
          </div>
        )}

        {/* Listing Detail */}
        {!loading && !error && listing && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Image */}
            {listing.image_url ? (
              <div className="relative w-full h-72 sm:h-96 bg-gray-100">
                <Image
                  src={listing.image_url}
                  alt={listing.title}
                  fill
                  className="object-contain"
                  onError={() => {}}
                />
              </div>
            ) : (
              <div className="w-full h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                <Monitor className="w-20 h-20 text-blue-300" />
              </div>
            )}

            {/* Content */}
            <div className="p-6 sm:p-8">
              {/* Title and Condition */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{listing.title}</h2>
                  <p className="text-gray-500 mt-1 flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" />
                    {listing.brand}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-3xl font-bold text-blue-600">{formatPrice(listing.price)}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getConditionColor(listing.condition)}`}>
                    {listing.condition}
                  </span>
                </div>
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-t border-b border-gray-100 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Tag className="w-4 h-4 text-gray-400" />
                  <span><span className="font-medium">Brand:</span> {listing.brand}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  <span><span className="font-medium">Price:</span> {formatPrice(listing.price)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span><span className="font-medium">Listed:</span> {formatDate(listing.created_at)}</span>
                </div>
              </div>

              {/* Description */}
              {listing.description && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{listing.description}</p>
                </div>
              )}

              {/* Contact Info */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-blue-900">Contact Seller</p>
                  <p className="text-blue-700 mt-0.5">{listing.contact_info}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Listing</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete <span className="font-medium">{listing?.title}</span>? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn-secondary"
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="btn-danger disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={deleting}
              >
                <Trash2 className="w-4 h-4" />
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
