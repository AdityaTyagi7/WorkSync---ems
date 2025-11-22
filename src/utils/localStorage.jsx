const employees = [
  {
    "id": 1,
    "firstname": "Aarav",
    "email": "e@e.com",
    "password": "123",
    "tasks": [
      {
        "title": "Update Client Report",
        "description": "Prepare and update the client progress report for Q4.",
        "date": "2025-11-05",
        "category": "Reporting",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team Meeting",
        "description": "Attend the weekly team sync-up meeting.",
        "date": "2025-11-06",
        "category": "Meeting",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix UI Bugs",
        "description": "Resolve UI alignment issues reported on the dashboard.",
        "date": "2025-11-04",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ],
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 2,
    "firstname": "Vihaan",
    "email": "employee2@company.com",
    "password": "123",
    "tasks": [
      {
        "title": "Database Backup",
        "description": "Take a full backup of the production database.",
        "date": "2025-11-03",
        "category": "Maintenance",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Deploy Feature Update",
        "description": "Push the new analytics feature to staging environment.",
        "date": "2025-11-05",
        "category": "Deployment",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Security Audit",
        "description": "Perform internal security checks for API endpoints.",
        "date": "2025-11-07",
        "category": "Audit",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix Login Bug",
        "description": "Resolve issue with users unable to reset passwords.",
        "date": "2025-11-04",
        "category": "Bug Fix",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ],
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 3,
    "firstname": "Isha",
    "email": "employee3@company.com",
    "password": "123",
    "tasks": [
      {
        "title": "Code Review",
        "description": "Review code submitted by team members for sprint 12.",
        "date": "2025-11-05",
        "category": "Development",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Optimize Queries",
        "description": "Improve performance of slow SQL queries.",
        "date": "2025-11-03",
        "category": "Database",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Prepare Presentation",
        "description": "Create slides for the upcoming client demo.",
        "date": "2025-11-06",
        "category": "Presentation",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Unit Testing",
        "description": "Write test cases for new API routes.",
        "date": "2025-11-04",
        "category": "Testing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ],
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 2,
      "failed": 0
    }
  },
  {
    "id": 4,
    "firstname": "Rohan",
    "email": "employee4@company.com",
    "password": "123",
    "tasks": [
      {
        "title": "Design Landing Page",
        "description": "Create a new landing page for the marketing campaign.",
        "date": "2025-11-05",
        "category": "Design",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix CSS Issues",
        "description": "Resolve spacing and font issues across mobile layouts.",
        "date": "2025-11-03",
        "category": "Frontend",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Create Icons",
        "description": "Design a new set of icons for dashboard navigation.",
        "date": "2025-11-07",
        "category": "Design",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ],
    "taskNumbers": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 5,
    "firstname": "Priya",
    "email": "employee5@company.com",
    "password": "123",
    "tasks": [
      {
        "title": "Data Cleanup",
        "description": "Remove duplicate entries from the customer database.",
        "date": "2025-11-04",
        "category": "Database",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Prepare Report",
        "description": "Compile weekly analytics report for management review.",
        "date": "2025-11-06",
        "category": "Analytics",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "System Upgrade",
        "description": "Assist IT team in upgrading internal systems.",
        "date": "2025-11-07",
        "category": "Maintenance",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Training Session",
        "description": "Attend training on new project management tools.",
        "date": "2025-11-08",
        "category": "Training",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ],
    "taskNumbers": {
      "active": 3,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  }
];

const admin = [
  {
    "id": 1,
    "firstname": "Ananya",
    "email": "admin@company.com",
    "password": "123"
  }
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  return { employees, admin };
};
