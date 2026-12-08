const admin = {
  id: 1,
  email: "admin@example.com",
  password: "123"
};

const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      completed: 1,
      failed: 1,
      newTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Report",
        taskDescription: "Prepare monthly sales report",
        taskDate: "2026-03-10",
        category: "Reports"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Team Meeting",
        taskDescription: "Attend weekly team meeting",
        taskDate: "2026-03-08",
        category: "Meeting"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Client Call",
        taskDescription: "Discuss requirements with client",
        taskDate: "2026-03-07",
        category: "Communication"
      }
    ]
  },

  {
    id: 2,
    firstName: "Vihaan",
    email: "employee2@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      completed: 1,
      failed: 1,
      newTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Landing Page",
        taskDescription: "Create UI for landing page",
        taskDate: "2026-03-12",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve responsive navbar issue",
        taskDate: "2026-03-09",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Connect frontend with backend API",
        taskDate: "2026-03-06",
        category: "Development"
      }
    ]
  },

  {
    id: 3,
    firstName: "Arjun",
    email: "employee3@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      completed: 1,
      failed: 1,
      newTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Database Backup",
        taskDescription: "Backup production database",
        taskDate: "2026-03-11",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Optimize Queries",
        taskDescription: "Improve slow SQL queries",
        taskDate: "2026-03-08",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Server Monitoring",
        taskDescription: "Monitor server performance",
        taskDate: "2026-03-05",
        category: "DevOps"
      }
    ]
  },

  {
    id: 4,
    firstName: "Kabir",
    email: "employee4@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      completed: 1,
      failed: 1,
      newTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Write Blog",
        taskDescription: "Write tech blog for company website",
        taskDate: "2026-03-13",
        category: "Content"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "SEO Optimization",
        taskDescription: "Improve SEO for homepage",
        taskDate: "2026-03-09",
        category: "Marketing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Ad Campaign",
        taskDescription: "Launch Google Ads campaign",
        taskDate: "2026-03-04",
        category: "Marketing"
      }
    ]
  },

  {
    id: 5,
    firstName: "Rohan",
    email: "employee5@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      completed: 1,
      failed: 1,
      newTask: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Testing Module",
        taskDescription: "Test authentication module",
        taskDate: "2026-03-14",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Bug Report",
        taskDescription: "Document bugs in tracking system",
        taskDate: "2026-03-09",
        category: "QA"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Automation Script",
        taskDescription: "Write test automation script",
        taskDate: "2026-03-03",
        category: "QA"
      }
    ]
  }
];

export const setLocalStorage=()=>{
    localStorage.setItem('employees',  JSON.stringify(employees));
     localStorage.setItem('admin',  JSON.stringify(admin));
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'));
    const admin = JSON.parse(localStorage.getItem('admin'));
    return { employees, admin };
   
}