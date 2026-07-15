import { useState, useMemo } from "react";
import mockProjects from "./data/mockData";

const STATUS_CONFIG = {
  active:    { bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-500", label: "Active" },
  paused:    { bg: "bg-amber-100",   text: "text-amber-700",   dot: "bg-amber-500",   label: "Paused" },
  completed: { bg: "bg-violet-100",  text: "text-violet-700",  dot: "bg-violet-500",  label: "Completed" },
  planning:  { bg: "bg-slate-100",   text: "text-slate-600",   dot: "bg-slate-400",   label: "Planning" },
};

const TASK_STATUS_ICON = {
  completed:   { icon: "✓", cls: "text-emerald-600" },
  "in-progress": { icon: "◈", cls: "text-blue-600" },
  planned:     { icon: "○", cls: "text-slate-400" },
};

function StatusBadge({ status }) {
  const c = STATUS_CONFIG[status] || STATUS_CONFIG.planning;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${c.bg} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

function ProgressBar({ value }) {
  const color = value >= 100 ? "bg-violet-500" : value >= 60 ? "bg-emerald-500" : value >= 30 ? "bg-blue-500" : "bg-slate-400";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs text-slate-500 font-medium w-8">{value}%</span>
    </div>
  );
}

function Sidebar({ navItems, activeNav, onNav, collapsed, onToggle }) {
  return (
    <aside className={`${collapsed ? "w-16" : "w-56"} bg-slate-900 text-slate-100 flex flex-col transition-all duration-200 shrink-0`}>
      <div className="p-4 flex items-center justify-between border-b border-slate-700">
        {!collapsed && <span className="font-bold text-lg tracking-tight">ProjectHub</span>}
        <button onClick={onToggle} className="text-slate-400 hover:text-white p-1 rounded">
          {collapsed ? "→" : "←"}
        </button>
      </div>
      <nav className="flex-1 py-2">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => onNav(item.key)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
              activeNav === item.key
                ? "bg-slate-700 text-white"
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            }`}
          >
            <span className="text-base">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>
      <div className="p-3 border-t border-slate-700 text-xs text-slate-500 text-center">
        {!collapsed && "ACPrompt v1.0"}
      </div>
    </aside>
  );
}

function ProjectCard({ project, onSelect }) {
  return (
    <div
      onClick={() => onSelect(project.id)}
      className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md hover:border-slate-300 cursor-pointer transition-shadow"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-slate-800 text-sm leading-snug">{project.name}</h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="text-xs text-slate-500 mb-3 line-clamp-2">{project.description}</p>
      <ProgressBar value={project.progress} />
      <div className="mt-3 flex items-center justify-between">
        <div className="flex -space-x-1">
          {project.members.slice(0, 3).map((m) => (
            <span key={m.id} className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white text-xs flex items-center justify-center font-medium text-slate-600">
              {m.avatar}
            </span>
          ))}
          {project.members.length > 3 && (
            <span className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white text-xs flex items-center justify-center text-slate-500">
              +{project.members.length - 3}
            </span>
          )}
        </div>
        <span className="text-xs text-slate-400">{project.tasks.length} tasks</span>
      </div>
    </div>
  );
}

function ProjectDetail({ project, onBack }) {
  const taskCounts = useMemo(() => {
    const counts = { completed: 0, "in-progress": 0, planned: 0 };
    project.tasks.forEach((t) => { counts[t.status] = (counts[t.status] || 0) + 1; });
    return counts;
  }, [project.tasks]);

  return (
    <div className="p-6 max-w-3xl">
      <button onClick={onBack} className="text-sm text-slate-500 hover:text-slate-800 mb-4 flex items-center gap-1">
        ← Back to projects
      </button>
      <div className="flex items-center gap-3 mb-2">
        <h2 className="text-xl font-bold text-slate-800">{project.name}</h2>
        <StatusBadge status={project.status} />
      </div>
      <p className="text-sm text-slate-500 mb-4">{project.description}</p>
      <ProgressBar value={project.progress} />
      <div className="mt-6 grid grid-cols-3 gap-3">
        {Object.entries(taskCounts).map(([key, val]) => (
          <div key={key} className="bg-slate-50 rounded-lg p-3 text-center">
            <span className={`text-lg font-bold ${TASK_STATUS_ICON[key]?.cls || "text-slate-600"}`}>{val}</span>
            <p className="text-xs text-slate-500 mt-1 capitalize">{key.replace("-", " ")}</p>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <h3 className="font-semibold text-slate-700 text-sm mb-3">Tasks</h3>
        <ul className="space-y-2">
          {project.tasks.map((t) => {
            const si = TASK_STATUS_ICON[t.status] || TASK_STATUS_ICON.planned;
            const member = project.members.find((m) => m.id === t.assignee);
            return (
              <li key={t.id} className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2">
                <span className={`${si.cls} text-sm`}>{si.icon}</span>
                <span className="text-sm text-slate-700 flex-1">{t.title}</span>
                {member && <span className="text-xs text-slate-400">{member.name}</span>}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="mt-6">
        <h3 className="font-semibold text-slate-700 text-sm mb-3">Members</h3>
        <div className="flex flex-wrap gap-3">
          {project.members.map((m) => (
            <div key={m.id} className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2">
              <span className="w-8 h-8 rounded-full bg-slate-200 text-xs flex items-center justify-center font-medium text-slate-600">{m.avatar}</span>
              <div>
                <p className="text-sm font-medium text-slate-700">{m.name}</p>
                <p className="text-xs text-slate-400">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("projects");
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const navItems = [
    { key: "projects", icon: "▣", label: "Projects" },
    { key: "tasks",    icon: "☑", label: "Tasks" },
    { key: "members",  icon: "👤", label: "Members" },
    { key: "settings", icon: "⚙", label: "Settings" },
  ];

  const filtered = useMemo(() => {
    return mockProjects.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [search, statusFilter]);

  if (selectedProject) {
    const proj = mockProjects.find((p) => p.id === selectedProject);
    if (!proj) { setSelectedProject(null); return null; }
    return (
      <div className="flex h-screen bg-slate-50">
        <Sidebar navItems={navItems} activeNav={activeNav} onNav={setActiveNav} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
        <main className="flex-1 overflow-auto">
          <ProjectDetail project={proj} onBack={() => setSelectedProject(null)} />
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar navItems={navItems} activeNav={activeNav} onNav={setActiveNav} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-slate-800">Projects</h1>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Search projects…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
                <option value="planning">Planning</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <ProjectCard key={p.id} project={p} onSelect={setSelectedProject} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-400 text-sm">No projects match your filters.</div>
          )}
        </div>
      </main>
    </div>
  );
}