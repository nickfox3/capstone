
---

```markdown
# 📚 ComicVerse

ComicVerse is a **full-stack comic book store application** built with **Spring Boot**, **React**, and **MySQL**.  
It allows users to browse, search, and purchase comics — with sections for **New Arrivals**, **Featured**, **Bestsellers**, and more.

---

## 🚀 Features

### 🖥 Frontend (React)
- **Hero Banner** with CTA
- **Weekly Releases**, **Featured Comics**, **New Arrivals**, **Bestsellers**
- **Cart** with add/remove/update quantity
- **Checkout** form
- **Login & Signup**
- **Responsive UI**

### ⚙️ Backend (Spring Boot + MySQL)
- REST API for comics (all, by ID, featured, new)
- JDBC Template for database access
- MySQL persistence
- Cross-Origin enabled for React frontend

---

## 📂 Project Structure

**Backend**
```

src/main/java/com/example/Comic\_Store/
├── controller/       # REST Controllers
├── model/            # Domain Models
├── repository/       # Interfaces
├── repository/impl/  # JDBC Implementations
├── repository/mapper # RowMappers
└── service/          # Business logic

```

**Frontend**
```

src/
├── assets/           # CSS & images
├── components/       # Reusable UI
├── pages/            # Page components
├── AuthContext.js
├── App.jsx
└── index.jsx

````

---

## ⚡ Setup

### 1) Database
Create MySQL database:
```sql
CREATE DATABASE comic_store;
````

Run your schema and data scripts for tables like `comics`, `users`, etc.

---

### 2) Backend

**`application.properties`**

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/comic_store
spring.datasource.username=YOUR_DB_USER
spring.datasource.password=YOUR_DB_PASS
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
server.port=8080
spring.jpa.hibernate.ddl-auto=none
```

Run:

```bash
mvn spring-boot:run
```

API base: `http://localhost:8080/api`

---

### 3) Frontend

From the frontend folder:

```bash
npm install
npm run dev
```

Dev server: `http://localhost:5173`

The frontend points to the backend via:

```js
const API = "http://localhost:8080/api";
```

(Adjust if backend runs elsewhere.)

**Hero banner image**:
Place `/public/maxresdefault.jpg` and in CSS:

```css
.hero-banner {
  background: url("/maxresdefault.jpg") center/cover no-repeat, var(--your-gradient-fallback);
}
```

---

## 📡 API Summary

All routes are prefixed with `/api`.

### Comics

* `GET /comics` – all comics
* `GET /comics/{id}` – comic by ID
* `GET /comics/new` – comics where `is_new = 1`
* `GET /comics/featured` – comics where `is_featured = 1`
* `GET /comics/new_arrivals` – comics where `new_arrivals = 1`
* `POST /comics` – add new comic
* `PUT /comics/{id}` – update comic
* `DELETE /comics/{id}` – delete comic

### Rare Comics

* `GET /rare-comics`
* `GET /rare-comics/{id}` (if implemented)

### Users

* `POST /users/register`
  Body: `{"username":"email","password":"plain"}`
* `POST /users/login`
  Body: `{"username":"email","password":"plain"}`

> Frontend uses **email as username**.

---

## 🔐 Auth & Roles

* Registration defaults to **USER** role.
* Promote to admin manually:

```sql
UPDATE users SET role='ADMIN' WHERE user_id=123;
```

* In React, gate admin UI with:

```js
user?.role === 'ADMIN'
```

**Recommended next step:**

* Add admin-only endpoints for POST/PUT/DELETE comics
* Protect with Spring Security
* Build Admin UI for adding/editing comics

---

## 🛒 Cart & Checkout

* Cart stored in `localStorage` under key `cart`
* Helpers: `getCart`, `addToCart`, `removeFromCart`, `clearCart`, `saveCart`
* Checkout builds totals client-side (future: connect to Orders API)

---

## 🧪 Tests

Integration tests run against `comic_store_tests` and reset state with:

```java
jdbcTemplate.execute("CALL set_known_good_state()");
```

Run:

```bash
mvn test
```

---

## 🛠 Troubleshooting

* **“Failed to fetch” in frontend** → backend not running on `:8080` or API base mismatch
* **SQL warnings in IDE** → select correct schema for SQL inspections
* **Signup fails with role errors** → ensure `users.role` is `VARCHAR(20) NOT NULL DEFAULT 'USER'`

---

## 📅 Roadmap

* Admin add/edit comics UI
* Orders API & persistence
* JWT-based authentication
* Search/filters & pagination

---


```

---

```

---

### 🧩 Architecture

```mermaid
flowchart LR
    subgraph Browser["Client (Browser)"]
      R[React App (Vite)\nHome / Shop / Cart / Checkout]
      LS[localStorage\n(cart)]
    end

    subgraph API["Spring Boot REST API (:8080)"]
      C[Controllers\n`/api/comics`]
      S[Services\n(ComicService)]
      RPO[Repositories\n(JdbcTemplate)]
      RM[RowMapper\n(ComicRowMapper)]
    end

    DB[(MySQL\n`comic_store`)]

    CDN[(Images / Cloudinary)]

    R -->|"fetch('/api/...')"| C
    C --> S
    S --> RPO
    RPO --> RM
    RPO <-->|SQL| DB

    R -->|img src| CDN
    R <--> LS

    %% CORS boundary
    classDef cors fill:#ffe9b3,stroke:#333,stroke-width:1px,color:#111;
    class API cors
```

**Key notes**

* **Frontend:** React (Vite) at `http://localhost:5173`
* **Backend:** Spring Boot at `http://localhost:8080`
* **CORS:** Enabled for `http://localhost:5173` in `ComicController`
* **DB:** MySQL with `comics` table (fields: `is_new`, `is_featured`, etc.)
* **Images:** You can serve from Cloudinary (or local URLs)
* **Cart:** Stored in `localStorage` under key `cart`

---

#### 🔁 “Get New Comics” request (sequence)

```mermaid
sequenceDiagram
    autonumber
    participant U as User (Home.jsx)
    participant R as React (fetch)
    participant C as Controller (/api/comics/new)
    participant S as Service (ComicService)
    participant P as Repository (JdbcTemplate)
    participant D as MySQL (comic_store)

    U->>R: Home mounts → fetch("/api/comics/new")
    R->>C: GET /api/comics/new
    C->>S: comicService.getNewComics()
    S->>P: query("SELECT * FROM comics WHERE is_new = ?", 1)
    P->>D: SQL
    D-->>P: ResultSet
    P->>S: List<Comics>
    S->>C: List<Comics>
    C-->>R: 200 OK (JSON)
    R-->>U: Render New Arrivals row
```

---

#### 🔒 CORS (dev)

Your controller already allows dev origins:

```java
@CrossOrigin(origins = {"http://localhost:5173","http://127.0.0.1:5173"})
```

For production, switch to your real domain(s).

---

#### 🧱 Layers (what talks to what)

* **React** calls **Controllers** via `fetch`.
* **Controllers** delegate to **Services** (business logic).
* **Services** call **Repositories** for DB access using **JdbcTemplate**.
* **Repositories** map rows to objects using **RowMapper**.

---


