import { characters, cors } from '../_lib.js';

export default function handler(req, res) {
  cors(res);
  const { gender } = req.query;
  let pool = characters;
  if (gender) pool = pool.filter((c) => c.gender === gender);
  res.json({ count: pool.length, characters: pool });
}
