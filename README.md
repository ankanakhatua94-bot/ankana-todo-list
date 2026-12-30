# Interactive To-Do List with LocalStorage

## How data is saved and loaded
- All tasks are stored in a single JavaScript array called `tasks`, where each task has the shape `{ id, text, done }`.
- `save()` converts the `tasks` array to a JSON string using `JSON.stringify(tasks)` and saves it under the key `interncircle_todo_tasks` in `localStorage`.
- `load()` runs on page start-up, reads the stored string from `localStorage`, and converts it back into an array using `JSON.parse()` inside a `try/catch` block so corrupted data never breaks the app.
- Every task is rendered using `document.createElement()` and `textContent` (never `innerHTML` for user text) to prevent code injection.
