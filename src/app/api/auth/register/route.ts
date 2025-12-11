import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const { email, password, name } = await request.json();

        if (!email || !password || !name) {
            return NextResponse.json({ success: false, message: 'Missing fields' }, { status: 400 });
        }

        const existing = db.findUserByEmail(email);
        if (existing) {
            return NextResponse.json({ success: false, message: 'User already exists' }, { status: 409 });
        }

        const newUser = {
            id: Math.random().toString(36).substring(7),
            email,
            name,
            password, // Storing plain text as per "simple app" prototype agreement
            role: 'USER' as const,
        };

        db.addUser(newUser);

        const { password: _, ...userWithoutPass } = newUser;
        return NextResponse.json({ success: true, user: userWithoutPass });
    } catch (e) {
        return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
    }
}
