import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl font-semibold">Secret Labs Starter</h1>
      <p className="mt-2 text-gray-600">
        Bun + Next.js (App Router) + shadcn/ui + Clerk
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Link href="/dashboard"><Button>Go to Dashboard</Button></Link>
        <a href="https://clerk.com/" target="_blank" rel="noreferrer" className="text-sm underline">
          Configure Clerk
        </a>
      </div>
    </main>
  );
}
