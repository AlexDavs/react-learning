# React Learning

[![CI](https://github.com/AlexDavs/react-learning/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/AlexDavs/react-learning/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

## Overview

A hands-on learning project focused on modern React development,
TypeScript, frontend architecture, and engineering best practices.

## Technology Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- ESLint
- Prettier
- Yarn Classic
- GitHub Actions

## Requirements

- Node.js 24 or 26
- Yarn 1.22.22
- Git

## Getting Started

Clone the repository:

```bash
git clone https://github.com/AlexDavs/react-learning.git
cd react-learning
```

Install dependencies:

```bash
yarn install --frozen-lockfile
```

Start the development server:

```bash
yarn dev
```

## Available Scripts

| Command             | Description                      |
| ------------------- | -------------------------------- |
| `yarn dev`          | Start the development server     |
| `yarn build`        | Create a production build        |
| `yarn preview`      | Preview the production build     |
| `yarn lint`         | Run ESLint                       |
| `yarn lint:fix`     | Automatically fix linting issues |
| `yarn format`       | Format project files             |
| `yarn format:check` | Check code formatting            |
| `yarn typecheck`    | Validate TypeScript types        |

## Continuous Integration

GitHub Actions automatically validates the project on Node.js 24 and 26.

The CI pipeline includes:

- Dependency installation
- Code formatting validation
- ESLint checks
- TypeScript type checking
- Production build

## Git Workflow

The project follows a branch-based development workflow.

- The main branch is protected.
- Changes are submitted through pull requests.
- CI checks must pass before merging.
- Commit messages follow Conventional Commits.

## Learning Roadmap

- [ ] JSX and TSX
- [ ] Components and Props
- [ ] State and Events
- [ ] Conditional Rendering
- [ ] Lists and Keys
- [ ] React Hooks
- [ ] Custom Hooks
- [ ] Forms and Validation
- [ ] React Router
- [ ] State Management
- [ ] REST API Integration
- [ ] TanStack Query
- [ ] Automated Testing
- [ ] Frontend Architecture
- [ ] Performance Optimization

## Author

AlexDavs

[GitHub Profile](https://github.com/AlexDavs)
