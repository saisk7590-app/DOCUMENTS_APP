const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'documents_db',
  password: 'admin123',
  port: 5432,
});

async function checkDB() {
  try {
    const res = await pool.query('SELECT * FROM documents');
    console.log('--- DATABASE DOCUMENTS ---');
    console.table(res.rows);
    console.log('---------------------------');
    await pool.end();
  } catch (err) {
    console.error('Error querying DB:', err);
    process.exit(1);
  }
}

checkDB();
