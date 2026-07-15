const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// --- Database setup ---
const dbPath = path.join(__dirname, 'projects.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) { console.error('DB connection error:', err.message); process.exit(1); }
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT DEFAULT '',
    status TEXT DEFAULT 'active',
    progress INTEGER DEFAULT 0,
    members TEXT DEFAULT '[]',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  )`);
});

// --- Helpers ---
const asyncDb = {
  all: (sql, params = []) => new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows));
  }),
  get: (sql, params = []) => new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => err ? reject(err) : resolve(row));
  }),
  run: (sql, params = []) => new Promise((resolve, reject) => {
    db.run(sql, params, function(err) { err ? reject(err) : resolve({ id: this.lastID, changes: this.changes }); });
  }),
};

function parseProject(row) {
  if (!row) return null;
  try { row.members = JSON.parse(row.members); } catch { row.members = []; }
  return row;
}

// --- Routes ---

// GET /projects - list all projects
app.get('/projects', async (req, res) => {
  try {
    const rows = await asyncDb.all('SELECT * FROM projects ORDER BY created_at DESC');
    res.json({ success: true, data: rows.map(parseProject) });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch projects' });
  }
});

// GET /projects/:id - get single project
app.get('/projects/:id', async (req, res) => {
  try {
    const row = await asyncDb.get('SELECT * FROM projects WHERE id = ?', [req.params.id]);
    if (!row) return res.status(404).json({ success: false, error: 'Project not found' });
    res.json({ success: true, data: parseProject(row) });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch project' });
  }
});

// POST /projects - create a project
app.post('/projects', async (req, res) => {
  try {
    const { name, description, status, progress, members } = req.body;
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ success: false, error: 'name is required' });
    }
    const membersJson = JSON.stringify(Array.isArray(members) ? members : []);
    const result = await asyncDb.run(
      `INSERT INTO projects (name, description, status, progress, members) VALUES (?, ?, ?, ?, ?)`,
      [name.trim(), description || '', status || 'active', progress || 0, membersJson]
    );
    const row = await asyncDb.get('SELECT * FROM projects WHERE id = ?', [result.id]);
    res.status(201).json({ success: true, data: parseProject(row) });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to create project' });
  }
});

// PATCH /projects/:id - update a project
app.patch('/projects/:id', async (req, res) => {
  try {
    const existing = await asyncDb.get('SELECT * FROM projects WHERE id = ?', [req.params.id]);
    if (!existing) return res.status(404).json({ success: false, error: 'Project not found' });
    const { name, description, status, progress, members } = req.body;
    const updates = [];
    const values = [];
    if (name !== undefined) { updates.push('name = ?'); values.push(name.trim()); }
    if (description !== undefined) { updates.push('description = ?'); values.push(description); }
    if (status !== undefined) { updates.push('status = ?'); values.push(status); }
    if (progress !== undefined) { updates.push('progress = ?'); values.push(Math.min(100, Math.max(0, Number(progress) || 0))); }
    if (members !== undefined) { updates.push('members = ?'); values.push(JSON.stringify(Array.isArray(members) ? members : [])); }
    if (updates.length === 0) return res.status(400).json({ success: false, error: 'No valid fields to update' });
    updates.push("updated_at = datetime('now')");
    values.push(req.params.id);
    await asyncDb.run(`UPDATE projects SET ${updates.join(', ')} WHERE id = ?`, values);
    const row = await asyncDb.get('SELECT * FROM projects WHERE id = ?', [req.params.id]);
    res.json({ success: true, data: parseProject(row) });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to update project' });
  }
});

// --- 404 fallback ---
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`Project Hub API running on http://localhost:${PORT}`);
});

module.exports = app;