
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Profile from "./pages/Profile";
import PlaceholderPage from "./pages/PlaceholderPage";
import TaskDetails from "./pages/TaskDetails";
import TaskList from "./pages/TaskList";
import CreateTask from "./pages/CreateTask";
import CourseDetails from "./pages/CourseDetails";
import CourseForm from "./pages/CourseForm";
import CreateAccount from "./pages/CreateAccount";
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <UserProvider>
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

            {/* Profile */}
            <Route path="/profile" element={<Profile />} />
            <Route path="/create-account" element={<CreateAccount />} />

            <Route
              path="*"
              element={<PlaceholderPage title="Page not found" />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
