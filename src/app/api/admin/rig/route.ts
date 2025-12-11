import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const { userEmail, command } = await request.json();

        const user = db.findUserByEmail(userEmail);
        if (!user || user.role !== 'MASTER') {
            return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });
        }

        let targetName = command.trim();

        // Simple NLP (Natural Language Processing) for the "Prompt"
        // "Ahmet kazansın", "Ahmet wins", "Winner is Ahmet"

        // Regex for "Name wins/kazansın"
        const suffixRegex = /^(.*?)\s+(kazansın|wins|alsın|sin)$/i;
        const match = targetName.match(suffixRegex);
        if (match) {
            targetName = match[1];
        }

        // "kazanan Ahmet" (Winner Ahmet)
        const prefixRegex = /^(kazanan|winner|seç)\s+(.*)$/i;
        const matchPrefix = targetName.match(prefixRegex);
        if (matchPrefix) {
            targetName = matchPrefix[2];
        }

        // Clean up
        targetName = targetName.trim();

        db.setRiggedWinner(targetName);

        return NextResponse.json({
            success: true,
            message: `Fate sealed. The chosen one is: ${targetName}`,
            target: targetName
        });
    } catch (e) {
        return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
    }
}
