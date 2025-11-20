const { pool } = require("../db/connect.js");

async function createLink(code, long_url) {
  const res = await pool.query(
    "INSERT INTO links (code, long_url) VALUES ($1, $2) RETURNING *",
    [code, long_url]
  );
  return res.rows[0];
}

async function getLinkByCode(code) {
  const res = await pool.query("SELECT * FROM links WHERE code = $1", [code]);
  return res.rows[0];
}

async function getAllLinks() {
  const res = await pool.query("SELECT * FROM links ORDER BY created_at DESC");
  return res.rows;
}

async function incrementClicks(code) {
  await pool.query(
    "UPDATE links SET total_clicks = total_clicks + 1, last_clicked = NOW() WHERE code = $1",
    [code]
  );
}

async function deleteLink(code) {
  await pool.query("DELETE FROM links WHERE code = $1", [code]);
}

async function codeExists(code) {
  const res = await pool.query("SELECT 1 FROM links WHERE code = $1", [code]);
  return res.rowCount > 0;
}

module.exports = {
  createLink,
  getLinkByCode,
  getAllLinks,
  incrementClicks,
  deleteLink,
  codeExists,
};
