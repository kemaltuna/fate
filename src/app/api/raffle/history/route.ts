import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
    const history = db.getHistory();
    return NextResponse.json({ history });
}
