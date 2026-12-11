import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import PlaceholderPage from "./pages/PlaceholderPage";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import CourseDetails from "./pages/CourseDetails";
import CourseForm from "./pages/CourseForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/courses" element={<Courses />} />
<Route path="/courses/new" element={<CourseForm />} />
<Route path="/courses/:id/edit" element={<CourseForm />} />
<Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/tasks" element={<PlaceholderPage title="Tasks" />} />
          <Route
            path="/tasks/:id"
            element={<PlaceholderPage title="Task Details" />}
          />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<PlaceholderPage title="Page not found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
