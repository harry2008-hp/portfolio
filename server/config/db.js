const { Pool } = require('pg');
const dotenv = require('dotenv');
const mockDb = require('./db_fallback');

dotenv.config();

let db;
const usePostgres = process.env.DATABASE_URL || (process.env.DB_HOST && process.env.DB_NAME);

if (usePostgres) {
  const poolConfig = process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
      }
    : {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 5432,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
      };

  const pool = new Pool(poolConfig);

  // Test the connection immediately
  pool.connect((err, client, release) => {
    if (err) {
      console.warn('⚠️  PostgreSQL connection failed. Falling back to Mock JSON database.', err.message);
      db = mockDb;
    } else {
      console.log('✅ Connected successfully to PostgreSQL.');
      release();
      db = pool;
    }
  });

  // Export a wrapper that proxies the query call
  module.exports = {
    query: (text, params) => {
      if (db) {
        return db.query(text, params);
      }
      // If pool connection check is still in progress, run directly on pool
      return pool.query(text, params).catch(e => {
        console.warn('⚠️  Postgres query failed. Dynamically switching to Mock JSON Database fallback.', e.message);
        db = mockDb;
        return db.query(text, params);
      });
    }
  };

} else {
  console.log('ℹ️  No database env vars found. Initialising Mock JSON Database fallback.');
  db = mockDb;
  module.exports = db;
}
