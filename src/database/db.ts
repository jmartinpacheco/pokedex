import * as SQLite from 'expo-sqlite';

const DB_NAME = 'pokedex.db';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export const getDatabase = (): Promise<SQLite.SQLiteDatabase> => {
    if (!dbPromise) {
        dbPromise = SQLite.openDatabaseAsync(DB_NAME).then(async (db) => {
            await db.execAsync(`
                CREATE TABLE IF NOT EXISTS pokemons (
                    id INTEGER PRIMARY KEY NOT NULL,
                    name TEXT NOT NULL,
                    image TEXT NOT NULL,
                    height INTEGER NOT NULL,
                    weight INTEGER NOT NULL,
                    experience INTEGER NOT NULL,
                    abilities TEXT NOT NULL,
                    types TEXT NOT NULL,
                    stats TEXT NOT NULL
                );
            `);
            return db;
        });
    }
    return dbPromise;
};
