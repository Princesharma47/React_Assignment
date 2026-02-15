# Task Board Application

A robust, frontend-only Kanban board application built with React, Vite, and Tailwind CSS.

## Features

- **Kanban Board**: Drag and drop tasks between **Todo**, **Doing**, and **Done** columns.
- **Task Management**: Create, edit, and delete tasks with priorities, due dates, and tags.
- **Column Specific Creation**: Easily add tasks directly to any column.
- **Authentication**: Static login flow with route protection (mock credentials).
- **Persistence**: Data and login state persist across reloads using `localStorage`.
- **Search & Filter**: Filter tasks by priority, search by title, and sort by due date.
- **Activity Log**: Track history of task creations, moves, and edits.

## Tech Stack

- **Framework**: React 18 (Vite)
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **State Management**: Zustand (with Persist middleware)
- **Drag & Drop**: @hello-pangea/dnd
- **Forms**: React Hook Form + Zod
- **Testing**: Vitest + React Testing Library

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

### 3. Login Credentials

- **Email**: `intern@demo.com`
- **Password**: `intern123`

### 4. Running Tests

This project includes Unit, Component, and Integration tests.

```bash
npm test
```

## Deployment

To deploy this application:

1.  Run the build command:
    ```bash
    npm run build
    ```
2.  The output will be in the `dist` folder.
3.  Upload the `dist` folder to any static hosting service like **Netlify**, **Vercel**, or **GitHub Pages**.

## Project Structure

- `src/components/auth`: Login page and ProtectedRoute component.
- `src/components/board`: Main board view, Columns, Task Cards, Modals.
- `src/store`: Zustand stores for Board state (tasks, columns) and Auth state.
- `src/lib`: Utility functions (cn).
- `src/test`: Test setup configuration.

## Persistence

The application uses `localStorage` to save your data:

- `task-board-storage`: Stores columns, tasks, and activity log.
- `task-board-auth`: Stores authentication status.

**Note**: To reset the app, use the **"Reset Board"** button in the UI (refresh icon) or clear your browser's local storage.
