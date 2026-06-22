# Frontend Guide — Building the React + Vite + TypeScript app from scratch

This walks through how the `/frontend` folder was built. The frontend is the
part that runs in the **browser**: it draws the UI and calls the backend for
data.

## Mental model

- **Vite** is the build tool and dev server. It serves your code instantly while
  developing and bundles it for production.
- **React** is the UI library. You describe what the screen should look like for
  a given state, and React updates the DOM when that state changes.
- **TypeScript** is JavaScript with types. It catches mistakes (like passing the
  wrong shape of data) before you run the code.

---

## Step 1 — Create the project

From scratch, you'd run:

```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm run dev
```

`npm create vite` scaffolds the app; `react-ts` picks the React + TypeScript
template. This template already contains the result, so you only need:

```bash
npm install   # downloads dependencies into node_modules/ (first time only)
npm run dev   # starts the dev server on http://localhost:5173
```

## Step 2 — Understand the files

| File | Role |
|---|---|
| `index.html` | The single HTML page; React mounts into `<div id="root">` |
| `src/main.tsx` | Entry point — hands control to React |
| `src/App.tsx` | The main component: UI + behavior |
| `src/api.ts` | The API client — all `fetch()` calls to the backend live here |
| `src/index.css` | Styling |
| `vite.config.ts` | Vite settings (port, plugins) |
| `tsconfig.json` | TypeScript settings |
| `package.json` | Dependencies and the `dev` / `build` scripts |

## Step 3 — The two core React ideas

### Components
A component is a function that returns JSX (HTML-like markup). `App.tsx` is one
component that renders the whole page. As apps grow, you split the UI into many
small components.

### State + re-rendering
```tsx
const [todos, setTodos] = useState<Todo[]>([]);
```
`todos` is the current data; `setTodos` changes it. **When you call `setTodos`,
React re-renders the UI automatically.** You never manually update the DOM — you
update state and React reflects it. This is the single biggest mental shift from
plain JavaScript.

`useEffect(() => { ... }, [])` runs code once when the component first appears —
here, to load todos from the backend.

## Step 4 — Talking to the backend

All networking is isolated in `src/api.ts`. Components import functions like
`getTodos()` and `createTodo()` instead of calling `fetch()` directly. Benefits:

- Components stay focused on the UI.
- The backend URL lives in exactly one place.
- The `Todo` TypeScript type there mirrors the C# `Todo` model — keeping the two
  in sync is a normal part of fullstack work.

The pattern in every handler in `App.tsx`:

```
1. call the API function       (await createTodo(title))
2. update React state          (setTodos(...))
3. catch and show errors       (setError(...))
```

## Step 5 — When the data doesn't load

If the list is empty and you see an error about the backend:

- Is the backend running? (`dotnet run` in the `backend` folder)
- Is it on `http://localhost:5081`? Check `src/api.ts`.
- Open the browser dev tools (F12) → **Network** tab → click the failed request.
  A **CORS** error means the backend isn't allowing the frontend's origin — see
  the backend guide.

---

## Next steps

1. **Split `App.tsx` into smaller components** — e.g. a `<TodoItem>` component.
   This is how real React apps stay manageable.
2. **Add a loading spinner and disable buttons** while a request is in flight.
3. **Move the API URL into an environment variable** — create a `.env` file with
   `VITE_API_BASE=http://localhost:5081/api` and read it via
   `import.meta.env.VITE_API_BASE`. This is how you switch between local and
   deployed backends.
4. **Build for production** with `npm run build` — it outputs static files to
   `dist/` that any host (Vercel, Netlify) can serve.
