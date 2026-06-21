# mockIQ — AI Mock Interview Platform (Frontend)

A free, AI-powered mock interview platform for students from tier-2 cities. Pick a
domain (DSA, Web Dev, Java, HR), answer AI-generated questions, and get an instant
score with detailed feedback — what was correct, what was missing, and what the
ideal answer looks like.

This repo is **frontend only**. It's wired with axios to talk to a backend
(e.g. one that proxies to a locally-running Ollama model), and gracefully falls
back to realistic local mock data whenever that backend isn't reachable — so the
whole app is fully clickable and demoable on its own.

## Stack

- **React 19** + **Vite**
- **React Router v7** — all routes defined in one place: `src/components/Navigation.jsx`
- **Redux Toolkit** — `theme` (dark/light), `auth`, `interview` (active session) slices
- **Axios** — single instance with interceptors: `src/api/axiosInstance.js`
- **Tailwind CSS** — utility classes, Tailwind's base reset is disabled so it
  doesn't fight Ant Design's reset
- **Ant Design (antd v6)** — form, drawer, collapse, skeleton, etc., themed to
  match the brand via `ConfigProvider` in `src/App.jsx`

## Getting started

```bash
npm install
npm run dev
```

The app runs fully standalone — no backend required. Visit `/auth/login` and
submit any email/password to create a demo session (this calls the real
`/auth/login` endpoint first, and falls back to a local demo login if that
endpoint isn't reachable).

## Connecting a real backend

Set the API origin in `.env`:

```
VITE_API_BASE_URL=http://localhost:8000/api
```

The service layer (`src/api/authService.js`, `src/api/interviewService.js`)
already calls the real endpoints first (`/auth/login`, `/interview/questions`,
`/interview/evaluate`, `/interview/history`, etc.) and only falls back to mock
data in `src/api/mockData.js` on a network error. Once your backend is live,
remove the `catch` fallback in each function (or just leave it — it becomes
dead code once the API responds successfully).

## Project structure

```
src/
  api/              axios instance + one service file per resource + mock data
  components/       Navbar, Footer, ThemeToggle, Loader/, Navigation.jsx (routes)
  layouts/          PublicLayout (marketing pages), MainLayout (in-app pages)
  pages/            Home, About, auth/Login, auth/Register, Dashboard,
                     DomainSelection (Practice), Interview, Feedback, NotFound
  store/            Redux slices: theme, auth, interview
  App.jsx           Ant Design ConfigProvider + dark-mode class toggling
  main.jsx          Redux Provider + BrowserRouter
```

## Notable behavior

- **Dark / light mode** — toggle button in the navbar (and mobile drawer),
  persisted to `localStorage`, respects `prefers-color-scheme` on first visit.
- **Loading states** — short async actions (login, submitting an answer) show
  the branded `Spinner`; content-shaped loads (domain grid, history list) show
  `Skeleton`/`SkeletonGrid`/`SkeletonConsole` from `components/Loader/`.
- **Responsive** — designed mobile-first and tested at 375px (mobile), 768px
  (tablet), and 1440px (desktop); the navbar collapses into a drawer below
  the `md` breakpoint.
- **Auth gating** — `Navigation.jsx` defines `PublicOnlyRoute` (login/register,
  redirects away if already signed in) and `PrivateRoute` (dashboard/practice/
  interview/feedback, redirects to login if signed out), matching the
  `Outlet`-based pattern from the brief.
