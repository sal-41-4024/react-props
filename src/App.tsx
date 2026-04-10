import React from 'react';
import { Listing } from './components/Listing';
import etsy_data from './data/etsy.json';
import type { ListingItem } from './types';

const data: ListingItem[] = etsy_data as ListingItem[];

const App: React.FC = () => {
  
  return (
    <div className="container">
      <Listing items={data} />
    </div>
  );
};

export default App;