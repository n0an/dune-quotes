import { characters, pickRandom, cors } from '../_lib.js';

const GENDERS = new Set(['masc', 'fem']);

export default function handler(req, res) {
  cors(res);
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  const { gender } = req.query;
  let pool = characters;
  if (gender !== undefined) {
    if (!GENDERS.has(gender)) {
      return res.status(404).json({ error: 'unknown gender', genders: [...GENDERS] });
    }
    pool = pool.filter((c) => c.gender === gender);
  }
  if (pool.length === 0) return res.status(404).json({ error: 'no characters match' });
  res.json(pickRandom(pool));
}
