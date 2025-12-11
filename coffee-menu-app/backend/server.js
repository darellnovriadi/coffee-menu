const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

// KONFIGURASI DATABASE
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'coffee_db',
  password: '1234567',
  port: 5433,
});

// GET semua menu
app.get('/menu', async (req, res) => {
  const result = await pool.query('SELECT * FROM menu ORDER BY id ASC');
  res.json(result.rows);
});

// Tambah menu
app.post('/menu', async (req, res) => {
  const { name, price, category } = req.body;

  const result = await pool.query(
    'INSERT INTO menu (name, price, category) VALUES ($1, $2, $3) RETURNING *',
    [name, price, category]
  );

  res.json(result.rows[0]);
});

// Edit menu
app.put('/menu/:id', async (req, res) => {
  const { name, price, category } = req.body;
  const { id } = req.params;

  const result = await pool.query(
    'UPDATE menu SET name=$1, price=$2, category=$3 WHERE id=$4 RETURNING *',
    [name, price, category, id]
  );

  res.json(result.rows[0]);
});

// Hapus menu
app.delete('/menu/:id', async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM menu WHERE id=$1', [id]);
  res.json({ message: 'Deleted' });
});

app.listen(5000, () => console.log('Server running on port 5000'));
