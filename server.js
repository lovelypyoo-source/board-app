const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const db = new sqlite3.Database("./database.sqlite");

// 미들웨어
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// 테이블 생성
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

// 글 목록 API (검색 포함)
app.get("/api/posts", (req, res) => {
  const search = req.query.q || "";
  db.all(
    "SELECT * FROM posts WHERE title LIKE ? OR author LIKE ? OR content LIKE ? ORDER BY id DESC",
    [`%${search}%`, `%${search}%`, `%${search}%`],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

// 글 작성 API
app.post("/api/posts", (req, res) => {
  const { title, author, content } = req.body || {};
  if (!title || !author || !content) {
    return res.status(400).json({ error: "title, author, content는 필수입니다." });
  }
  db.run(
    "INSERT INTO posts (title, author, content) VALUES (?, ?, ?)",
    [title, author, content],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, title, author, content });
    }
  );
});

// 단일 글 조회 API (선택)
app.get("/api/posts/:id", (req, res) => {
  db.get("SELECT * FROM posts WHERE id = ?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "존재하지 않는 글입니다." });
    res.json(row);
  });
});

// 서버 실행
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
