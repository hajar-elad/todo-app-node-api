import { DatabaseSync } from  'node:sqlite';

const db = new DatabaseSync('my_db.db');

db.exec(`CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    password TEXT )
`);



db.exec(`CREATE TABLE IF NOT EXISTS todos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    task TEXT,
    completed BOOLEAN DEFAULT 0,
    FOREIGN KEY(user_id) REFERENCES users(id))
`);

const query = db.prepare(`SELECT * FROM sqlite_master WHERE type = 'table'`)
console.log(query.all())

export default db;
