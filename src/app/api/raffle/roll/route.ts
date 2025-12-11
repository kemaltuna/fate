import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const { participants } = await request.json(); // Array of strings

        if (!participants || participants.length === 0) {
            return NextResponse.json({ success: false, message: 'No participants' }, { status: 400 });
        }

        const riggedName = db.getRiggedWinner();
        let winner = '';

        // Rigging Logic
        if (riggedName && participants.includes(riggedName)) {
            winner = riggedName;
            // Clear the rig after successful use
            db.setRiggedWinner(null);
        } else {
            // Random Logic
            const randomIndex = Math.floor(Math.random() * participants.length);
            winner = participants[randomIndex];
        }

        // Save History
        db.addHistory({
            id: Math.random().toString(36).substring(7),
            date: new Date().toISOString(),
            winner,
            participants
        });

        return NextResponse.json({ success: true, winner, rigged: !!riggedName });
    } catch (e) {
        return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
    }
}
