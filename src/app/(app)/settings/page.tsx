import { notFound } from "next/navigation";
import { PageHeading } from "@/components/page-heading";
import { Card, CardHeader } from "@/components/ui/card";
import { signOut } from "@/server/auth";
import { getSessionOrRedirect } from "@/server/session";
import { prisma } from "@/server/db";
import { SignOutConfirmation } from "./sign-out-confirmation";

export const instant = false;

export default async function SettingsPage() {
  const { orgId, user } = await getSessionOrRedirect();
  const organisation = await prisma.organisation.findUnique({
    where: { id: orgId },
    select: { name: true, createdAt: true },
  });

  if (!organisation) notFound();

  async function signOutAction() {
    "use server";
    await signOut();
  }

  return (
    <div className="space-y-6">
      <PageHeading
        title="Settings"
        description="A clear overview of your workspace and account."
      />

      <div className="grid gap-5 lg:grid-cols-2">

        <Card className="overflow-hidden">
          <CardHeader>
            <h2 className="font-semibold">Workspace</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Organisation details for your team.
            </p>
          </CardHeader>
          <dl className="divide-y divide-border px-5">
            <SettingDetail label="Organisation" value={organisation.name} />
            <SettingDetail
              label="Created"
              value={new Intl.DateTimeFormat("en", {
                dateStyle: "long",
                timeZone: "UTC",
              }).format(organisation.createdAt)}
            />
          </dl>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader>
            <h2 className="font-semibold">Your account</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The account you use to access this workspace.
            </p>
          </CardHeader>
          <dl className="divide-y divide-border px-5">
            <SettingDetail label="Name" value={user.name} />
            <SettingDetail label="Email" value={user.email} />
            <SettingDetail
              label="Role"
              value={user.role === "OWNER" ? "Owner" : "Member"}
            />
          </dl>
          <div className="border-t border-border p-5">
            <p className="mb-3 text-sm text-muted-foreground">
              Sign out of your account on this device.
            </p>
            <SignOutConfirmation action={signOutAction} />
          </div>
        </Card>
        
      </div>
    </div>
  );
}

function SettingDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 py-4">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  );
}