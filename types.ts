
export type Language = 'bn' | 'en';

export interface Template {
  id: string;
  name: { bn: string; en: string };
  description: { bn: string; en: string };
  category: string;
  price: number;
  demoUrl: string;
  images: string[];
  status: 'Active' | 'Inactive';
  featured: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: { bn: string; en: string };
  slug: string;
  icon: string;
  templateCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Customer' | 'Admin';
}

export interface Order {
  id: string;
  customerName: string;
  templateName: string;
  price: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Processing' | 'Cancelled';
}

export interface Coupon {
  code: string;
  type: 'Percentage' | 'Fixed';
  value: number;
  usage: string;
  expiry: string;
  status: 'Active' | 'Inactive';
}
