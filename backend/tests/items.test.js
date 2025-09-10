const request = require('supertest');
const fs = require('fs').promises;
const path = require('path');
const app = require('../src/index'); // Import your Express app

const DATA_PATH = path.join(__dirname, '../data/items.json');

beforeEach(async () => {
  // Reset test data before each test
  const testData = [
    { id: 1, name: 'Apple', price: 2 },
    { id: 2, name: 'Banana', price: 1 }
  ];
  await fs.writeFile(DATA_PATH, JSON.stringify(testData, null, 2));
});

describe('Items API', () => {
  test('GET /api/items should return all items', async () => {
    const res = await request(app).get('/api/items');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body[0]).toHaveProperty('name', 'Apple');
  });

  test('GET /api/items?q=banana should filter items by name', async () => {
    const res = await request(app).get('/api/items?q=banana');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].name).toBe('Banana');
  });

  test('GET /api/items?limit=1 should return limited results', async () => {
    const res = await request(app).get('/api/items?limit=1');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  test('GET /api/items/:id should return a single item', async () => {
    const res = await request(app).get('/api/items/1');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('id', 1);
    expect(res.body).toHaveProperty('name', 'Apple');
  });

  test('GET /api/items/:id should return 404 if item not found', async () => {
    const res = await request(app).get('/api/items/999');
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error'); // requires JSON error handler
  });

  test('POST /api/items should create a new item', async () => {
    const newItem = { name: 'Orange', price: 3 };
    const res = await request(app).post('/api/items').send(newItem);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('Orange');

    // Ensure it was persisted
    const data = JSON.parse(await fs.readFile(DATA_PATH, 'utf-8'));
    expect(data).toHaveLength(3);
    expect(data.find(i => i.name === 'Orange')).toBeTruthy();
  });
});
