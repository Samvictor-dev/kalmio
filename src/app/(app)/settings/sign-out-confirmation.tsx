"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";

type SignOutConfirmationProps = {
  action: () => Promise<void>;
};

export function SignOutConfirmation({ action }: SignOutConfirmationProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="min-h-11 w-full rounded-lg bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive transition hover:bg-destructive/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Log out
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="sign-out-dialog-title"
        aria-describedby="sign-out-dialog-description"
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border bg-card p-0 text-foreground shadow-xl backdrop:bg-black/40"
      >
        <div className="p-6">
          <h2 id="sign-out-dialog-title" className="text-lg font-semibold">
            Sign out?
          </h2>
          <p id="sign-out-dialog-description" className="mt-2 text-sm text-muted-foreground">
            Are you sure you want to sign out of your account on this device?
          </p>
          <form action={action} className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-10 rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Cancel
            </button>
            <ConfirmSignOutButton />
          </form>
        </div>
      </dialog>
    </>
  );
}

function ConfirmSignOutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="min-h-10 rounded-lg bg-destructive px-4 py-2 text-sm font-medium text-white transition hover:bg-destructive/90 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
