const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serving PDF files from public/docs with correct headers
app.use('/docs', express.static(path.join(__dirname, 'public/docs'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.pdf')) {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('ngrok-skip-browser-warning', 'true');
    }
  }
}));

// API to fetch documents from PostgreSQL
app.get('/documents', async (req, res) => {
  try {
    console.log('Fetching documents from DB...');
    const result = await db.query('SELECT * FROM documents ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching documents:', err.message);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.listen(PORT, () => {
  console.log('----------------------------');
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📂 Serving PDFs from: ${path.join(__dirname, 'public/docs')}`);
  console.log(`🔗 Example PDF URL: http://localhost:${PORT}/docs/sample.pdf`);
  console.log('----------------------------');
});
