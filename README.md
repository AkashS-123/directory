# The Roster — Employee CRUD Table

A React + Vite CRUD application for managing an employee directory: add, edit,
delete, and search employee records in a responsive table, persisted to
`localStorage`.

## Features

- **Create** — add an employee via a validated modal form
- **Read** — all records shown in a responsive table (collapses to stacked
  cards under 720px)
- **Update** — edit any record in place using the same form
- **Delete** — remove a record after a confirmation dialog
- **Search** — filter by name, email, department, or role
- **Persistence** — data is saved to `localStorage`, so it survives refreshes
- **Validation** — required fields, email format check, duplicate-email check
- **Feedback** — success/error toasts for every action

## Tech Stack

- React 18
- Vite 5
- Plain CSS (no framework) with a small custom design system (CSS variables
  for color/type in `src/index.css`)

## Project Structure

```
employee-crud/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx                # App state + CRUD logic
│   ├── App.css                 # Component styles
│   ├── index.css               # Design tokens, resets, base styles
│   ├── components/
│   │   ├── EmployeeForm.jsx    # Add/edit form with validation
│   │   ├── EmployeeTable.jsx   # Table / responsive card list
│   │   ├── SearchBar.jsx       # Search input
│   │   ├── ConfirmDialog.jsx   # Delete confirmation modal
│   │   └── Toast.jsx           # Success/error toast
│   └── hooks/
│       └── useLocalStorage.js  # Persist state to localStorage
```

## Getting Started

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build     # production build to dist/
npm run preview   # preview the production build locally
```

## Deploying

### Vercel
1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output
   directory: `dist`.
4. Deploy — Vercel will give you a live URL.

### Netlify
1. Push this folder to a GitHub repository.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** →
   **Import an existing project**.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Deploy — Netlify will give you a live URL.

### Pushing to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Employee CRUD table"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Data Model

```js
{
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  department: "Engineering", // Engineering | Design | Sales | HR | Operations
  role: "React Developer"
}
```
