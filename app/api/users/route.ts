import { NextResponse } from 'next/server';
import sql from '@/lib/db';

// This function handles GET requests to /api/posts
export async function GET() {
  try {
    const users = await sql`SELECT * FROM "Test"."User"`;
    
    // Return the data as JSON
    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' }, 
      { status: 500 }
    );
  }
}