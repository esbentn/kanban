# Esben × Jytte Kanban

This repo hosts a lightweight kanban board that tracks what Jytte is doing for Esben.

## How it works

- `tasks.json` contains the board data (columns + cards).
- `index.html`, `style.css`, and `app.js` render the board as a static site.
- GitHub Pages (or any static host) can serve the board for easy viewing on any device.

## Updating the board

1. Edit `tasks.json` (either manually or via pull requests/commits from Jytte).
2. Commit and push to `main`.
3. The hosted page automatically updates on the next refresh.

### Column statuses

- **Backlog** – ideas or upcoming tasks.
- **In Progress** – what Jytte’s actively working on.
- **Blocked** – waiting on input, access, or external events.
- **Done** – completed work.

Feel free to adjust column names, add new ones, or expand each card’s metadata.
