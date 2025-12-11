import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { dbRun } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { username, email, password } = await request.json();

    if (!username || !email || !password) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await dbRun('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', username, email, hashedPassword);

    return NextResponse.json({ message: 'User registered successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}