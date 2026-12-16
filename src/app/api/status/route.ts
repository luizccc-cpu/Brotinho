import { NextResponse } from 'next/server';

export async function GET() {
  const aiEnabled = Boolean(process.env.GEMINI_API_KEY?.trim());
  return NextResponse.json({ aiEnabled });
}
