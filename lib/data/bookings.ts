
import { vendors } from './vendors';

export type Booking = {
  id: string;
  vendorId: string;
  vendorName: string;
  service: string;
  date: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  customerName: string;
  price: number;
};

export const bookings: Booking[] = [
  {
    id: '1',
    vendorId: '1',
    vendorName: 'Elegant Exposures',
    service: 'Full-Day Wedding Coverage',
    date: '2025-10-26',
    status: 'Confirmed',
    customerName: 'John Doe',
    price: 3500,
  },
  {
    id: '2',
    vendorId: '2',
    vendorName: 'Gourmet Gatherings',
    service: 'Catering for 100 Guests',
    date: '2025-11-15',
    status: 'Pending',
    customerName: 'Jane Smith',
    price: 15000,
  },
  {
    id: '3',
    vendorId: '4',
    vendorName: 'Rhythmic Beats',
    service: 'DJ Services',
    date: '2025-09-12',
    status: 'Confirmed',
    customerName: 'Peter Jones',
    price: 1200,
  },
  {
    id: '4',
    vendorId: '3',
    vendorName: 'Blooms & Bouquets',
    service: 'Bridal Bouquet',
    date: '2025-10-25',
    status: 'Cancelled',
    customerName: 'Mary Williams',
    price: 250,
  },
  {
    id: '5',
    vendorId: '5',
    vendorName: 'The Grand Hall',
    service: 'Full-Day Venue Rental',
    date: '2026-06-20',
    status: 'Confirmed',
    customerName: 'David Brown',
    price: 15000,
  },
];
