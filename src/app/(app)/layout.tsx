// src/app/(app)/layout.tsx
import { Suspense } from "react";
import { getSessionOrRedirect } from "@/server/session";
import { signOut } from "@/server/auth";
import { Toaster } from "sonner";
import { ThemeToggle } from "@/components/theme-toggle";
import { AppNavigation } from "@/components/app-navigation";
import { KalmioMark } from "@/components/kalmio-mark";

// This protected segment performs request-time session checks and may redirect.
export const instant = false;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<AppLoading />}>
      <AuthenticatedAppLayout>{children}</AuthenticatedAppLayout>
    </Suspense>
  );
}

async function AuthenticatedAppLayout({ children }: { children: React.ReactNode }) {
  const { user } = await getSessionOrRedirect();

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-border bg-sidebar max-sm:hidden">
        <div className="flex h-[76px] items-center gap-3 border-b border-sidebar-border px-6">
          <KalmioMark className="size-9 shrink-0 drop-shadow-sm" />
          <div>
            <span className="block text-base font-semibold tracking-tight">Kalmio</span>
            <span className="block text-[11px] text-muted-foreground">Your calm workspace</span>
          </div>
        </div>
        <p className="px-6 pb-2 pt-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Workspace</p>
        <AppNavigation />
        <div className="m-3 rounded-2xl border border-sidebar-border bg-card/70 p-3">
          <div className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
              {(user.name ?? user.email ?? "U").slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <form action={async () => { "use server"; await signOut(); }}>
            <button className="mt-3 w-full rounded-lg px-2 py-1.5 text-left text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground">
              Log out
            </button>
          </form>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-[76px] items-center justify-between border-b border-border bg-background/85 px-5 backdrop-blur sm:px-8">
          <div className="sm:hidden">
            <span className="flex items-center gap-2 font-semibold tracking-tight">
              <KalmioMark className="size-7 shrink-0" />
              kalmio
            </span>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">A little more clarity, every day.</p>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-xs text-muted-foreground sm:inline">Your workspace</span>
            <ThemeToggle />
          </div>
        </header>
        <div className="border-b border-border sm:hidden">
          <AppNavigation mobile />
        </div>
        <main className="mx-auto w-full max-w-[1440px] p-5 sm:p-8 lg:p-10">{children}</main>
      </div>
      <Toaster richColors position="top-right" />
    </div>
  );
}

function AppLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <p className="text-sm text-muted-foreground">Loading your workspace…</p>
    </div>
  );
}

// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Kalmio App",
//   description: "Created by Samvictor",
// };

// export default function RootLayout({ children }: LayoutProps<"/">) {
//   return (
//     <html
//       lang="en"
//       className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <body className="min-h-full flex flex-col">{children}</body>
//     </html>
//   );
// }





// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert h-5 w-[100px]"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, sam will edit the{" "}
//             <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
//               page.tsx
//             </code>{" "}
//             file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Sam is looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert h-[14px] w-4"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={14}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }





// @import "tailwindcss";

// :root {
//   --background: #ffffff;
//   --foreground: #171717;
// }

// @theme inline {
//   --color - background: var(--background);
//   --color - foreground: var(--foreground);
//   --font - sans: var(--font - geist - sans);
//   --font - mono: var(--font - geist - mono);
// }

// @media(prefers - color - scheme: dark) {
//   :root {
//     --background: #0a0a0a;
//     --foreground: #ededed;
//   }
// }

// body {
//   background: var(--background);
//   color: var(--foreground);
//   font - family: Arial, Helvetica, sans - serif;
// }
