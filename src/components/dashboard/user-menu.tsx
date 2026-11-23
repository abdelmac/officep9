import { requireUser } from "@/lib/auth/dal";
import { LogoutButton } from "@/components/dashboard/logout-button";

/** Reads the session — render inside a <Suspense> boundary. */
export async function UserMenu() {
  const user = await requireUser();
  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-sm text-muted-foreground sm:inline">{user.email}</span>
      <LogoutButton />
    </div>
  );
}
