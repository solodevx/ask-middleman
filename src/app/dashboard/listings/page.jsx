'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ManageListings() {
  const router = useRouter();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await fetch('/api/listing/get', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ limit: 100, status: undefined }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setListings(data.listings);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    setDeleting(id);

    try {
      const res = await fetch('/api/listing/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setListings((prev) => prev.filter((l) => l._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(null);
    }
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(price);

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <p className='text-slate-400'>Loading listings...</p>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-slate-50'>
      <div className='max-w-6xl mx-auto px-4 py-8'>
        <div className='flex justify-between items-center mb-6'>
          <div>
            <h1 className='text-2xl font-bold text-slate-700'>
              Manage Listings
            </h1>
            <p className='text-sm text-slate-400'>
              {listings.length} listing{listings.length !== 1 ? 's' : ''} total
            </p>
          </div>
          <div className='flex gap-3'>
            <Link
              href='/dashboard'
              className='px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 hover:bg-slate-100 transition'
            >
              ← Dashboard
            </Link>
            <Link
              href='/create-listing'
              className='px-4 py-2 bg-slate-700 text-white rounded-lg text-sm hover:bg-slate-600 transition'
            >
              + Add Listing
            </Link>
          </div>
        </div>

        {error && (
          <p className='text-red-500 text-sm bg-red-50 p-3 rounded-lg mb-4'>
            {error}
          </p>
        )}

        {listings.length === 0 ? (
          <div className='bg-white rounded-xl p-12 text-center'>
            <p className='text-slate-400 mb-4'>No listings yet</p>
            <Link
              href='/create-listing'
              className='px-6 py-3 bg-slate-700 text-white rounded-lg text-sm hover:bg-slate-600 transition'
            >
              Create your first listing
            </Link>
          </div>
        ) : (
          <div className='bg-white rounded-xl shadow-sm overflow-hidden'>
            <table className='w-full'>
              <thead className='bg-slate-50 border-b border-slate-200'>
                <tr>
                  <th className='text-left p-4 text-xs font-medium text-slate-500 uppercase'>
                    Property
                  </th>
                  <th className='text-left p-4 text-xs font-medium text-slate-500 uppercase hidden md:table-cell'>
                    Type
                  </th>
                  <th className='text-left p-4 text-xs font-medium text-slate-500 uppercase hidden md:table-cell'>
                    Price
                  </th>
                  <th className='text-left p-4 text-xs font-medium text-slate-500 uppercase'>
                    Status
                  </th>
                  <th className='text-left p-4 text-xs font-medium text-slate-500 uppercase'>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-slate-100'>
                {listings.map((listing) => (
                  <tr key={listing._id} className='hover:bg-slate-50 transition'>
                    <td className='p-4'>
                      <div className='flex items-center gap-3'>
                        {listing.images?.[0] && (
                          <img
                            src={listing.images[0]}
                            alt={listing.title}
                            className='w-12 h-12 object-cover rounded-lg flex-shrink-0'
                          />
                        )}
                        <div>
                          <p className='font-medium text-slate-700 text-sm'>
                            {listing.title}
                          </p>
                          <p className='text-xs text-slate-400'>
                            {listing.location?.area}, {listing.location?.state}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className='p-4 hidden md:table-cell'>
                      <span className='text-sm text-slate-600 capitalize'>
                        {listing.type} · {listing.listingFor}
                      </span>
                    </td>
                    <td className='p-4 hidden md:table-cell'>
                      <span className='text-sm font-medium text-slate-700'>
                        {formatPrice(listing.price)}
                      </span>
                    </td>
                    <td className='p-4'>
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-medium capitalize ${
                          listing.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : listing.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : listing.status === 'sold' ||
                              listing.status === 'rented'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {listing.status}
                      </span>
                    </td>
                    <td className='p-4'>
                      <div className='flex gap-2'>
                        <Link
                          href={`/update-listing/${listing._id}`}
                          className='text-xs px-3 py-1.5 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-100 transition'
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(listing._id)}
                          disabled={deleting === listing._id}
                          className='text-xs px-3 py-1.5 border border-red-200 rounded-lg text-red-500 hover:bg-red-50 transition disabled:opacity-50'
                        >
                          {deleting === listing._id ? '...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}