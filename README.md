# Portfolio Website

A modern, responsive portfolio website built with React, Tailwind CSS, and Vite.

## Features

- Clean, professional design
- Responsive layout
- Smooth scrolling navigation
- Project showcase
- Skills and education sections
- Contact information

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Backend (uploads)

I added a small Express backend for handling uploads. It's located in `server/`.

Quick run:

```powershell
cd server
npm install
npm start
```

Server endpoints:

- `POST /upload/profile-image` (form field `profileImage`)
- `POST /upload/resume` (form field `resume`)
- `POST /upload` (fields `profileImage` and/or `resume`)

Uploaded files are saved to `server/uploads` and served at `http://localhost:4000/uploads/<filename>`.

## Project Structure

```
website/
├── components/
│   ├── ui/
│   │   ├── button.jsx
│   │   └── badge.jsx
│   ├── About.jsx
│   ├── Header.jsx
│   ├── Hero.jsx
│   └── Projects.jsx
├── data/
│   └── mock.js
├── App.jsx
├── main.jsx
├── index.html
├── index.css
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Customization

Update your profile information in `data/mock.js`:
- Personal details and contact information
- Education and skills
- Projects and research interests

## Technologies

- React 18
- Tailwind CSS
- Vite
- Lucide React (Icons)

## License

MIT
