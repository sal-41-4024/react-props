import React from 'react';
import type { ListingProps } from '../types';
import './Listing.css'

const getPriceFormat = (price: string, currency_code: string): string => {
  const amount = parseFloat(price);
  switch (currency_code) {
    case 'USD':
      return `$${amount.toFixed(2)}`;
    case 'EUR':
      return `€${amount.toFixed(2)}`;
    case 'GBP':
      return `£${amount.toFixed(2)}`;
    default:
      return `${currency_code} ${amount.toFixed(2)}`;
  }
};

const getStockClass = (quantity: number): string => {
  if (quantity <= 10) return 'stock-low';
  if (quantity <= 20) return 'stock-medium';
  return 'stock-high';
};

const truncateTitle = (title: string): string => {
  const safeTitle = title ?? 'No Title';
  if (safeTitle.length > 50) {
    return title.slice(0, 50) + '…';
  }
  return title;
};

export const Listing: React.FC<ListingProps> = ({ items = [] }) => {
  return (
    <div className="product-grid">
      {items.map((item) => (
        <div key={item.listing_id} className="product-card">
          <img
            src={item.MainImage?.url_570xN || '/no_image.png'}
            alt={item.title}
          />
          <div className="product-info">
            <h3 className="product-title">{truncateTitle(item.title)}</h3>
            <div className="price-container">
              <div className="product-price">
                {getPriceFormat(item.price, item.currency_code)}
              </div>
              <span className={`stock-badge ${getStockClass(item.quantity)}`}>
                {item.quantity} left
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};