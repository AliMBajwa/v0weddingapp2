
import { NextResponse } from 'next/server';
import { messages, Message } from '@/lib/data/messages';

export async function GET() {
  return NextResponse.json(messages);
}

export async function POST(request: Request) {
  const newMessage = (await request.json()) as Message;
  messages.push(newMessage);
  return NextResponse.json(newMessage, { status: 201 });
}
