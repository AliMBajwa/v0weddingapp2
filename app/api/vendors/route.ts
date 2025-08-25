
import { NextResponse } from 'next/server';
import { vendors } from '@/lib/data/vendors';

export async function GET() {
  return NextResponse.json(vendors);
}
