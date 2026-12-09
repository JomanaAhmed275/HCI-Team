
import { addCourse } from "../services/api";

export const handleAddCourse = async (selectedUser) => {
  const newCourse = {
    courseTitle: "React Advanced",
    code: "REACT201",
    instructor: "Ahmed Hassan",
    description: "Advanced React concepts",
    userId: selectedUser.id
  };

  const result = await addCourse(newCourse);

  return result;
};
