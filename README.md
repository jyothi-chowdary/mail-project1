# Dashboard Widgets - Sample Project

This is a sample React + Vite project implementing the "Assignment For Frontend Trainees" requirements:
- JSON-driven dashboard with categories and widgets
- Add / Remove widgets dynamically
- Search widgets across all categories
- Local state management using Zustand + persistence via localStorage
- Export / Import dashboard JSON

## Run locally

Prerequisites: Node.js (v16+ recommended) and npm.

1. Unzip or clone the project.
2. Install dependencies:
   ```
   npm install
   ```
3. Start dev server:
   ```
   npm run dev
   ```
4. Open the URL printed by Vite (typically http://localhost:5173)

## Build

```
npm run build
npm run preview
```

## Save / Share

- The UI has an "Export JSON" button to save current dashboard state to a JSON file.
- Use the "Import JSON" control to restore a previously exported file.
- To share code, create a GitHub repo:
  ```
  git init
  git add .
  git commit -m "Initial commit"
  git branch -M main
  git remote add origin <your-github-repo-url>
  git push -u origin main
  ```
- To create a zip:
  - macOS / Linux: `zip -r dashboard-widget-app.zip .`
  - Windows: use file explorer or PowerShell `Compress-Archive -Path * -DestinationPath dashboard-widget-app.zip`

Enjoy!  