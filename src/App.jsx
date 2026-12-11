
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import PlaceholderPage from "./pages/PlaceholderPage";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import CourseDetails from "./pages/CourseDetails";
import CourseForm from "./pages/CourseForm";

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

          {/* Courses */}
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/new" element={<CourseForm />} />
          <Route path="/courses/:id/edit" element={<CourseForm />} />
          <Route path="/courses/:id" element={<CourseDetails />} />

          {/* Tasks */}
          <Route path="/tasks" element={<TaskList />} />
          <Route path="/tasks/create" element={<CreateTask />} />
          <Route path="/tasks/manage" element={<CreateTask />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />

          {/* Profile and Settings */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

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
