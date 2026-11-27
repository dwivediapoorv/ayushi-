import Link from "next/link";
import { Calculator } from "./calculator";
import { APP_NAME } from "@/lib/site";

export const metadata = { title: `Demo | ${APP_NAME}` };

export default function Demo() {
  return (
    <main className="mx-auto max-w-xl px-5 py-10">
      <Link href="/" className="text-sm font-medium text-primary">← Back to home</Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Try a budget check</h1>
      <p className="mt-2 mb-6 text-muted-foreground">Demo only. Nothing you enter is saved.</p>
      <Calculator />
    </main>
  );
}
