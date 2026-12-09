
import { useEffect, useState } from "react";
import { getUsers, addCourse, getCourses } from "./services/api";

function App() {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState("");

  useEffect(() => {
    getUsers().then(setUsers);
    getCourses().then(setCourses);
  }, []);

  const handleAddCourse = async () => {
    const selectedUser = users.find(
      (user) => user.id === selectedUserId
    );

    if (!selectedUser) return;

    const newCourse = {
      courseTitle: "React Advanced",
      code: "REACT201",
      instructor: "Ahmed Hassan",
      description: "Advanced React concepts",
      userId: selectedUser.id
    };

    await addCourse(newCourse);

    const updatedCourses = await getCourses();
    setCourses(updatedCourses);

    alert("Course added successfully!");
  };

  return (
    <div>
      <h1>Test Add Course</h1>

      <select
        value={selectedUserId}
        onChange={(e) => setSelectedUserId(e.target.value)}
      >
        <option value="">Select User</option>

        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.fullName}
          </option>
        ))}
      </select>

      <button onClick={handleAddCourse}>
        Add Course
      </button>

      <h2>Courses</h2>

      {courses.map((course) => (
        <p key={course.id}>
          {course.courseTitle} - User ID: {course.userId}
        </p>
      ))}
    </div>
  );
}

export default App;
