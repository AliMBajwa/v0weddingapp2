
import { NextResponse } from 'next/server';
import { vendors } from '@/lib/data/vendors';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const vendor = vendors.find((v) => v.id === params.id);

  if (!vendor) {
    return new NextResponse('Vendor not found', { status: 404 });
  }

  return NextResponse.json(vendor);
}
