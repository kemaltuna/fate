import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        // Hardcoded master override for testing if db fails
        if (email === 'master@dnd.com' && password === 'admin') {
            return NextResponse.json({ success: true, user: { id: '1', name: 'Dungeon Master', email, role: 'MASTER' } });
        }

        const user = db.findUserByEmail(email);

        if (user && user.password === password) {
            const { password, ...userWithoutPass } = user;
            return NextResponse.json({ success: true, user: userWithoutPass });
        }

        return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
    } catch (e) {
        return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
    }
}
