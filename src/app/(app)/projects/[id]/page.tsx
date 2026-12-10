// import { getProject } from "@/server/services/projects";
// import { listStaff } from "@/server/services/staff";
// import { getSessionOrRedirect } from "@/server/session";
// import { StatusBadge } from "../../page";
// import { PhaseForm } from "./phase-form";
// import { ProjectForm } from "../project-form";
// import { AssignStaff } from "./assign-staff";
// import dayjs from "dayjs";

// export default async function ProjectDetailPage({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await params;
//   const { orgId } = await getSessionOrRedirect();
//   const [project, allStaff] = await Promise.all([getProject(orgId, id), listStaff(orgId)]);
//   const assignedIds = new Set(project.staff.map((s) => s.staffId));
//   const available = allStaff.filter((s) => !assignedIds.has(s.id));

//   return (
//     <div className="space-y-6">
//       <div className="flex items-start justify-between">
//         <div>
//           <h1 className="text-2xl font-semibold tracking-tight">{project.name}</h1>
//           <p className="mt-1 text-sm text-neutral-500">
//             {project.startDate ? dayjs(project.startDate).format("MMM D, YYYY") : "—"}
//             {" → "}
//             {project.endDate ? dayjs(project.endDate).format("MMM D, YYYY") : "—"}
//           </p>
//         </div>
//         <div className="flex items-center gap-2">
//           <StatusBadge status={project.status} />
//           <ProjectForm existing={project} />
//         </div>
//       </div>

//       {project.description && (
//         <p className="max-w-2xl text-sm text-neutral-600">{project.description}</p>
//       )}

//       <section className="rounded-2xl border border-neutral-200 bg-white shadow-sm">
//         <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
//           <h2 className="font-medium">Phases</h2>
//           <PhaseForm projectId={project.id} />
//         </div>
//         {project.phases.length === 0 ? (
//           <p className="p-5 text-sm text-neutral-500">No phases yet — break this project into steps.</p>
//         ) : (
//           <ul className="divide-y divide-neutral-100">
//             {project.phases.map((phase, i) => (
//               <li key={phase.id} className="flex items-center gap-4 px-5 py-3">
//                 <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-xs font-medium">
//                   {i + 1}
//                 </span>
//                 <div className="min-w-0 flex-1">
//                   <p className="text-sm font-medium">{phase.name}</p>
//                   {phase.description && <p className="truncate text-xs text-neutral-500">{phase.description}</p>}
//                 </div>
//                 <StatusBadge status={phase.status} />
//                 <PhaseForm projectId={project.id} existing={phase} />
//               </li>
//             ))}
//           </ul>
//         )}
//       </section>

//       <section className="rounded-2xl border border-neutral-200 bg-white shadow-sm">
//         <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
//           <h2 className="font-medium">Assigned staff</h2>
//           {available.length > 0 && <AssignStaff projectId={project.id} available={available.map((s) => ({ id: s.id, name: s.name }))} />}
//         </div>
//         {project.staff.length === 0 ? (
//           <p className="p-5 text-sm text-neutral-500">No staff assigned.</p>
//         ) : (
//           <ul className="divide-y divide-neutral-100">
//             {project.staff.map(({ staff }) => (
//               <li key={staff.id} className="flex items-center justify-between px-5 py-3">
//                 <div>
//                   <p className="text-sm font-medium">{staff.name}</p>
//                   <p className="text-xs text-neutral-500">{staff.role}</p>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </section>
//     </div>
//   );
// }