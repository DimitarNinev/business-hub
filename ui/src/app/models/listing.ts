export interface Listing {
  _id: string;
  type: 'BUSINESS' | 'FRANCHISE' | 'IDEA' | 'PROPERTY';
  transaction: 'SALE' | 'RENT' | 'BUY';
  title: string;
  description: string;
  image: string;
  price: number;
  group: string;
  category: string;
  city: string;
  verified: boolean;
  confidential: boolean;
  createdAt?: string;
  updatedAt?: string;
}