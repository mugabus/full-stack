const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const router = express.Router();

const DATA_PATH = path.join(__dirname, '../../data/items.json');

// Cache object
let statsCache = null;
let statsCacheTimestamp = 0;

// Helper: compute stats
function calculateStats(items) {
  return {
    total: items.length,
    averagePrice:
      items.length > 0
        ? items.reduce((acc, cur) => acc + (cur.price || 0), 0) / items.length
        : 0,
  };
}

// Refresh cache from file
async function refreshStats() {
  const raw = await fs.readFile(DATA_PATH, 'utf-8');
  const items = JSON.parse(raw);
  statsCache = calculateStats(items);
  statsCacheTimestamp = Date.now();
  return statsCache;
}

// GET /api/stats
router.get('/', async (req, res, next) => {
  try {
    // If cache exists, return it
    if (statsCache) {
      return res.json({
        ...statsCache,
        cacheAgeMs: Date.now() - statsCacheTimestamp,
      });
    }

    // Else, compute and cache
    const stats = await refreshStats();
    res.json({
      ...stats,
      cacheAgeMs: 0,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
