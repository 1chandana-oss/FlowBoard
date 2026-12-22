# FlowBoard – Project Management Dashboard

A modern, responsive project management dashboard built with **React, JavaScript and Vite**. FlowBoard provides a centralized interface for managing projects, organizing tasks, tracking deadlines and monitoring productivity.

The application features an interactive Kanban board, calendar view, analytics dashboard and customizable light and dark themes.

---

## Overview

FlowBoard is a frontend project designed to simplify everyday project and task management.

Users can create and manage projects, organize tasks by priority and status, visualize their progress through charts, and track deadlines using an interactive calendar.

The application uses browser Local Storage to retain project and task information without requiring a backend or database.

## Features

### 1. Dashboard
- Overview of total projects and tasks.
- Summary of completed and pending tasks.
- Recent projects with progress indicators.
- Upcoming tasks with priority and deadline information.
- Quick access to project creation.

### 2. Task Management
- Create new tasks with relevant details.
- Associate tasks with projects.
- Set task priorities: High, Medium and Low.
- Track task statuses: To Do, In Progress and Completed.
- Filter tasks based on their current status.
- Update task status through the task management interface.
- Persist task information using Local Storage.

### 3. Project Management
- Create new projects with descriptions and categories.
- Set project deadlines.
- View project progress and status.
- Edit existing project information.
- Delete projects.
- Store project information locally.

### 4. Kanban Board
- Organize tasks into three workflow columns:
  - To Do
  - In Progress
  - Completed
- Drag and drop tasks between columns.
- Display task priorities and deadlines.
- Add tasks directly from the Kanban page.
- Synchronize task status with the task management page.

### 5. Calendar
- Monthly calendar interface.
- Navigate between previous and upcoming months.
- Quickly return to the current month.
- View tasks according to their due dates.
- Select individual dates to view scheduled tasks.
- Visually distinguish completed tasks.

### 6. Analytics Dashboard
- Display total tasks, completed tasks, in-progress tasks and projects.
- Visualize task distribution by priority.
- Display task status distribution through a pie chart.
- Generate chart data from locally stored tasks.

### 7. Team Management
- Display sample team member profiles.
- Show team roles and email addresses.
- Display assigned project counts.
- Provide a structured team overview.

### 8. Settings and Appearance
- Profile information interface.
- Email notification preference toggle.
- Light and dark theme switching.
- Save the selected theme using Local Storage.
- Workspace settings interface.

### 9. Responsive Design
- Responsive layouts for desktop, tablet and mobile devices.
- Mobile-friendly navigation with a collapsible sidebar.
- Responsive dashboard cards and content grids.
- Adaptable calendar and Kanban layouts.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| JavaScript (ES6+) | Application logic and interactivity |
| Vite | Development server and build tool |
| React Router DOM | Client-side navigation |
| CSS3 | Layout, styling and responsive design |
| Lucide React | Icons |
| Recharts | Data visualization |
| date-fns | Date formatting and calendar calculations |
| dnd-kit | Drag-and-drop functionality |
| Local Storage | Client-side data persistence |

---

## Project Structure

```text
flowboard/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── MainLayout.jsx
│   │   │
│   │   └── dashboard/
│   │       ├── RecentProjects.jsx
│   │       └── UpcomingTasks.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── MyTasks.jsx
│   │   ├── Projects.jsx
│   │   ├── Kanban.jsx
│   │   ├── Calendar.jsx
│   │   ├── Analytics.jsx
│   │   ├── Team.jsx
│   │   └── Settings.jsx
│   │
│   ├── context/
│   ├── hooks/
│   ├── data/
│   ├── utils/
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## Installation and Setup

Follow these steps to run FlowBoard locally.

### Prerequisites

- Node.js
- npm
- Git
- A code editor such as Visual Studio Code

### 1. Clone the Repository

```bash
git clone [YOUR_GITHUB_REPOSITORY_URL](https://github.com/1chandana-oss)
```

### 2. Navigate to the Project Directory

```bash
cd flowboard
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local development URL displayed in the terminal (usually `http://localhost:5173`).

### 5. Create a Production Build

```bash
npm run build
```

Vite generates the production-ready application inside the `dist/` directory.

---

## Application Screenshots

| Page | Screenshot |
|---|---|
| Dashboard | `screenshots/dashboard.png` |
| My Tasks | `screenshots/tasks.png` |
| Projects | `screenshots/projects.png` |
| Kanban Board | `screenshots/kanban.png` |
| Calendar | `screenshots/calendar.png` |
| Analytics | `screenshots/analytics.png` |
| Team | `screenshots/team.png` |
| Dark Mode | `screenshots/dark-mode.png` |

## Data Storage

FlowBoard currently uses the browser's Local Storage API to persist application data.

- Tasks are stored under `flowboard-tasks`.
- Projects are stored under `flowboard-projects`.
- Theme preferences are stored under `flowboard-theme`.

This approach allows the application to retain data across browser refreshes on the same browser and origin.

**Current limitation:** Data is stored locally in the browser. There is no backend, centralized database, user authentication or real-time collaboration.

---

## Future Enhancements

Potential improvements planned for future versions include:

- Backend integration using REST APIs.
- Database integration for persistent centralized storage.
- User authentication and authorization.
- Task assignment to team members.
- Editing and deleting individual tasks.
- Functional team member management.
- Persistent notification preferences.
- Real-time collaboration and task updates.
- Advanced analytics and reporting.
- Improved accessibility and keyboard navigation.

---

## Learning Outcomes

This project provided practical experience in:

- Building reusable React components.
- Managing application state with React Hooks.
- Implementing client-side routing.
- Creating interactive dashboards and data visualizations.
- Implementing drag-and-drop interactions.
- Working with browser Local Storage.
- Handling dates and calendar operations.
- Designing responsive interfaces using CSS.
- Organizing a multi-page frontend application.

---

## Author

**Developed as a frontend portfolio project.**

**Project:** FlowBoard – Project Management Dashboard  
**Built with:** React, JavaScript and Vite

