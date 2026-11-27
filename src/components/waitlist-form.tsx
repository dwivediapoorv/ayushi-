"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function WaitlistForm({ id }: { id: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error);
      }
      setStatus("done");
    } catch (e) {
      setError((e as Error).message || "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <p role="status" className="flex items-center justify-center gap-2 font-medium">
        <CheckCircle2 className="size-5" /> You&apos;re on the early access list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={id} className="sr-only">Email address</label>
        <Input id={id} name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        {/* Honeypot: hidden from people, often filled in by bots. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <Button type="submit" size="lg" disabled={status === "loading"}>
          {status === "loading" && <Loader2 className="size-4 animate-spin" />}
          Get early access
        </Button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm font-medium">{error}</p>}
    </form>
  );
}
