"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const fields = [
  ["income", "Monthly income"],
  ["rent", "Rent"],
  ["food", "Food"],
  ["transport", "Transport"],
  ["other", "Other expenses"],
  ["goal", "Savings goal"],
] as const;

type Result = { expenses: number; savings: number; savingsRate: number; monthsToGoal: number | null };

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function Calculator() {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(fields.map(([name]) => [name, Number(form.get(name))]));
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body = await res.json();
      if (!res.ok) setError(body.error);
      else setResult(body);
    } catch {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  }

  return (
    <>
      <Card>
        <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
          {fields.map(([name, label]) => (
            <label key={name} className="text-sm font-medium">
              {label} (₹)
              <Input className="mt-2" name={name} type="number" inputMode="decimal" min="0" step="any" required />
            </label>
          ))}
          <Button type="submit" size="lg" disabled={loading} className="sm:col-span-2">
            {loading ? "Calculating..." : "Show my result"}
          </Button>
        </form>
        {error && <p role="alert" className="mt-4 text-sm font-medium">{error}</p>}
      </Card>

      <div aria-live="polite">
        {result && (
          <Card className="mt-4">
            <dl className="grid grid-cols-2 gap-5">
              {[
                ["Total expenses", rupees.format(result.expenses)],
                [result.savings < 0 ? "Monthly shortfall" : "Monthly savings", rupees.format(Math.abs(result.savings))],
                ["Savings rate", `${result.savingsRate}%`],
                ["Time to goal", result.monthsToGoal ? `${result.monthsToGoal} month${result.monthsToGoal > 1 ? "s" : ""}` : "Not available"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-xl font-semibold break-words">{value}</dd>
                </div>
              ))}
            </dl>
            {result.savings <= 0 && (
              <p className="mt-5 text-sm">Your expenses leave nothing to save. Try lowering one of them.</p>
            )}
          </Card>
        )}
      </div>
    </>
  );
}
