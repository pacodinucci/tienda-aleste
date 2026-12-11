import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import db from "@/lib/db";

export async function getAdminSession() {
  const session = await auth.api.getSession({ headers: headers() });
  if (!session) return null;

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { isAdmin: true },
  });

  return user?.isAdmin ? session : null;
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session) redirect("/sign-in");
  return session;
}
