import { useMemo, useState } from 'react'

const navigation = [
  { label: 'Dashboard', icon: 'dashboard' },
  { label: 'Projects', icon: 'folder' },
  { label: 'Tasks', icon: 'tasks' },
  { label: 'Team', icon: 'team' },
  { label: 'Reports', icon: 'reports' },
  { label: 'Settings', icon: 'settings' },
]

const tasks = [
  { name: 'Review AI annotations', project: 'Image Labeling', assignee: 'RK', status: 'Completed' },
  { name: 'Validate dataset', project: 'Speech to Text', assignee: 'SP', status: 'In Progress' },
  { name: 'Update evaluation script', project: 'Model QA', assignee: 'AK', status: 'Pending' },
  { name: 'Prepare QBR report', project: 'DC Reporting', assignee: 'MC', status: 'In Progress' },
  { name: 'Sync log DB to datalake', project: 'Data Pipeline', assignee: 'NK', status: 'Pending' },
]

const projects = [
  { name: 'Image Labeling', members: 6, color: 'bg-violet-100 text-violet-600', icon: 'image', status: 'Active' },
  { name: 'Speech to Text', members: 4, color: 'bg-sky-100 text-sky-600', icon: 'audio', status: 'Active' },
  { name: 'Model QA', members: 5, color: 'bg-rose-100 text-rose-600', icon: 'chart', status: 'On Hold' },
  { name: 'DC Reporting', members: 3, color: 'bg-emerald-100 text-emerald-600', icon: 'reports', status: 'Active' },
  { name: 'Data Pipeline', members: 7, color: 'bg-cyan-100 text-cyan-600', icon: 'tasks', status: 'Active' },
]

function Icon({ name, size = 18, className = '' }) {
  const shared = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  const shapes = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    folder: <><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" /><path d="M3 10h18" /></>,
    tasks: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="m8 9 1.5 1.5L12 8M14 9h2M8 15h8" /></>,
    team: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    reports: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    chevron: <path d="m7 10 5 5 5-5" />,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2.5 2 1-2 1L19 21l-1-2.5-2-1 2-1 1-2.5Z" /></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></>,
    audio: <><path d="M2 10v4M6 6v12M10 3v18M14 7v10M18 5v14M22 9v6" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...shared}
    >
      {shapes[name]}
    </svg>
  )
}

function StatusBadge({ status }) {
  const styles = {
    Completed: 'bg-emerald-50 text-emerald-700',
    'In Progress': 'bg-sky-50 text-sky-700',
    Pending: 'bg-amber-50 text-amber-700',
    Active: 'bg-emerald-50 text-emerald-700',
    'On Hold': 'bg-amber-50 text-amber-700',
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

function App() {
  const [search, setSearch] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return tasks
    return tasks.filter((task) =>
      `${task.name} ${task.project} ${task.assignee} ${task.status}`.toLowerCase().includes(query),
    )
  }, [search])

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[248px] flex-col bg-[#101b36] text-slate-300 lg:flex">
        <a href="#" className="flex h-[84px] items-center gap-3 px-7 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-950/30">
            <Icon name="spark" size={20} />
          </span>
          <span className="text-[17px] font-bold tracking-tight">PulseWorks <span className="text-blue-400">AI</span></span>
        </a>

        <div className="px-4 pt-5">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">Workspace</p>
          <nav className="space-y-1">
            {navigation.map((item, index) => (
              <a
                key={item.label}
                href="#"
                aria-current={index === 0 ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-medium transition ${
                  index === 0
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/25'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon name={item.icon} size={18} />
                {item.label}
                {item.label === 'Tasks' && <span className="ml-auto rounded-md bg-white/10 px-2 py-0.5 text-[10px]">8</span>}
              </a>
            ))}
          </nav>
        </div>

        <div className="mx-5 mt-auto mb-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-200">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
              <Icon name="spark" size={15} />
            </span>
            AI workspace
          </div>
          <p className="text-[11px] leading-5 text-slate-400">Your team is making great progress this week.</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-700">
            <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-blue-500 to-violet-400" />
          </div>
          <p className="mt-2 text-[10px] text-slate-500">72% of weekly goals complete</p>
        </div>
        <button className="flex items-center gap-3 border-t border-white/10 px-6 py-4 text-left hover:bg-white/5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-violet-500 text-xs font-bold text-white">P</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-semibold text-white">Poonthalir</span>
            <span className="block truncate text-[10px] text-slate-500">Workspace admin</span>
          </span>
          <Icon name="chevron" size={15} className="text-slate-500" />
        </button>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-7 lg:px-9">
          <div className="flex min-w-0 items-center gap-3">
            <button
              aria-label="Toggle navigation"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 lg:hidden"
            >
              <Icon name="menu" />
            </button>
            <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
              <span className="font-medium text-slate-600">Workspace</span>
              <span>/</span>
              <span>Overview</span>
            </div>
            <span className="font-bold text-slate-800 sm:hidden">PulseWorks <span className="text-blue-600">AI</span></span>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <label className="hidden h-10 w-[250px] items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-slate-400 focus-within:border-blue-300 focus-within:bg-white md:flex">
              <Icon name="search" size={17} />
              <input
                aria-label="Search tasks"
                className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
                placeholder="Search projects, tasks, or team..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px]">⌘ K</kbd>
            </label>
            <button aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100">
              <Icon name="bell" size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-rose-500" />
            </button>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700 lg:hidden">P</span>
          </div>
        </header>

        {mobileMenuOpen && (
          <nav className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
            {navigation.map((item, index) => (
              <a
                key={item.label}
                href="#"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                  index === 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Icon name={item.icon} size={15} />
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9 lg:px-9">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.13em] text-blue-600">Wednesday, November 25</p>
              <h1 className="text-[26px] font-bold tracking-tight text-slate-900 sm:text-[30px]">
                Welcome back, Poonthalir <span className="inline-block origin-bottom-right animate-[wave_1.8s_ease-in-out_infinite]">👋</span>
              </h1>
              <p className="mt-1.5 text-sm text-slate-500">Here&apos;s what&apos;s happening at PulseWorks AI today.</p>
            </div>
            <button className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-600 shadow-sm sm:flex">
              <Icon name="clock" size={15} />
              This week
              <Icon name="chevron" size={14} />
            </button>
          </div>

          <section aria-label="Workspace statistics" className="mb-7 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[
              { label: 'Total Projects', value: '24', change: '+12%', icon: 'folder', tone: 'bg-indigo-50 text-indigo-600' },
              { label: 'Total Tasks', value: '1,248', change: '+8.2%', icon: 'tasks', tone: 'bg-sky-50 text-sky-600' },
              { label: 'Active Members', value: '18', change: '+2 new', icon: 'team', tone: 'bg-emerald-50 text-emerald-600' },
              { label: 'Pending Tasks', value: '96', change: '12 due today', icon: 'clock', tone: 'bg-amber-50 text-amber-600' },
            ].map((stat) => (
              <article key={stat.label} className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-5">
                <div className="flex items-start justify-between">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.tone}`}>
                    <Icon name={stat.icon} size={19} />
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">{stat.change}</span>
                </div>
                <p className="mt-4 text-xs font-medium text-slate-500">{stat.label}</p>
                <p className="mt-0.5 text-[26px] font-bold tracking-tight text-slate-900">{stat.value}</p>
              </article>
            ))}
          </section>

          <section className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.85fr)]">
            <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Recent Tasks</h2>
                  <p className="mt-1 text-[11px] text-slate-400">Keep track of your team&apos;s latest work</p>
                </div>
                <button className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700">
                  View all <Icon name="arrow" size={14} />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[610px] text-left">
                  <thead>
                    <tr className="bg-slate-50/70 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <th className="px-5 py-3 font-semibold sm:px-6">Task</th>
                      <th className="px-3 py-3 font-semibold">Project</th>
                      <th className="px-3 py-3 font-semibold">Assignee</th>
                      <th className="px-5 py-3 text-right font-semibold sm:px-6">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredTasks.map((task) => (
                      <tr key={task.name} className="transition hover:bg-slate-50/70">
                        <td className="px-5 py-3.5 sm:px-6">
                          <div className="flex items-center gap-2.5">
                            <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              task.status === 'Completed' ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300'
                            }`}>
                              {task.status === 'Completed' && <Icon name="check" size={11} />}
                            </span>
                            <span className="whitespace-nowrap text-xs font-medium text-slate-700">{task.name}</span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-3.5 text-xs text-slate-500">{task.project}</td>
                        <td className="px-3 py-3.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[10px] font-semibold text-slate-600">{task.assignee}</span>
                        </td>
                        <td className="px-5 py-3.5 text-right sm:px-6"><StatusBadge status={task.status} /></td>
                      </tr>
                    ))}
                    {filteredTasks.length === 0 && (
                      <tr>
                        <td colSpan="4" className="px-6 py-10 text-center text-xs text-slate-500">No tasks match “{search}”.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3.5 text-[11px] text-slate-400 sm:px-6">
                <span>Showing {filteredTasks.length} of 1,248 tasks</span>
                <button className="flex items-center gap-1 font-semibold text-slate-500 hover:text-blue-600"><Icon name="plus" size={14} /> Add task</button>
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Active Projects</h2>
                  <p className="mt-1 text-[11px] text-slate-400">A quick look at what&apos;s in motion</p>
                </div>
                <button className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700">
                  View all <Icon name="arrow" size={14} />
                </button>
              </div>
              <div className="divide-y divide-slate-100 px-5 sm:px-6">
                {projects.map((project) => (
                  <div key={project.name} className="flex items-center gap-3 py-3.5">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${project.color}`}>
                      <Icon name={project.icon} size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-slate-700">{project.name}</p>
                      <p className="mt-1 text-[10px] text-slate-400">{project.members} members</p>
                    </div>
                    <StatusBadge status={project.status} />
                  </div>
                ))}
              </div>
              <button className="m-4 flex w-[calc(100%-2rem)] items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 py-2.5 text-xs font-semibold text-slate-500 transition hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-600">
                <Icon name="plus" size={15} /> Create a project
              </button>
            </article>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
