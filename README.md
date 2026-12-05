# ProjectFlow - Project Management Dashboard

A responsive, real-time project management dashboard built using React, Redux Toolkit, and WebSockets.

## Live Demo : https://project-management-dashboard-react.vercel.app/
----> Try adding new projects
----> Try editing &  deleting projects
----> Use search & filter functionality
----> Explore live project status updates
----> Visualize real-time project analytics
----> Explore project change activities through short notification message

## Screenshots

### Overview Dashboard
![Overview Dashboard](screenshots/overview.png)

### Projects Overview 
![Project Management](screenshots/projects.png)

### Add / Edit Project 
![Add or Edit Project](screenshots/addNewProject.png)

### Search & Filter Project
![Search and Filter Projects](screenshots/searchAndFilterProjects.png)

### Project Analytics
![Analytics](screenshots/projectAnalytics.png)

### Live Activity Feed
![Activity Feed](screenshots/projectActivity.png)


### Responsive UI

<img src="screenshots/responsiveUI.png" alt="Mobile View" width="300">

<img src="screenshots/responsiveUI2.png" alt="Tablet View" width="700">


### Try It Yourself

- Create new projects.
- Edit and delete existing projects.
- Search projects by name and filter them by status.
- Explore automatic real-time project status updates.
- Visualize live project statistics and analytics.
- Track project changes through the live activity feed.
- Refresh the application to experience data persistence.

## Features

- Create, edit, and delete projects.
- Track project names, statuses, and creation dates.
- Search projects by name and filter by status.
- Simulated real-time status updates using WebSockets.
- Overview dashboard with project statistics and completion rate.
- Interactive pie and bar charts.
- Live activity feed for manual and automatic project changes.
- Dynamic synchronization of project IDs with the WebSocket server.
- Browser localStorage persistence.
- Responsive desktop, tablet, and mobile interface.
## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface |
| Redux Toolkit | Centralized state management |
| React Router | Client-side routing |
| JavaScript | Application logic |
| CSS | Styling and responsive design |
| Node.js | Backend runtime |
| WebSockets (ws) | Real-time bidirectional communication |
| Recharts | Interactive data visualization |
| Lucide React | UI icons |
| Vite | Development and build tooling |
| localStorage | Client-side data persistence |

## Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/man1175/Project-Management-Dashboard---React.git
   cd Project-Management-Dashboard---React
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file using `.env.example`:

   ```env
   VITE_WS_URL=ws://localhost:8080
   ```

4. Start the WebSocket server:

   ```bash
   node server.js
   ```

5. Start the frontend in a separate terminal:

   ```bash
   npm run dev
   ```


## Project Structure

```text
react-dashboard/
├── public/
├── screenshots/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── layouts/
│   ├── pages/
│   ├── redux/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── server.js
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Implementation Approach

Redux Toolkit manages the centralized project state and
activity history. React components subscribe to this state
and automatically update when project data changes.

The WebSocket server receives project IDs from the frontend
and generates simulated status updates every five seconds.

Overview statistics and analytics are derived directly from
the Redux state, maintaining consistency across pages.

LocalStorage preserves project data and activity history
across browser refreshes.

## Deployment

- Frontend: Vercel
- WebSocket Backend: Render
- Version Control: GitHub


## Future Enhancements

- GitHub API and webhook integration to track commits, pull requests, repository activity, and development progress.
- User authentication and role-based access control for project managers and team members.
- Database integration for centralized and persistent project storage.
- Team collaboration with synchronized project updates across multiple users.
- Task assignment, deadlines, priorities, and project milestones.
- Kanban boards with drag-and-drop task management.
- Manager approval workflows for tasks and pull requests.
- Advanced analytics with historical progress tracking and contribution reports.
- Real-time notifications for important project events.
- Automatic WebSocket reconnection and connection status indicators.
- UI enhancements, including dark mode, animations, and improved accessibility.
- Automated unit and integration testing.
- Exportable project reports in CSV or PDF format.

## Limitations

- Real-time status updates are simulated.
- Data is stored locally in each browser.
- No authentication or shared database.
- The free backend instance may experience cold-start delays.
- WebSocket reconnection currently requires a page refresh
  if the connection is lost.
