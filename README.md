# Minimal Social Dashboard

## Overview
Minimal Social Dashboard is a lightweight social media application that allows users to register, log in, create text-based posts, view a feed of posts, and like posts. The application is built with a modern tech stack, utilizing React for the frontend and Node.js with Express for the backend.

## Features
- User registration and login
- Create and view text-based posts
- Like posts
- Responsive and minimalist design

## Tech Stack
- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript, Prisma
- **Database**: SQLite (or any other database supported by Prisma)

## Project Structure
```
minimal-social-dashboard
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── hooks
│   │   ├── pages
│   │   └── services
│   └── ...
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   └── routes
│   └── ...
├── .gitignore
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)
- Docker (for running the application in containers)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd minimal-social-dashboard
   ```

2. Install dependencies for the frontend:
   ```
   cd frontend
   npm install
   ```

3. Install dependencies for the backend:
   ```
   cd ../backend
   npm install
   ```

### Running the Application

#### Frontend
1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Start the development server:
   ```
   npm run dev
   ```

#### Backend
1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Start the backend server:
   ```
   npm run start
   ```

### Docker
To run the application using Docker, you can use the provided `docker-compose.yml` file. Make sure Docker is installed and running, then execute:
```
docker-compose up
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.