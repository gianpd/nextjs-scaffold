import { auth } from "@clerk/nextjs/server";
import { revalidateTag } from "next/cache";

export async function PATCH(req: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const dto = await req.json();
  // TODO: persist update
  revalidateTag(`profile:${userId}`);
  return Response.json({ ok: true, dto });
}
