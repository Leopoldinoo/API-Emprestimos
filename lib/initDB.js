// Arquivo = ./lib/initDb.js
import { openDB } from "./db";

export async function initDb() {
const db = await openDB();

await db.exec(`
    CREATE TABLE IF NOT EXISTS emprestimos(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filme TEXT,
      genero TEXT,
      cliente TEXT,
      dias_locado TEXT
    )
  `);
}
