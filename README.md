# User Directory App

A React app that fetches users from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) API and displays their name, email, and company. Includes a controlled search input for real-time filtering by name, with a "No users found." fallback for empty results. Built as a self-study project to practice `useEffect` data fetching, controlled components, and forms in React.

**Live demo:** https://user-directory-app-mocha.vercel.app/
**Repository:** https://github.com/ThamiRoneo/user-directory-app

---

## Features

- **Live user directory** — fetches user data on load and renders each user's name, email, and company.
- **Controlled search input** — filters the list by name as you type, with no page refresh and no submit button.
- **Empty-state handling** — shows a clear "No users found." message when a search returns no matches.
- **Loading and error states** — a skeleton loading view while the fetch is in progress, and a readable error message if the request fails.
- **Bonus: Add a new user** — a controlled form to add a new user (name and email), which appears at the top of the list instantly with no page refresh.

---

## Technologies Used

- **React 19** — component-based UI
- **Vite** — dev server and build tool
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — utility-first styling
- **JSONPlaceholder API** — mock REST API for user data
- **JavaScript (ES6+)** — no TypeScript in this project
- **ESLint** — linting

---

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js) — or yarn/pnpm if you prefer
- Git

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/ThamiRoneo/user-directory-app.git
   cd user-directory-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the app in your browser at the local address shown in the terminal (typically `http://localhost:5173`).

---

## Usage

Once the app is running:

1. **Browse users** — the directory loads automatically from JSONPlaceholder on page load.
2. **Search** — start typing a name into the search bar at the top. The list filters instantly as you type; no need to press Enter or click a button.
3. **No matches** — if your search doesn't match any user, you'll see a "No users found." message instead of an empty screen.
4. **Add a user (bonus)** — fill in the name and email fields in the "Add user" form and submit. The new user appears at the top of the list immediately. Note: this is a client-side addition only — JSONPlaceholder doesn't persist new records, so the added user won't survive a page refresh.

### Available scripts

| Command           | Description                                           |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Starts the local development server with hot reload   |
| `npm run build`   | Builds the app for production into the `dist/` folder |
| `npm run preview` | Serves the production build locally to preview it     |
| `npm run lint`    | Runs ESLint across the project                        |

---

## Project Structure

```
user-directory-app/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # Controlled search input
│   │   ├── UserCard.jsx        # Single user display card
│   │   ├── UserList.jsx        # Renders the list; handles loading/error/empty states
│   │   └── AddUserForm.jsx     # Bonus: controlled form to add a new user
│   ├── hooks/
│   │   └── useUsers.js         # Custom hook: useEffect + fetch logic for JSONPlaceholder
│   ├── utils/
│   │   └── avatar.js           # Generates initials + colors for user avatars
│   ├── App.jsx                 # Main app: wires search state, fetch, and components together
│   ├── main.jsx                # React app entry point
│   └── index.css               # Tailwind import + theme tokens
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## Configuration

This project doesn't require any environment variables or API keys — it fetches directly from the public JSONPlaceholder API at `https://jsonplaceholder.typicode.com/users`.

If you want to point the app at a different API:

1. Open `src/hooks/useUsers.js`.
2. Update the `API_URL` constant at the top of the file to your endpoint.
3. Make sure your API returns data in a similar shape (`name`, `email`, `company.name`) or adjust `UserCard.jsx` to match your data's fields.

---

## Troubleshooting

**The app shows a loading skeleton forever, or an error message.**
Check your internet connection, and confirm `https://jsonplaceholder.typicode.com/users` is reachable — try opening it directly in your browser. If JSONPlaceholder itself is down, the app has no fallback data source.

**Styles aren't applying / the page looks unstyled.**
Make sure `npm install` completed without errors, and that `@tailwindcss/vite` is listed in `vite.config.js` under `plugins`. Restart the dev server after any config changes.

**`npm run dev` fails to start.**
Confirm you're on Node.js v18+ (`node -v`). Delete `node_modules` and `package-lock.json`, then run `npm install` again.

**Search doesn't seem to update the list.**
This is a controlled input tied to React state — if you've modified `SearchBar.jsx` or `App.jsx`, confirm the `value` and `onChange` props are still wired to the same `searchTerm` state in `App.jsx`.

**A newly added user disappeared after refreshing the page.**
This is expected. The bonus "add user" form only updates local React state — JSONPlaceholder is a mock API and doesn't actually persist POST requests.

---

## Contributing

This project was built as an individual self-study assignment, but suggestions and improvements are welcome:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`.
3. Make your changes, with clear, focused commits.
4. Push to your fork and open a pull request describing the change.

Please keep pull requests focused on a single change, and match the existing code style (functional components, Tailwind utility classes, no inline CSS).

---

## License

This project is available under the [MIT License](LICENSE). Feel free to use, modify, and learn from it.

---

## Acknowledgements

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for the free mock REST API used throughout this project.
- Built as part of a self-study assignment covering React data fetching, forms, and controlled components.
