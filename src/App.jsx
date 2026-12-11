
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import PlaceholderPage from "./pages/PlaceholderPage";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import TaskDetails from "./pages/TaskDetails";
import { UserProvider } from "./context/UserContext";
import CreateAccount from "./pages/CreateAccount";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route
              path="/courses/:id"
              element={<PlaceholderPage title="Course Details" />}
            />
            <Route path="/tasks" element={<PlaceholderPage title="Tasks" />} />
            <Route path="/tasks/:id" element={<TaskDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<PlaceholderPage title="Page not found" />} />
            <Route path="/create-account" element={<CreateAccount />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
