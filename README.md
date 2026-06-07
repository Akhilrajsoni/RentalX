# RentalX – Omni‑Category Rental Marketplace

> **RentalX** is a unified, polymorphic rental marketplace that lets users discover, rent, and manage a wide variety of assets – from luxury lofts and high‑end cameras to electric vehicles and heavy‑duty tools.  The platform is built as a **monorepo** containing a Next.js frontend, a collection of Spring Boot micro‑services, and a Flutter mobile client.

---

## Table of Contents

- [Project Vision](#project-vision)
- [Tech Stack](#tech-stack)
- [Repository Structure](#repository-structure)
- [Getting Started (Frontend)](#getting-started-frontend)
- [Running the Backend Services](#running-the-backend-services)
- [Mobile App (Flutter)](#mobile-app-flutter)
- [Branching & Collaboration Model](#branching--collaboration-model)
- [Contributing Guidelines](#contributing-guidelines)
- [License](#license)

---

## Project Vision

RentalX aims to become the **single source of truth** for renting any type of asset.  Inspired by the “omni‑category” concept in the project report, it unifies:

- **Real‑Estate** listings (apartments, studios, office spaces)
- **Technology** gear (cameras, laptops, audio‑visual rigs)
- **Vehicles** (cars, scooters, trucks)
- **Utility** equipment (power tools, event wear)

The platform provides a seamless experience across **web**, **mobile**, and **API** layers, with a strong focus on security, trust scoring, and an escrow‑based payment flow.

---

## Tech Stack

| Layer | Technology | Notes |
|-------|------------|-------|
| **Frontend (Web)** | Next.js 16 (App Router), TypeScript, Vanilla CSS Modules | Custom glass‑morphism UI, no Tailwind (per guidelines) |
| **Backend** | Spring Boot 3 (Java 21), Maven Wrapper, PostgreSQL (with PostGIS) | Each domain is a separate micro‑service (gateway, auth, catalog, payment, search) |
| **Search Service** | Python 3.13, FastAPI, Uvicorn | Lightweight AI/ML and vector search placeholder |
| **Mobile** | Flutter 3.x (Dart) | Cross‑platform UI for iOS & Android |
| **CI/CD** | GitHub Actions (build, test, lint) |
| **Version Control** | Git, GitHub | Monorepo with feature branches |

---

## Repository Structure

```text
RentalX/
├─ .gitignore                # Global ignore rules
├─ README.md                 # <--- THIS FILE
├─ web/                      # Next.js UI
│   ├─ src/                  # Source code (components, pages, data)
│   ├─ public/               # Static assets (icons, favicons)
│   └─ package.json
├─ gateway/                  # Spring Cloud Gateway (API gateway)
│   └─ src/main/java/…
├─ services/                 # Each domain service lives here
│   ├─ auth-service/         # Authentication + JWT
│   ├─ catalog-service/      # Asset catalog & search indexing
│   ├─ payment-service/      # Escrow & payment processing
│   └─ search-service/       # FastAPI vector search
├─ mobile/                    # Flutter client scaffold
│   └─ lib/main.dart
└─ docs/ (optional)          # Architecture diagrams, specs
```

> **Important:** The `web/` folder contains the *real‑deal* UI you just built.  The other services are placeholders for later phases.

---

## Getting Started (Frontend)

1. **Prerequisites**
   - Node.js **>=20** (use `nvm` or the installer)
   - npm **>=10**
   - Git (already set up)

2. **Clone the repo** (if you haven’t already)
   ```bash
   git clone https://github.com/Akhilrajsoni/RentalX.git
   cd RentalX/web
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Run the development server**
   ```bash
   npm run dev   # defaults to http://localhost:3000
   ```
   The app will launch with a glass‑morphic navbar, a searchable hero section, and mock assets for Space, Tech, Vehicle, and Utility categories.

5. **Build for production** (optional)
   ```bash
   npm run build && npm start
   ```

---

## Running the Backend Services

> The backend services are *stubs* that can be run independently.  They share a Maven Wrapper, so you do **not** need a system‑wide Maven install.

1. **Start the API gateway** (exposes `/api/**` routes):
   ```bash
   cd gateway
   ./mvnw spring-boot:run
   ```

2. **Start each micro‑service** (run in separate terminals):
   ```bash
   cd services/auth-service && ./mvnw spring-boot:run
   cd services/catalog-service && ./mvnw spring-boot:run
   cd services/payment-service && ./mvnw spring-boot:run
   cd services/search-service && python -m uvicorn app.main:app --reload
   ```

3. **Configuration**
   - Database URL, JWT secret, and other env variables are read from `application.properties`.  For a quick start you can use the in‑memory H2 DB (default).

---

## Mobile App (Flutter)

1. **Install Flutter** – follow the official guide: https://flutter.dev/docs/get-started/install
2. **Run the app**
   ```bash
   cd mobile
   flutter pub get
   flutter run   # picks a connected device or emulator
   ```
   The mobile UI mirrors the web layout and consumes the same `/api` endpoints.

---

## Branching & Collaboration Model

| Branch | Purpose |
|--------|---------|
| `main` | Production‑ready releases (protected, PR‑only) |
| `develop` | Integration branch where feature branches merge |
| `feature/*` | Individual work streams (e.g., `feature/frontend`, `feature/backend`, `feature/mobile`) |
| `release/*` | Release candidate preparation |
| `hotfix/*` | Emergency fixes directly on `main` |

**Workflow**
1. Pull the latest `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   ```
2. Create a short‑lived feature branch:
   ```bash
   git checkout -b feature/<name>
   ```
3. Commit often and push:
   ```bash
   git push -u origin feature/<name>
   ```
4. Open a Pull Request targeting `develop`.  After CI passes, merge.
5. When `develop` is stable, create a `release/vX.Y` branch and eventually merge to `main`.

---

## Contributing Guidelines

1. **Code Style** – Run `npm run lint` for the frontend and `./mvnw spotless:apply` for Java services.
2. **Commit Messages** – Follow the Conventional Commits format (`feat:`, `fix:`, `chore:`, etc.).
3. **Pull Request Template** – Ensure the PR description includes:
   - Summary of changes
   - Screenshots (if UI related)
   - Any required migrations
4. **Issue Tracker** – Use GitHub Issues, label with `frontend`, `backend`, `mobile`, `bug`, `enhancement`.
5. **Testing** – Frontend uses Jest + React Testing Library; backend uses JUnit 5; mobile uses Flutter test package.

---

## License

This project is licensed under the **MIT License** – see the `LICENSE` file for details.

---

*Happy hacking!* 🎉
