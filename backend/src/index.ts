import  express  from 'express';
import { pool } from './db';

const app = express();

app.get("/health/db", async (_req, res) => {
  const { rows } = await pool.query("SELECT now()");
  res.json({ ok: true, time: rows[0].now });
});