import { Customer } from "../models/customer.model";
import { Product } from "../models/product.model";

export const CUSTOMERS: Customer[] = [
  {
    id: 'cus-1001',
    fullName: 'Mohammed Ameer',
    email: 'mohammed.ameer@example.com',
    phone: '+971-50-111-2233',
    address: '12 Marina Walk, Dubai, UAE',
    createdDate: '2026-01-12T09:30:00.000Z'
  },
  {
    id: 'cus-1002',
    fullName: 'Nooh Mohammed Ameer',
    email: 'nooh.ameer@example.com',
    phone: '+971-55-222-3344',
    address: '45 Sheikh Zayed Rd, Dubai, UAE',
    createdDate: '2026-02-03T11:15:00.000Z'
  },
  {
    id: 'cus-1003',
    fullName: 'Sophia Al Farsi',
    email: 'sophia.alfarsi@example.com',
    phone: '+971-52-333-4455',
    address: '9 Al Wasl Rd, Dubai, UAE',
    createdDate: '2026-03-18T14:00:00.000Z'
  },
  {
    id: 'cus-1004',
    fullName: 'Liam Chen',
    email: 'liam.chen@example.com',
    phone: '+971-56-444-5566',
    address: '78 Jumeirah Beach Rd, Dubai, UAE',
    createdDate: '2026-04-22T08:45:00.000Z'
  },
  {
    id: 'cus-1005',
    fullName: 'Haadi Muhammed',
    email: 'haadi.muhammed@example.com',
    phone: '+971-54-555-6677',
    address: '23 Business Bay, Dubai, UAE',
    createdDate: '2026-05-09T16:20:00.000Z'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prd-2001',
    name: 'Wireless Mechanical Keyboard',
    sku: 'WMK-100',
    price: 249.0,
    stockQuantity: 42,
    description: 'Compact wireless mechanical keyboard with hot-swappable switches.',
    category: 'Accessories',
    createdDate: '2026-01-05T10:00:00.000Z'
  },
  {
    id: 'prd-2002',
    name: 'Ergonomic Wireless Mouse',
    sku: 'EWM-200',
    price: 129.5,
    stockQuantity: 78,
    description: 'Ergonomic vertical mouse designed to reduce wrist strain.',
    category: 'Accessories',
    createdDate: '2026-01-10T10:00:00.000Z'
  },
  {
    id: 'prd-2003',
    name: '27" 4K Monitor',
    sku: 'MON-427',
    price: 1099.0,
    stockQuantity: 15,
    description: '27 inch 4K UHD IPS monitor with USB-C connectivity.',
    category: 'Displays',
    createdDate: '2026-01-20T10:00:00.000Z'
  },
  {
    id: 'prd-2004',
    name: 'USB-C Docking Station',
    sku: 'DOC-310',
    price: 349.0,
    stockQuantity: 0,
    description: '11-in-1 USB-C docking station with dual HDMI output.',
    category: 'Accessories',
    createdDate: '2026-02-14T10:00:00.000Z'
  },
  {
    id: 'prd-2005',
    name: 'Noise Cancelling Headphones',
    sku: 'NCH-500',
    price: 799.0,
    stockQuantity: 23,
    description: 'Over-ear noise cancelling headphones with 30hr battery life.',
    category: 'Audio',
    createdDate: '2026-02-28T10:00:00.000Z'
  },
  {
    id: 'prd-2006',
    name: '1TB Portable SSD',
    sku: 'SSD-1TB',
    price: 459.0,
    stockQuantity: 60,
    description: 'Rugged 1TB portable SSD with USB 3.2 Gen 2 speeds.',
    category: 'Storage',
    createdDate: '2026-03-11T10:00:00.000Z'
  },
  {
    id: 'prd-2007',
    name: 'Standing Desk Converter',
    sku: 'SDC-800',
    price: 649.0,
    stockQuantity: 9,
    description: 'Height-adjustable standing desk converter for dual monitors.',
    category: 'Furniture',
    createdDate: '2026-03-25T10:00:00.000Z'
  },
  {
    id: 'prd-2008',
    name: 'Webcam 1080p',
    sku: 'CAM-108',
    price: 189.0,
    stockQuantity: 34,
    description: 'Full HD 1080p webcam with auto light correction.',
    category: 'Accessories',
    createdDate: '2026-04-02T10:00:00.000Z'
  }
];