import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'db.json');

export interface User {
    id: string;
    email: string;
    name: string;
    password?: string; // In real app, hash this.
    role: 'MASTER' | 'USER';
}

export interface RaffleResult {
    id: string;
    date: string;
    winner: string;
    participants: string[];
}

export interface DBSchema {
    users: User[];
    history: RaffleResult[];
    riggingQueue: string | null; // The name of the next forced winner
}

// Initial Seed Data
const initialData: DBSchema = {
    users: [
        { id: '1', email: 'master@dnd.com', name: 'Dungeon Master', role: 'MASTER', password: 'admin' }
    ],
    history: [],
    riggingQueue: null,
};

// Global in-memory cache for serverless environments where fs might be read-only or ephemeral
let memoryCache: DBSchema | null = null;

function readDb(): DBSchema {
    if (memoryCache) return memoryCache;

    try {
        if (!fs.existsSync(DB_PATH)) {
            fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
            memoryCache = initialData;
            return initialData;
        }
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        memoryCache = JSON.parse(data);
        return memoryCache!;
    } catch (error) {
        console.error("DB Read Error, using initial data:", error);
        return initialData;
    }
}

function writeDb(data: DBSchema) {
    memoryCache = data;
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    } catch (error) {
        console.warn("DB Write Error (likely read-only fs):", error);
        // In Vercel/Serverless, we rely on memoryCache for the session duration
    }
}

export const db = {
    getUsers: () => readDb().users,
    addUser: (user: User) => {
        const data = readDb();
        data.users.push(user);
        writeDb(data);
    },
    findUserByEmail: (email: string) => readDb().users.find(u => u.email === email),

    getHistory: () => readDb().history,
    addHistory: (entry: RaffleResult) => {
        const data = readDb();
        data.history.unshift(entry); // Newest first
        writeDb(data);
    },

    getRiggedWinner: () => readDb().riggingQueue,
    setRiggedWinner: (name: string | null) => {
        const data = readDb();
        data.riggingQueue = name;
        writeDb(data);
    }
};
