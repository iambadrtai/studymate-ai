import { redirect } from "next/navigation";
import { getSession } from "@/lib/get-session";
import { auth } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <main>
      <h1>Welcome to StudyMate</h1>

      <p>Hello, {session.user.name}</p>

      <form action={async () => {
        "use server";
        await auth.api.signOut({
          headers: await (await import("next/headers")).headers(),
        });
        redirect("/login");
      }}>
        <button type="submit">Logout</button>
      </form>
    </main>
  );
}