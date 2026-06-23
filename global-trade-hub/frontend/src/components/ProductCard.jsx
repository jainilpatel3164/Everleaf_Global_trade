import React from 'react';
import { Link } from 'react-router-dom';
import { StatusBadge } from './UI.jsx';

export default function ProductCard({ product, showStatus = false, actions }) {
  const img = product.images?.[0];

  return (
    <div className="card flex flex-col overflow-hidden transition hover:shadow-md">
      <div className="flex h-44 items-center justify-center bg-navy-900/5">
        {img ? (
          <img
            src={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}${img}`}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-5xl opacity-20">📦</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        {product.category && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gold-600">
            {product.category}
          </p>
        )}
        <h3 className="font-display text-sm font-semibold leading-snug text-navy-950 line-clamp-2">
          {product.name}
        </h3>

        {product.company && (
          <p className="mt-1 text-xs text-navy-700/60">
            {product.company.companyName} · {product.company.country}
          </p>
        )}

        <div className="mt-auto pt-3 flex items-center justify-between">
          <div>
            <p className="font-display text-lg font-bold text-navy-950">
              {product.currency || 'USD'} {Number(product.price).toFixed(2)}
            </p>
            <p className="text-xs text-navy-700/50">
              MOQ: {product.moq} {product.moqUnit || 'units'}
            </p>
          </div>
          {showStatus ? (
            <StatusBadge status={product.approvalStatus} />
          ) : (
            <span className="text-xs text-navy-700/40">
              👁 {product.viewCount || 0}
            </span>
          )}
        </div>

        <div className="mt-3 flex gap-2">
          <Link
            to={`/products/${product._id}`}
            className="btn-outline flex-1 !py-1.5 text-xs"
          >
            View details
          </Link>
          {actions}
        </div>
      </div>
    </div>
  );
}
