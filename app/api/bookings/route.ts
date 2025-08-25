
import { NextResponse } from 'next/server';
import { bookings, Booking } from '@/lib/data/bookings';

export async function GET() {
  return NextResponse.json(bookings);
}

export async function POST(request: Request) {
  const newBooking = (await request.json()) as Booking;
  bookings.push(newBooking);
  return NextResponse.json(newBooking, { status: 201 });
}
