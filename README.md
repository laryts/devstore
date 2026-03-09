# DevStore

## Overview

DevStore is a production-style mobile e-commerce application built with Expo and React Native. It demonstrates robust architecture for a Senior Software Engineer evaluation: clear separation of server and client state, feature-based organization, and resilient error handling.

**What it does:** The app connects to a GraphQL API (Platzi Fake Store) to list and display products. Users can browse the catalog, view product details, add items to a cart, and proceed to checkout. The cart persists across sessions. Deep links open the app directly on a product screen.

**Purpose:** This project showcases scalable mobile architecture suitable for a growing team—modular features, a shared UI layer, centralized state management, and observable error flows—without sacrificing clarity for complexity.

---

## Features

- **Product catalog** — Infinite-scroll list of products with category filters and search.
- **Product details** — Full product view with description, quantity selector, and add-to-cart.
- **Cart management** — Add, remove, and update quantities; checkout flow with success screen.
- **Persistent cart** — Cart state is stored locally (Zustand + AsyncStorage) and survives app restarts.
- **Deep linking** — Custom scheme `devstore://`; opening `devstore://products/{id}` navigates to the product detail screen (requires a development build).
- **Error handling** — API and network errors show user-friendly messages; a global Error Boundary catches render crashes and offers "Try Again" and "Go to Home".

---

## Tech Stack

- **Framework:** Expo (managed workflow)
- **Language:** TypeScript (strict)
- **Data fetching:** GraphQL via `graphql-request`, integrated with TanStack Query (React Query)
- **Client state:** Zustand (cart, auth) with persist middleware and AsyncStorage
- **Navigation:** Expo Router (file-based), with deep linking support
- **Testing:** Jest, React Native Testing Library

---

## Architecture

### Server state (TanStack Query)

API data—products, categories, product detail—lives in React Query. This gives caching, loading/error states, refetching, and infinite queries out of the box. Server state is treated as ephemeral and cacheable; the app does not duplicate it in Zustand.

### Client state (Zustand)

Session, cart, and other non-API state live in Zustand. The cart store uses the `persist` middleware with AsyncStorage so the cart survives restarts. This keeps server cache (React Query) and client-owned data (Zustand) clearly separated.

### GraphQL (graphql-request)

GraphQL requests go through a thin `graphql-request` client and a custom `graphqlFetcher` that normalizes errors, maps 4xx/5xx and GraphQL errors to user-facing messages, and logs via LoggerService. React Query uses this fetcher as the query function—no Apollo Client, keeping the bundle and mental model lighter.

### Navigation (Expo Router)

Expo Router provides file-based routes and native integration for deep links. The app uses a root Stack and a tabs group (Home, Cart); product detail is a stack screen. The custom URL scheme `devstore` is configured in `app.json`.

### Error handling

- **API/GraphQL:** The fetcher catches errors, logs them (and simulates sending to an external service for 5xx), then throws an `AppGraphQLError` with a safe message. Screens use shared `ErrorState` with retry and optional "Back to catalog" / "Go to Home".
- **Render crashes:** A global Error Boundary wraps the app, shows a fallback UI (Try Again, Go to Home), and logs the error for observability.

---

## Project Structure

The codebase is organized by **feature and domain**, not by file type:

| Folder       | Responsibility |
|-------------|-----------------|
| **`core/`** | Cross-cutting infrastructure: GraphQL client, fetcher, and shared request/error logic. |
| **`features/`** | Domain modules (e.g. `products`, `cart`, `auth`). Each typically contains screens, hooks, services, and store(s) for that domain. |
| **`shared/`** | Reusable UI components (Button, Input, ErrorState, ProductCard, etc.) and shared utilities, theme, and services (e.g. LoggerService). |
| **`providers/`** | App-wide providers: ErrorBoundary, QueryProvider, StoreProvider, AuthSync, ToastProvider. |
| **`app/`** | Expo Router entry: layouts and route files (tabs, stack, auth, product detail). |

This structure makes it easier to add or remove a feature without scattering changes across many folders.

---

## Setup

**Requirements**

- **Node.js** 18+ (LTS recommended)
- **pnpm** (install with `npm install -g pnpm` if needed)

**Install**

```bash
git clone <repo-url>
cd devstore
pnpm install
```

---

## Running the App

```bash
pnpm start
```

Then:

- **Expo Go:** Scan the QR code with the Expo Go app.
- **iOS simulator:** `pnpm ios` (or `pnpm ios:dev` for a development build with custom scheme).
- **Android:** `pnpm android`.

Custom URL schemes (e.g. `devstore://`) do **not** work in Expo Go; use a development build (`pnpm ios:dev` or `pnpm android` with dev client) to test deep links.

---

## Testing

```bash
pnpm test
```

**What is tested**

- **Unit:** Cart store (Zustand)—add item, remove item, update quantity, persistence boundary (AsyncStorage mocked).
- **Component:** `ErrorState`—rendering and action callbacks.

**Tools:** Jest with `jest-expo` preset, React Native Testing Library. Path alias `@/` is configured in Jest.

**Purpose:** Validate core client-state logic and critical shared UI (error state) so refactors and new features don’t break cart behavior or error presentation.

Watch mode: `pnpm test:watch`.

---

## Deep Linking

The app uses the custom scheme **`devstore`**. Custom schemes are only available in **development builds**, not in Expo Go.

1. **Build and install** (one-time):  
   `pnpm install` then `pnpm ios:dev` (or run the Android dev build). This registers the `devstore://` scheme on the device/simulator.

2. **Open a product by link:**
   - **iOS simulator:**  
     `xcrun simctl openurl booted devstore://products/1`
   - Or in Safari on the simulator: `devstore://products/1`
   - **Android emulator:**  
     `adb shell am start -W -a android.intent.action.VIEW -d "devstore://products/1"`
   - **Physical device:** Send the link (e.g. via Messages) and tap it; the app should open on the product screen.

---

## Configuration

- **GraphQL endpoint:** Set `EXPO_PUBLIC_GRAPHQL_URL` or leave unset to use the default `https://api.escuelajs.co/graphql`.

---

## Engineering Decisions

- **Stack used during development:** Cursor (IDE + agent), with occasional prompts in Claude/ChatGPT (e.g. feature-based structure, Zustand persist, GraphQL fetcher, Error Boundary behavior).

- **Decisions that shaped the implementation:**
  - **GraphQL client:** Chose `graphql-request` + TanStack Query instead of Apollo Client to match the requirement for a lightweight fetcher and to keep server state in React Query.
  - **Error messages:** Rejected exposing raw GraphQL/JSON in the UI; introduced `getErrorMessageForUser` and `AppGraphQLError` with sanitized, user-facing messages.
  - **Types:** Kept explicit, hand-written response types for products and categories instead of inferred or `any`-typed responses.
  - **Error Boundary:** Required a visible fallback with recovery actions (Try Again, Go to Home), not only logging, so the app never leaves the user stuck on a blank screen after a crash.
