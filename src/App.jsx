
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import PlaceholderPage from "./pages/PlaceholderPage";

import TaskList from "./pages/TaskList";
import CreateTask from "./pages/CreateTask";
import TaskDetails from "./pages/TaskDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/courses" element={<Courses />} />

          <Route
            path="/courses/:id"
            element={<PlaceholderPage title="Course Details" />}
          />

          {/* Tasks Pages */}
          <Route path="/tasks" element={<TaskList />} />

          <Route path="/tasks/create" element={<CreateTask />} />

          <Route path="/tasks/manage" element={<CreateTask />} />

          <Route path="/tasks/:id" element={<TaskDetails />} />

          <Route
            path="/settings"
            element={<PlaceholderPage title="Profile & Settings" />}
          />

          <Route
            path="*"
            element={<PlaceholderPage title="Page not found" />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
