# Coach Directory

A responsive React application that displays coach information fetched from an API. Users can search, sort, and view detailed information about individual coaches.

## Features

The project includes the following assignment requirements:

- **API Integration:** Fetches coach data from the JSONPlaceholder API.
- **Loading and Error Handling:** Displays a loading state while fetching data and an error message if the request fails.
- **Coach Listing:** Displays coaches in a responsive card layout.
- **Search:** Search coaches by name with case-insensitive, partial matching.
- **Sorting:** Sort coaches by name (A–Z / Z–A) and city (A–Z / Z–A).
- **Coach Details:** Click a coach card to view all available details in a modal.
- **Modal Controls:** Close the details modal using the close button or by clicking outside it.
- **Empty State:** Displays a message when no coaches match the search.
- **Responsive Design:** Layout adapts to desktop, tablet, and mobile screens.

## Tech Stack

- React
- JavaScript
- Vite
- CSS
- JSONPlaceholder REST API

## Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (includes npm)
- Git (optional, for cloning the repository)

### 1. Clone the repository

```bash
git clone https://github.com/aryanhoney17/coach_directory.git
```

### 2. Navigate to the project folder

```bash
cd coach_directory
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173/`) in your browser.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run lint` | Checks the code for linting issues |
| `npm run preview` | Previews the production build |

## API Used

Coach information is fetched from:

https://jsonplaceholder.typicode.com/users

The API provides sample user data used to display coach profiles.

## Project Structure

```text
coach_directory/
├── public/
├── src/
│   ├── components/
│   │   ├── CoachCard.jsx
│   │   ├── CoachDetailsModal.jsx
│   │   └── CoachList.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── README.md
```