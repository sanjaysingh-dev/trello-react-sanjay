# Trello Clone

A task management application inspired by Trello that allows users to organize their work using boards, lists, cards, and checklists. Built with React and integrated with the official Trello REST API.

## Overview

This project is a Trello-inspired task management application where users can create boards, organize tasks into lists, manage cards, and track progress using checklists and check items.

The application uses the Trello REST API to manage boards, lists, cards, and checklists.

## Live Link

 https://trello-react-sanjay.vercel.app/

## Features

- **Boards**
  - View all boards.
  - Display starred boards separately.
  - Create new boards.

- **Lists**
  - View lists within a board.
  - Create new lists.
  - Delete existing lists.

- **Cards**
  - View cards under their respective lists.
  - Create and delete cards.
  - Edit card names and descriptions.

- **Checklists**
  - Add and delete checklists.
  - Add check items.
  - Mark check items as completed or incomplete.
  - Display completed items with strikethrough styling.

- **Navigation**
  - Navigate between boards and board details.
  - Client-side routing using React Router.

## Tech Stack

- **React** – Building the user interface.
- **JavaScript** – Application logic.
- **React Router** – Client-side navigation.
- **Axios** – Handling API requests.
- **Ant Design** – UI components.
- **Tailwind CSS** – Styling.
- **Trello REST API** – Backend data and operations.
- **Vite** – Development and build tooling.

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project directory

```bash
cd trello-clone
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
VITE_TRELLO_API_KEY=your_api_key
VITE_TRELLO_TOKEN=your_token
```

Add your credentials and make sure `.env` is included in `.gitignore`. Never commit your API credentials.

### 5. Start the development server

```bash
npm run dev
```

## What I Learned

- Working with third-party REST APIs.
- Managing application state using React Hooks.
- Handling asynchronous API requests using Axios.
- Implementing client-side routing with React Router.
- Building reusable React components.
- Managing relationships between boards, lists, and cards.
- Handling CRUD operations.
- Managing nested data such as checklists and check items.
- Using Ant Design and Tailwind CSS together.

## Future Improvements

- Add drag-and-drop functionality for cards and lists.
- Implement search functionality.
- Add better loading and error states.
- Improve responsiveness across devices.
- Add user authentication and authorization.

## Author

**Sanjay Singh**