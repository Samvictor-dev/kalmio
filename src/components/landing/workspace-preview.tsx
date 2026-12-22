const workspaceStats = [
  { label: "Projects", value: "08", tone: "bg-[#f3f5ef]" },
  { label: "Team members", value: "24", tone: "bg-[#f5f1eb]" },
  { label: "In progress", value: "05", tone: "bg-[#eef2f5]" },
];

const previewProjects = [
  {
    name: "Brand refresh",
    detail: "Design · 6 phases",
    progress: "w-[72%]",
    color: "bg-[#729174]",
    initials: "D",
    badge: "bg-[#e6eee4] text-[#4f7053]",
  },
  {
    name: "Client portal",
    detail: "Product · 4 phases",
    progress: "w-[48%]",
    color: "bg-[#c39b72]",
    initials: "P",
    badge: "bg-[#f3eae0] text-[#8f6e4c]",
  },
  {
    name: "Q4 planning",
    detail: "Operations · 3 phases",
    progress: "w-[86%]",
    color: "bg-[#8793af]",
    initials: "O",
    badge: "bg-[#e9ebf2] text-[#626e8a]",
  },
];

export function WorkspacePreview() {
  return (
    <div className="landing-preview-float relative mx-auto w-full max-w-[570px] lg:mr-0">
      <div className="landing-preview-glow absolute -right-8 -top-10 size-44 rounded-full bg-[var(--landing-preview-glow-sage)] blur-3xl sm:-right-12 sm:-top-14 sm:size-64" />
      <div className="landing-preview-glow landing-preview-glow-delay absolute -bottom-12 -left-10 size-40 rounded-full bg-[var(--landing-preview-glow-sand)] blur-3xl sm:size-56" />
      <div className="relative rotate-[-1.5deg] rounded-[26px] border border-[#e7e8e1] bg-white p-3 shadow-[0_28px_90px_rgba(44,59,48,0.12)] sm:p-5">
        <div className="flex items-center justify-between border-b border-[#eff0eb] px-2 pb-4 sm:px-3">
          <div>
            <p className="text-[11px] font-medium text-[#919a92]">YOUR WORKSPACE</p>
            <p className="mt-1 text-sm font-semibold">Monday, 14 October</p>
          </div>
          <div className="flex size-9 items-center justify-center rounded-full bg-[#e7eee5] text-xs font-semibold text-[#41614b]">
            JD
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5 py-4 sm:gap-3 sm:py-5">
          {workspaceStats.map((stat) => (
            <div key={stat.label} className={`rounded-2xl ${stat.tone} p-3 sm:p-4`}>
              <p className="text-[10px] text-[#818a81] sm:text-xs">{stat.label}</p>
              <p className="mt-1 text-xl font-semibold tracking-tight sm:mt-2 sm:text-2xl">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-[#eff0eb] p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Your projects</p>
              <p className="mt-0.5 text-xs text-[#8a938c]">A little progress, every day</p>
            </div>
            <span className="rounded-full bg-[#f2f4ef] px-3 py-1.5 text-[10px] font-medium text-[#687b67]">
              This month
            </span>
          </div>
          <div className="space-y-4">
            {previewProjects.map((project) => (
              <div key={project.name} className="flex items-center gap-3">
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-xs font-semibold ${project.badge}`}>
                  {project.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs font-semibold sm:text-sm">{project.name}</p>
                    <span className="text-[10px] text-[#8a938c]">Active</span>
                  </div>
                  <p className="mt-0.5 text-[10px] text-[#929a93]">{project.detail}</p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#f0f1ed]">
                    <div className={`h-full rounded-full ${project.progress} ${project.color}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-primary px-4 py-3.5 text-primary-foreground sm:px-5">
          <div>
            <p className="text-xs font-medium text-primary-foreground/70">A good week starts here</p>
            <p className="mt-0.5 text-sm font-semibold">Everything in its place.</p>
          </div>
          <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-primary-foreground/10">
            ↗
          </span>
        </div>
      </div>
      <div className="absolute -right-3 top-1/4 hidden items-center gap-2 rounded-2xl border border-[#e9ebe5] bg-white px-4 py-3 shadow-lg sm:flex">
        <span className="flex size-8 items-center justify-center rounded-full bg-[#e8f0e5] text-sm text-[#5b795c]">
          ✓
        </span>
        <div>
          <p className="text-xs font-semibold">Nice momentum</p>
          <p className="text-[10px] text-[#929a93]">3 phases completed</p>
        </div>
      </div>
    </div>
  );
}
