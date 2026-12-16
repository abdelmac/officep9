import { getCurrentProfile } from "@/lib/profile/dal";
import { LogoutButton } from "@/components/dashboard/logout-button";

/** Reads the session — render inside a <Suspense> boundary. */
export async function UserMenu() {
  const { user, profile } = await getCurrentProfile();
  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-sm text-muted-foreground sm:inline">{profile.fullName ?? user.email}</span>
      <LogoutButton />
    </div>
  );
}
