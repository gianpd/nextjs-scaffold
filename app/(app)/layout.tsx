import { auth } from "@clerk/nextjs/server";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { userId } = await auth();
  if (!userId) return null;
  return <section className="container py-8">{children}</section>;
}
