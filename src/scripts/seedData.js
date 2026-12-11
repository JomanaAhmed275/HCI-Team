
const USERS_API =
  "https://6b1968ff024dcaf4a4c23e9c.mockapi.io/api/v1/users";

const COURSES_API =
  "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/courses";

const TASKS_API =
  "https://6b19593c024dcaf4a4c22b33.mockapi.io/api/v1/tasks";

async function getData(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`GET failed: ${url} - ${response.status}`);
  }

  return response.json();
}

async function postData(url, data) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`POST failed: ${await response.text()}`);
  }

  return response.json();
}

async function seedData() {
  console.log("Loading existing data...");

  const [users, courses, tasks] = await Promise.all([
    getData(USERS_API),
    getData(COURSES_API),
    getData(TASKS_API),
  ]);

  console.log("Before adding:", {
    users: users.length,
    courses: courses.length,
    tasks: tasks.length,
  });

  const newUsers = [
    {
      fullName: "Omar Khaled",
      major: "Computer Science",
      university: "Menoufia University",
      email: "omar@example.com",
      avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      fullName: "Nour Hassan",
      major: "Information Systems",
      university: "Menoufia University",
      email: "nour@example.com",
      avatar: "https://randomuser.me/api/portraits/women/21.jpg",
    },
    {
      fullName: "Youssef Ali",
      major: "Computer Science",
      university: "Menoufia University",
      email: "youssef@example.com",
      avatar: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      fullName: "Salma Ahmed",
      major: "Information Technology",
      university: "Menoufia University",
      email: "salma@example.com",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
    },
    {
      fullName: "Malak Mohamed",
      major: "Computer Science",
      university: "Menoufia University",
      email: "malak@example.com",
      avatar: "https://randomuser.me/api/portraits/women/49.jpg",
    },
  ];

  const addedUsers = [];

  for (const user of newUsers) {
    let savedUser = users.find((item) => item.email === user.email);

    if (!savedUser) {
      savedUser = await postData(USERS_API, user);
      users.push(savedUser);
      console.log("User added:", savedUser.fullName);
    }

    addedUsers.push(savedUser);
  }

  const courseTemplates = [
    {
      courseTitle: "React Advanced",
      code: "REACT201",
      instructor: "Ahmed Hassan",
      description: "Explore advanced React concepts and reusable components.",
    },
    {
      courseTitle: "UI UX Design",
      code: "UIUX101",
      instructor: "Mona Ali",
      description: "Learn user interface and user experience design.",
    },
    {
      courseTitle: "Java Programming",
      code: "JAVA101",
      instructor: "Omar Samir",
      description: "Learn object oriented programming using Java.",
    },
    {
      courseTitle: "Database Fundamentals",
      code: "DB101",
      instructor: "Sara Mohamed",
      description: "Understand databases, SQL and data relationships.",
    },
    {
      courseTitle: "Python Essentials",
      code: "PY101",
      instructor: "Mahmoud Adel",
      description: "Learn Python programming from the fundamentals.",
    },
    {
      courseTitle: "Web Development",
      code: "WEB201",
      instructor: "Nour Ibrahim",
      description: "Build modern responsive websites.",
    },
    {
      courseTitle: "Software Engineering",
      code: "SE101",
      instructor: "Hany Mostafa",
      description: "Learn software development processes and practices.",
    },
    {
      courseTitle: "Data Structures",
      code: "DS101",
      instructor: "Amr Hassan",
      description: "Study common data structures and algorithms.",
    },
    {
      courseTitle: "Computer Networks",
      code: "NET101",
      instructor: "Khaled Tarek",
      description: "Understand networking fundamentals and protocols.",
    },
    {
      courseTitle: "JavaScript Advanced",
      code: "JS201",
      instructor: "Mariam Adel",
      description: "Practice modern JavaScript and asynchronous programming.",
    },
  ];

  const savedCourses = [];

  for (let i = 0; i < courseTemplates.length; i++) {
    const course = {
      ...courseTemplates[i],
      userId: addedUsers[Math.floor(i / 2)].id,
    };

    let savedCourse = courses.find(
      (item) => item.code === course.code
    );

    if (!savedCourse) {
      savedCourse = await postData(COURSES_API, course);
      courses.push(savedCourse);
      console.log(
        "Course added:",
        savedCourse.courseTitle,
        "User:",
        savedCourse.userId
      );
    }

    savedCourses.push(savedCourse);
  }

  const taskTemplates = [
    [
      {
        taskTitle: "Build Reusable React Components",
        description: "Create reusable components using props.",
        status: "completed",
        priority: "high",
        deadline: "2026-12-18",
      },
      {
        taskTitle: "Practice React Context",
        description: "Manage shared state using useContext.",
        status: "in-progress",
        priority: "medium",
        deadline: "2026-12-22",
      },
      {
        taskTitle: "Create React Router Pages",
        description: "Build multiple pages using React Router.",
        status: "pending",
        priority: "high",
        deadline: "2026-12-27",
      },
    ],
    [
      {
        taskTitle: "Create User Personas",
        description: "Identify target users and their needs.",
        status: "completed",
        priority: "medium",
        deadline: "2026-12-19",
      },
      {
        taskTitle: "Design Dashboard Wireframe",
        description: "Create a dashboard wireframe.",
        status: "in-progress",
        priority: "high",
        deadline: "2026-12-24",
      },
      {
        taskTitle: "Build UI Prototype",
        description: "Prepare an interactive design prototype.",
        status: "pending",
        priority: "medium",
        deadline: "2026-12-29",
      },
    ],
    [
      {
        taskTitle: "Practice Java Classes",
        description: "Create classes and objects in Java.",
        status: "completed",
        priority: "low",
        deadline: "2026-12-20",
      },
      {
        taskTitle: "Apply Inheritance",
        description: "Practice inheritance and polymorphism.",
        status: "in-progress",
        priority: "medium",
        deadline: "2026-12-25",
      },
      {
        taskTitle: "Build Java Mini Project",
        description: "Create a small object oriented project.",
        status: "pending",
        priority: "high",
        deadline: "2027-01-03",
      },
    ],
    [
      {
        taskTitle: "Create Database Tables",
        description: "Design tables and define relationships.",
        status: "completed",
        priority: "high",
        deadline: "2026-12-21",
      },
      {
        taskTitle: "Practice SQL Queries",
        description: "Write SELECT and JOIN queries.",
        status: "in-progress",
        priority: "medium",
        deadline: "2026-12-26",
      },
      {
        taskTitle: "Database Mini Assignment",
        description: "Create a small database project.",
        status: "pending",
        priority: "medium",
        deadline: "2027-01-04",
      },
    ],
    [
      {
        taskTitle: "Python Variables and Loops",
        description: "Practice variables, conditions and loops.",
        status: "completed",
        priority: "low",
        deadline: "2026-12-22",
      },
      {
        taskTitle: "Python Functions",
        description: "Write reusable Python functions.",
        status: "in-progress",
        priority: "medium",
        deadline: "2026-12-28",
      },
      {
        taskTitle: "Build Python Application",
        description: "Create a small Python application.",
        status: "pending",
        priority: "high",
        deadline: "2027-01-05",
      },
    ],
    [
      {
        taskTitle: "Build Responsive Layout",
        description: "Create a responsive page using CSS.",
        status: "completed",
        priority: "medium",
        deadline: "2026-12-23",
      },
      {
        taskTitle: "Practice Flexbox and Grid",
        description: "Create layouts using Flexbox and Grid.",
        status: "in-progress",
        priority: "high",
        deadline: "2026-12-30",
      },
      {
        taskTitle: "Website Development Task",
        description: "Build a complete responsive website.",
        status: "pending",
        priority: "high",
        deadline: "2027-01-06",
      },
    ],
    [
      {
        taskTitle: "Write Software Requirements",
        description: "Identify functional requirements.",
        status: "completed",
        priority: "medium",
        deadline: "2026-12-24",
      },
      {
        taskTitle: "Create UML Diagrams",
        description: "Prepare use case and class diagrams.",
        status: "in-progress",
        priority: "high",
        deadline: "2026-12-31",
      },
      {
        taskTitle: "Prepare Project Documentation",
        description: "Write project technical documentation.",
        status: "pending",
        priority: "medium",
        deadline: "2027-01-07",
      },
    ],
    [
      {
        taskTitle: "Study Linked Lists",
        description: "Implement singly and doubly linked lists.",
        status: "completed",
        priority: "medium",
        deadline: "2026-12-25",
      },
      {
        taskTitle: "Practice Sorting Algorithms",
        description: "Implement common sorting algorithms.",
        status: "in-progress",
        priority: "high",
        deadline: "2027-01-01",
      },
      {
        taskTitle: "Solve Algorithm Problems",
        description: "Solve practical data structure problems.",
        status: "pending",
        priority: "medium",
        deadline: "2027-01-08",
      },
    ],
    [
      {
        taskTitle: "Understand Network Models",
        description: "Study OSI and TCP IP models.",
        status: "completed",
        priority: "low",
        deadline: "2026-12-26",
      },
      {
        taskTitle: "Practice IP Addressing",
        description: "Solve subnetting exercises.",
        status: "in-progress",
        priority: "medium",
        deadline: "2027-01-02",
      },
      {
        taskTitle: "Network Fundamentals Quiz",
        description: "Complete the networking practice quiz.",
        status: "pending",
        priority: "high",
        deadline: "2027-01-09",
      },
    ],
    [
      {
        taskTitle: "Practice JavaScript Promises",
        description: "Work with promises and async await.",
        status: "completed",
        priority: "medium",
        deadline: "2026-12-27",
      },
      {
        taskTitle: "Fetch Data from API",
        description: "Retrieve and display data using fetch.",
        status: "in-progress",
        priority: "high",
        deadline: "2027-01-03",
      },
      {
        taskTitle: "Build API Based Application",
        description: "Create an application that consumes an API.",
        status: "pending",
        priority: "high",
        deadline: "2027-01-10",
      },
    ],
  ];

  let addedTasksCount = 0;

  for (let i = 0; i < savedCourses.length; i++) {
    const course = savedCourses[i];
    const user = addedUsers[Math.floor(i / 2)];

    for (const task of taskTemplates[i]) {
      const taskData = {
        ...task,
        courseId: course.id,
        userId: user.id,
      };

      const existingTask = tasks.find(
        (item) => item.taskTitle === taskData.taskTitle
      );

      if (!existingTask) {
        const savedTask = await postData(TASKS_API, taskData);
        tasks.push(savedTask);
        addedTasksCount++;

        console.log(
          "Task added:",
          savedTask.taskTitle,
          "Course:",
          savedTask.courseId,
          "User:",
          savedTask.userId
        );
      }
    }
  }

  const [finalUsers, finalCourses, finalTasks] = await Promise.all([
    getData(USERS_API),
    getData(COURSES_API),
    getData(TASKS_API),
  ]);

  console.log("\nFINAL DATABASE COUNTS");
  console.log({
    users: finalUsers.length,
    courses: finalCourses.length,
    tasks: finalTasks.length,
  });

  console.log("\nNew tasks added:", addedTasksCount);
  console.log("Seeding completed!");
}

seedData().catch((error) => {
  console.error("Seeding failed:", error);
});
