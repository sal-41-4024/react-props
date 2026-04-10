export interface MainImage {
  listing_image_id: number;
  url_75x75?: string;
  url_170x135?: string;
  url_570xN?: string;
  url_fullxfull?: string;
}

export interface ListingItem {
  listing_id: number;
  title: string;
  price: string;
  currency_code: string;
  quantity: number;
  url: string;
  MainImage: MainImage;
}

export interface ListingProps {
  items: ListingItem[];
}