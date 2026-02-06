const express = require("express");
const cors = require("cors");
const { initDB, getDB, saveDB } = require("./database");
const { v4: uuidv4 } = require("uuid");

let server = null;

async function startServer(port) {
  await initDB();

  const app = express();
  app.use(cors());
  app.use(express.json());

  // ─── Categories ───────────────────────────────────────────
  app.get("/api/categories", (req, res) => {
    try {
      const db = getDB();
      const stmt = db.prepare(
        "SELECT * FROM categories ORDER BY created_at ASC",
      );
      const rows = [];
      while (stmt.step()) rows.push(stmt.getAsObject());
      stmt.free();
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/categories", (req, res) => {
    try {
      const db = getDB();
      const { name, color, icon } = req.body;
      const id = uuidv4();
      const now = new Date().toISOString();
      db.run(
        "INSERT INTO categories (id, name, color, icon, created_at) VALUES (?, ?, ?, ?, ?)",
        [id, name, color || "#6366f1", icon || "folder", now],
      );
      saveDB();
      res.json({
        id,
        name,
        color: color || "#6366f1",
        icon: icon || "folder",
        created_at: now,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/categories/:id", (req, res) => {
    try {
      const db = getDB();
      const { name, color, icon } = req.body;
      db.run(
        "UPDATE categories SET name = ?, color = ?, icon = ? WHERE id = ?",
        [name, color, icon, req.params.id],
      );
      saveDB();
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete("/api/categories/:id", (req, res) => {
    try {
      const db = getDB();
      db.run("UPDATE todos SET category_id = NULL WHERE category_id = ?", [
        req.params.id,
      ]);
      db.run("DELETE FROM categories WHERE id = ?", [req.params.id]);
      saveDB();
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // ─── Todos ────────────────────────────────────────────────
  app.get("/api/todos", (req, res) => {
    try {
      const db = getDB();
      const stmt = db.prepare(`
        SELECT t.*, c.name as category_name, c.color as category_color, c.icon as category_icon
        FROM todos t
        LEFT JOIN categories c ON t.category_id = c.id
        ORDER BY 
          CASE WHEN t.completed = 1 THEN 1 ELSE 0 END,
          CASE t.priority 
            WHEN 'high' THEN 1 
            WHEN 'medium' THEN 2 
            WHEN 'low' THEN 3 
            ELSE 4 
          END,
          t.created_at DESC
      `);
      const rows = [];
      while (stmt.step()) rows.push(stmt.getAsObject());
      stmt.free();
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/todos", (req, res) => {
    try {
      const db = getDB();
      const { title, description, priority, due_date, category_id } = req.body;
      const id = uuidv4();
      const now = new Date().toISOString();
      db.run(
        `INSERT INTO todos (id, title, description, priority, due_date, category_id, completed, created_at, updated_at) 
         VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)`,
        [
          id,
          title,
          description || "",
          priority || "medium",
          due_date || null,
          category_id || null,
          now,
          now,
        ],
      );
      saveDB();
      res.json({
        id,
        title,
        description: description || "",
        priority: priority || "medium",
        due_date: due_date || null,
        category_id: category_id || null,
        completed: 0,
        created_at: now,
        updated_at: now,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/todos/:id", (req, res) => {
    try {
      const db = getDB();
      const { title, description, priority, due_date, category_id, completed } =
        req.body;
      const now = new Date().toISOString();
      db.run(
        `UPDATE todos SET title = ?, description = ?, priority = ?, due_date = ?, 
         category_id = ?, completed = ?, updated_at = ? WHERE id = ?`,
        [
          title,
          description,
          priority,
          due_date || null,
          category_id || null,
          completed ? 1 : 0,
          now,
          req.params.id,
        ],
      );
      saveDB();
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.patch("/api/todos/:id/toggle", (req, res) => {
    try {
      const db = getDB();
      const now = new Date().toISOString();
      db.run(
        "UPDATE todos SET completed = CASE WHEN completed = 1 THEN 0 ELSE 1 END, updated_at = ? WHERE id = ?",
        [now, req.params.id],
      );
      saveDB();
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete("/api/todos/:id", (req, res) => {
    try {
      const db = getDB();
      db.run("DELETE FROM todos WHERE id = ?", [req.params.id]);
      saveDB();
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // ─── Stats ────────────────────────────────────────────────
  app.get("/api/stats", (req, res) => {
    try {
      const db = getDB();
      const total =
        db.exec("SELECT COUNT(*) as count FROM todos")[0]?.values[0][0] || 0;
      const completed =
        db.exec("SELECT COUNT(*) as count FROM todos WHERE completed = 1")[0]
          ?.values[0][0] || 0;
      const pending = total - completed;
      const overdue =
        db.exec(
          `SELECT COUNT(*) as count FROM todos WHERE completed = 0 AND due_date IS NOT NULL AND due_date < datetime('now')`,
        )[0]?.values[0][0] || 0;
      const highPriority =
        db.exec(
          "SELECT COUNT(*) as count FROM todos WHERE completed = 0 AND priority = 'high'",
        )[0]?.values[0][0] || 0;

      res.json({ total, completed, pending, overdue, highPriority });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return new Promise((resolve, reject) => {
    server = app.listen(port, "127.0.0.1", () => {
      resolve(port);
    });
    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        server = app.listen(0, "127.0.0.1", () => {
          resolve(server.address().port);
        });
      } else {
        reject(err);
      }
    });
  });
}

function stopServer() {
  if (server) {
    server.close();
    server = null;
  }
}

module.exports = { startServer, stopServer };
