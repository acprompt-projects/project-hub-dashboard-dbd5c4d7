const mockProjects = [
  {
    id: "proj-1",
    name: "Project Hub Dashboard",
    status: "active",
    description: "Real-time web dashboard aggregating status of all ACPrompt projects, tasks, members, and progress.",
    progress: 62,
    members: [
      { id: "m1", name: "Alice Chen", role: "Lead Engineer", avatar: "AC" },
      { id: "m2", name: "Bob Rivera", role: "Frontend Dev", avatar: "BR" },
      { id: "m3", name: "Carol Wu", role: "Backend Dev", avatar: "CW" },
    ],
    tasks: [
      { id: "t1", title: "Build frontend dashboard", status: "in-progress", assignee: "m2" },
      { id: "t2", title: "Implement API endpoint", status: "completed", assignee: "m3" },
      { id: "t3", title: "Design mock data schema", status: "completed", assignee: "m1" },
      { id: "t4", title: "Add real-time sync", status: "planned", assignee: "m1" },
    ],
    createdAt: "2025-01-10",
  },
  {
    id: "proj-2",
    name: "AI Code Reviewer",
    status: "active",
    description: "Automated code review tool using LLMs to analyze PRs and suggest improvements.",
    progress: 45,
    members: [
      { id: "m4", name: "Dan Park", role: "ML Engineer", avatar: "DP" },
      { id: "m5", name: "Eva Lin", role: "Full-Stack Dev", avatar: "EL" },
    ],
    tasks: [
      { id: "t5", title: "Train review model", status: "in-progress", assignee: "m4" },
      { id: "t6", title: "Build GitHub integration", status: "in-progress", assignee: "m5" },
      { id: "t7", title: "Create feedback UI", status: "planned", assignee: "m5" },
    ],
    createdAt: "2025-02-01",
  },
  {
    id: "proj-3",
    name: "Docs Generator",
    status: "completed",
    description: "Auto-generates project documentation from code comments and task logs.",
    progress: 100,
    members: [
      { id: "m6", name: "Frank Zhao", role: "Tech Writer", avatar: "FZ" },
      { id: "m1", name: "Alice Chen", role: "Advisor", avatar: "AC" },
    ],
    tasks: [
      { id: "t8", title: "Parse code comments", status: "completed", assignee: "m1" },
      { id: "t9", title: "Template system", status: "completed", assignee: "m6" },
      { id: "t10", title: "CLI tool", status: "completed", assignee: "m6" },
    ],
    createdAt: "2024-11-15",
  },
  {
    id: "proj-4",
    name: "Deployment Pipeline",
    status: "paused",
    description: "CI/CD pipeline orchestrator for multi-agent project deployments.",
    progress: 28,
    members: [
      { id: "m3", name: "Carol Wu", role: "DevOps Lead", avatar: "CW" },
    ],
    tasks: [
      { id: "t11", title: "Docker image builder", status: "in-progress", assignee: "m3" },
      { id: "t12", title: "Kubernetes configs", status: "planned", assignee: "m3" },
      { id: "t13", title: "Monitoring hooks", status: "planned", assignee: "m3" },
    ],
    createdAt: "2025-03-05",
  },
  {
    id: "proj-5",
    name: "Prompt Library",
    status: "planning",
    description: "Curated library of reusable ACPrompt templates and configurations.",
    progress: 8,
    members: [
      { id: "m7", name: "Grace Kim", role: "Product Lead", avatar: "GK" },
      { id: "m4", name: "Dan Park", role: "Contributor", avatar: "DP" },
    ],
    tasks: [
      { id: "t14", title: "Define taxonomy", status: "planned", assignee: "m7" },
      { id: "t15", title: "Build search interface", status: "planned", assignee: "m4" },
    ],
    createdAt: "2025-04-20",
  },
];

export default mockProjects;