const path = require("path");
const fs = require("fs");
const { app } = require("electron");

let db = null;
let dbPath = "";

async function initDB() {
  const initSqlJs = require("sql.js");

  // Determine paths
  const userDataPath = app.getPath("userData");
  dbPath = path.join(userDataPath, "todo-app.db");

  // Find WASM file
  let wasmPath;
  if (app.isPackaged) {
    wasmPath = path.join(process.resourcesPath, "sql-wasm.wasm");
  } else {
    wasmPath = path.join(
      __dirname,
      "../../node_modules/sql.js/dist/sql-wasm.wasm",
    );
  }

  const wasmBinary = fs.readFileSync(wasmPath);
  const SQL = await initSqlJs({ wasmBinary });

  // Load existing DB or create new
  if (fs.existsSync(dbPath)) {
    const fileBuffer = fs.readFileSync(dbPath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  // Create tables
  db.run(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      color TEXT DEFAULT '#6366f1',
      icon TEXT DEFAULT 'folder',
      created_at TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS todos (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      priority TEXT DEFAULT 'medium',
      due_date TEXT,
      category_id TEXT,
      completed INTEGER DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    )
  `);

  // Insert default categories if empty
  const catCount =
    db.exec("SELECT COUNT(*) FROM categories")[0]?.values[0][0] || 0;
  if (catCount === 0) {
    const now = new Date().toISOString();
    const defaults = [
      ["cat-1", "Personal", "#6366f1", "user", now],
      ["cat-2", "Work", "#f59e0b", "briefcase", now],
      ["cat-3", "Shopping", "#10b981", "cart", now],
      ["cat-4", "Health", "#ef4444", "heart", now],
    ];
    defaults.forEach(([id, name, color, icon, created]) => {
      db.run(
        "INSERT INTO categories (id, name, color, icon, created_at) VALUES (?, ?, ?, ?, ?)",
        [id, name, color, icon, created],
      );
    });
  }

  saveDB();
  console.log(`Database initialized at: ${dbPath}`);
}

function getDB() {
  return db;
}

function saveDB() {
  if (db && dbPath) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }
}

module.exports = { initDB, getDB, saveDB };
