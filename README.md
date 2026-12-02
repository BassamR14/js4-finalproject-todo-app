# Todo or not Todo!

A full-stack todo app built with Next.js. Users create an account, log in, and manage their own private list of todos: add, edit, complete, delete, schedule, search, filter and sort.

## Live demo

**[Open the deployed app](https://js4-finalproject-todo-app.vercel.app/)**

## Features

- **Accounts:** register, log in and log out. Registering logs you in straight away.
- **Private todos:** every todo belongs to one user, and nobody else can read, change or delete it.
- **Add, edit, complete and delete** todos. A todo has a title, an optional description and an optional scheduled date.
- **Editing** reuses the form on the page. Clicking Edit loads the todo into the form, and the card being edited is highlighted.
- **Completed todos** get a struck-through title and description and a darker card.
- **Search** todos by title.
- **Filter** by status (all, incomplete, completed).
- **Sort** by status (incomplete first or completed first).

## Tech stack

| Area      | Technology                                                                                 |
| --------- | ------------------------------------------------------------------------------------------ |
| Framework | Next.js 16 (App Router) with React, written in JavaScript                                  |
| Styling   | Tailwind CSS v4 with a custom theme in `globals.css`                                       |
| Database  | SQLite through libSQL (`@libsql/client`): a local file in development, Turso in production |
| Passwords | `bcryptjs`                                                                                 |
| Testing   | Vitest, React Testing Library, jest-dom, user-event, jsdom                                 |
| CI        | GitHub Actions                                                                             |
| Hosting   | Vercel (app) and Turso (database)                                                          |

## How it works

### Architecture

Next.js is both the frontend and the backend, so there is one project and one deployment.

- **Server components** (the pages) check who is logged in and load the user's todos directly through the data access layer, then pass them to the client.
- **Client components** handle everything interactive. They call the API routes with `fetch` and update their own state when the server confirms a change.
- **API routes** (route handlers) check the session, validate the input, and call the data access layer.
- **DAOs** (`src/dao`) are the only code that contains SQL.
- **Search, filter and sort** are pure functions in `src/lib/todoFilters.js`. They run in the browser on the todos that are already loaded, and the visible list is calculated from the state on every render.

### Authentication

Authentication is written by hand, with database-backed sessions.

1. Passwords are hashed with bcrypt before they are stored. The plain password is never saved.
2. On login or registration, the server creates a random 32-byte token and sends it as a cookie that is `HttpOnly`, `SameSite=Lax` and `Secure` in production.
3. The database stores only a SHA-256 hash of the token in the `sessions` table, together with the user id and an expiry (7 days). A copy of the database cannot be used to hijack sessions.
4. On every request, `getCurrentUser()` in `src/lib/auth.js` hashes the cookie value, looks up the session, and checks that it hasn't expired.
5. Logging out deletes the session row and clears the cookie.
6. Every todo query includes the user's id from the session, never from the request body, so users cannot touch each other's todos. A todo that doesn't exist and a todo that belongs to someone else both give a 404.
   Login returns the same error message for an unknown email and a wrong password, and does the same amount of hashing work in both cases, so it can't be used to find out which emails are registered.

### Database

Three tables, created by `scripts/setup-db.mjs`:

- `users`: id, unique email, password hash, created date.
- `todos`: id, user id (foreign key, deleted together with the user), title, description, completed (0 or 1), scheduled date (`YYYY-MM-DD` or empty), created date.
- `sessions`: id (the hashed token), user id (foreign key), expiry, created date.
  The tables use `CHECK` constraints as a last line of defence for the rules the API also validates, and there are indexes on the columns the app filters by.

### API

| Method and path          | Description                                                                            |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `POST /api/auth/signup`  | Create an account and log in                                                           |
| `POST /api/auth/login`   | Log in                                                                                 |
| `POST /api/auth/logout`  | Log out                                                                                |
| `GET /api/auth/me`       | The current user, or 401                                                               |
| `GET /api/todos`         | The current user's todos                                                               |
| `POST /api/todos`        | Create a todo                                                                          |
| `PATCH /api/todos/[id]`  | Mark as completed (`{ completed }`), or edit (`{ title, description, scheduledDate }`) |
| `DELETE /api/todos/[id]` | Delete a todo                                                                          |

Every `/api/todos` route returns 401 when nobody is logged in. Input is validated in `src/lib/validation.js`.

## Project structure

```
src/
  app/            Pages (/ and /todos) and API route handlers
  components/     React components (forms, todo list and items, toolbar, header)
  dao/            Database access (usersDao, todosDao, sessionsDao)
  lib/            db.js, auth.js, validation.js, todoFilters.js
  images/         Images used by the pages
  tests/          Vitest tests
scripts/
  setup-db.mjs    Creates the database tables
database/         Local SQLite file (not committed)
.github/workflows/CI.yml   GitHub Actions workflow
```

## Getting started

You need Node.js 22 or another version supported by Next.js 16.

```bash
git clone https://github.com/BassamR14/js4-finalproject-todo-app.git
cd js4-finalproject-todo-app
npm install
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without any environment variables, the app uses a local SQLite file at `database/todoApp.db`, which `npm run db:setup` creates.

### Scripts

| Command            | What it does                 |
| ------------------ | ---------------------------- |
| `npm run dev`      | Start the development server |
| `npm run build`    | Create a production build    |
| `npm run start`    | Run the production build     |
| `npm run db:setup` | Create the database tables   |
| `npm run test`     | Run the tests in watch mode  |
| `npm run test:run` | Run the tests once           |

### Environment variables

| Variable             | Purpose                                                          |
| -------------------- | ---------------------------------------------------------------- |
| `TURSO_DATABASE_URL` | The Turso database URL. If it isn't set, the local file is used. |
| `TURSO_AUTH_TOKEN`   | The token for the Turso database                                 |

You only need these for a Turso database, and they are never committed.

## Testing

Tests use Vitest with React Testing Library. Run them with:

```bash
npm run test:run
```

What is covered:

- **Components:** `AuthSwitcher` (toggling between login and registration), `LoginForm` (the inputs render and accept typing), and `TodoItem` (rendering, the completed state, and that the Complete and Delete buttons call their handlers with the todo's id).
- **Validation:** `isValidDate` and `validateTodoDetails` (trimming, defaults, empty titles and impossible dates).
  Components that use the Next.js router are tested with a mocked `next/navigation`. Async server components such as the todos page are not covered by unit tests, because Vitest doesn't support them, and end-to-end tests are the recommended way to test those.

## Continuous integration and deployment

### CI

A GitHub Actions workflow (`.github/workflows/CI.yml`) runs on every push to `master` and on every pull request targeting `master`:

1. Check out the code.
2. Set up Node.js with the npm cache.
3. Install dependencies with `npm ci`, which installs exactly what `package-lock.json` says.
4. Run the tests with `npm run test:run`.
5. Run `npm run build`, which catches problems the tests don't, such as a broken import or a page that fails to compile.
   The status badge at the top of this file shows the result of the latest run.

### Deployment

The app is deployed on Vercel, with a Turso database.

1. Create a Turso database and note its URL and an auth token.
2. Create the tables on it once, with the local script pointed at Turso:

```bash
node --env-file=.env.turso scripts/setup-db.mjs
```

(`.env.turso` holds `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` and is not committed.) 3. Import the GitHub repository into Vercel and add the same two environment variables in the project settings. 4. Every push to `master` is built and deployed automatically, and other branches and pull requests get preview deployments.

Vercel deploys on its own and doesn't wait for the GitHub Actions run, so the CI result is the signal to check before relying on a deployment.

## Known limitations

- No password reset or email verification.
- No rate limiting on login attempts.
- Sessions last a fixed 7 days and are not extended while you use the app.
- Search, filter and sort work on the todos already loaded in the browser, which suits a personal todo list but not thousands of todos.
- The tests cover components and validation. The API routes, the DAOs and the auth helpers are not covered yet.
