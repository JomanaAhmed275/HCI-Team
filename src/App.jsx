import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import PlaceholderPage from "./pages/PlaceholderPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          {/* Person 2 will replace this placeholder with CourseDetails. */}
          <Route
            path="/courses/:id"
            element={<PlaceholderPage title="Course Details" />}
          />
          {/* Other team members can replace these placeholders with their pages. */}
          <Route path="/tasks" element={<PlaceholderPage title="Tasks" />} />
          <Route path="/tasks/:id" element={<PlaceholderPage title="Task Details" />} />
          <Route path="/settings" element={<PlaceholderPage title="Profile & Settings" />} />
          <Route path="*" element={<PlaceholderPage title="Page not found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
