# Task Finder

[Live Demo](https://task-finder-client.netlify.app/) · A clean React + Vite task manager with search, task boards, and modal-based task controls.

---

## Project Overview

Task Finder is a lightweight productivity app built with React, Vite, and Tailwind CSS. It demonstrates a modern task management UI with local application state, search capabilities, and modal workflows for adding and confirming actions.

## Features

- Clean, responsive task board and list UI
- Add, search, and manage tasks easily
- Task actions with confirmation modal support
- Reusable React components and context-based state management
- Tailwind CSS styling with Vite-powered fast development

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- ESLint
- React Toastify
- JavaScript / JSX

## Installation

```bash
npm install
```

## Development

Start the local development server:

```bash
npm run dev
```

Open the URL shown in the terminal to preview the app with hot module replacement.

## Production Build

Build the app for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - start Vite development server
- `npm run build` - create production build
- `npm run preview` - preview production build locally
- `npm run lint` - lint source files with ESLint

## Project Structure

- `src/` — main application source
- `src/components/` — UI and feature components
- `src/context/` — global context provider
- `src/reducers/` — task reducer logic
- `src/fakeData/` — seed data for tasks
- `src/assets/` — icons and static component assets

## Configuration

This project does not require any custom environment variables or external APIs to run.

If you want to add configuration or environment variables, use a `.env` file at the project root and update Vite config accordingly.

## Notes

This repository is configured for a modern React + Vite workflow with ESLint and Tailwind support. It is ready for GitHub hosting and deployment to static hosts like Netlify.
