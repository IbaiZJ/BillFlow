Advanced Client Scripting — project REST backend
================================================

Local Node.js / JSON Server mock API for the customer/bill/item SPA.
This package is for coursework only, not for production deployment.

INSTALL AND RUN
---------------
1. Install Node.js (a version compatible with dependencies in package-lock.json).
2. Open the extracted back-end folder in a terminal.
3. Run: npm ci
4. Run: npm run start-auth
5. Base URL: http://localhost:3000

The sample datasets are loaded on startup. Changes are kept by the running
mock server; restart may restore initial sample data. Do not rely on durable
persistence or real referential-integrity enforcement.

AUTHENTICATION
--------------
POST /auth/login with JSON {"email":"admin@email.com","password":"123qweasd"}
returns {"access_token":"<JWT>"}.
Use the response token as: Authorization: Bearer <JWT>
A testing account is included above; do not reuse its credentials elsewhere.
POST /auth/register can create other demo users if desired.

PUBLIC READS
------------
GET /Customer, GET /Customer/:id
GET /City, GET /City/:id

PROTECTED ROUTES (BEARER TOKEN REQUIRED)
----------------------------------------
Customer: POST /Customer; PUT/PATCH/DELETE /Customer/:id
Bill: GET/POST /Bill; GET/PUT/PATCH/DELETE /Bill/:id
Item: GET/POST /Item; GET/PUT/PATCH/DELETE /Item/:id
Lookup resources: GET /Product, /Seller, /CreditCard, /Category, /SubCategory
City writes also require a token; no City CRUD UI is required.

QUERY EXAMPLES
--------------
GET /Customer?_page=1&_limit=10
GET /Customer?_sort=surname&_order=asc
GET /Customer?name_like=an
GET /Bill?customerId=1
GET /Item?billId=1

For update and deletion, append the specific resource ID (e.g. /Bill/42).
For the project, required editable resources are Customer, Bill and Item.

