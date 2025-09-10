Full-Stack Project (Items Management)

This is a full-stack application with a React frontend and Node.js/Express backend, designed to manage items with features like search, pagination, statistics, and performance improvements.

🗂 Project Structure
backend/
├─ index.js              # Main backend server
├─ routes/
│  ├─ items.js           # Items API routes (async I/O, pagination, search)
│  └─ stats.js           # Stats API route (CPU-heavy, caching recommended)
├─ data/
│  └─ items.json         # Items data storage
├─ middleware/
│  └─ errorHandler.js    # Error handling (notFound, cookies, etc.)
├─ tests/
│  └─ items.test.js      # Jest tests for items routes
├─ .env                  # Environment variables (PORT)
frontend/
├─ src/
│  ├─ pages/
│  │  ├─ Items.js        # Items component with pagination, search, and loading states
│  │  └─ Items.css       # Styles for Items component
│  ├─ state/
│  │  └─ DataContext.js  # React context for items state
│  └─ App.js
├─ package.json
└─ ...

🔧 Backend (Node.js / Express)
1. Async I/O for Items

Replaced fs.readFileSync with async fs.promises.readFile to prevent blocking the event loop.

CRUD operations are non-blocking and safe for concurrent requests.

2. Pagination and Search

/api/items supports:

q parameter for server-side search.

limit and page for pagination.

GET /api/items?limit=50&page=2&q=shirt


Backend returns only the requested subset of items to improve performance.

3. Statistics Endpoint

/api/stats calculates total items and average price.

For large datasets, caching or file-watching is recommended to reduce CPU usage on every request.

4. Port Configuration

Backend port is configurable via .env:

PORT=3001


Default fallback: 3001.

5. Testing

Backend exports the app (module.exports = app) for Jest / supertest testing.

Tests cover:

Happy paths (GET, POST items)

Error handling (invalid ID, missing data)

Run tests with:

npm test

💻 Frontend (React)
1. Data Context

DataContext.js provides items state and fetchItems function.

Fixed memory leak by cancelling state updates if the component unmounts.

Proper error handling for failed fetch requests.

page and q are passed as arguments to fetchItems.

2. Items Component

Features:

Search input with server-side filtering.

Pagination with Previous / Next buttons.

Skeleton loader while fetching data.

Defensive rendering to prevent runtime errors (items.length check).

Styling:

Polished cards with hover effect.

Accessible buttons and input.

Responsive layout.

3. Virtualization (Optional)

Original plan included react-window for virtualization for large lists.

Removed in final version to simplify dependencies, but can be added later if dataset grows large.

4. Defensive Rendering

Fixed runtime errors caused by Cannot read properties of undefined (reading 'length').

Always initializes items with [] in context.

⚙️ Example API Requests

Fetch items with pagination and search:

const res = await fetch('http://localhost:3001/api/items?limit=50&page=1&q=shirt');
const items = await res.json();


Fetch statistics:

const res = await fetch('http://localhost:3001/api/stats');
const stats = await res.json();

✅ Fixes & Improvements

Backend

Non-blocking async I/O.

Pagination & search implemented.

Stats endpoint optimized for future caching.

Frontend

Memory leak fixed.

Pagination, search, and loading skeletons implemented.

Runtime errors prevented with defensive checks.

Clean and polished UI.

🧪 Testing

Backend: Jest tests for routes.

Frontend: Manual testing of pagination, search, and fetch behavior.

Recommended: Add automated tests for frontend fetch calls.

💡 Notes

.env file is used for backend port configuration.

CORS is configured for frontend (localhost:3000) → backend (localhost:3001).

This implementation is JSON file based, replace with a real database for production.
