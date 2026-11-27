import { PiggyBank, ReceiptText, Target, Wallet } from "lucide-react";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WaitlistForm } from "@/components/waitlist-form";
import { APP_NAME } from "@/lib/site";

const features = [
  { icon: ReceiptText, title: "Track spending", text: "See where your money goes, sorted into clear categories." },
  { icon: PiggyBank, title: "Plan budgets", text: "Set monthly limits and know how much is left before you spend." },
  { icon: Target, title: "Reach goals", text: "Save towards a trip, a gadget or an emergency fund, step by step." },
];

const budgets = [
  { name: "Groceries", spent: 8400, limit: 12000 },
  { name: "Travel", spent: 3100, limit: 5000 },
  { name: "Dining out", spent: 2600, limit: 4000 },
];

const faqs = [
  { q: `What is ${APP_NAME}?`, a: "A personal finance app, now in development, for tracking spending, budgeting and saving." },
  { q: "What does early access mean?", a: "Leave your email and you will be among the first invited to try the app." },
  { q: "When will it launch?", a: "The date is not fixed yet. We will email the early access list when it is." },
];

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export default function Home() {
  return (
    <>
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <a href="#" className="flex items-center gap-2 text-lg font-semibold">
          <Wallet className="size-6 text-primary" /> {APP_NAME}
        </a>
        <Button asChild>
          <a href="#signup">Sign up</a>
        </Button>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-5 pt-12 pb-16 text-center sm:pt-20">
          <p className="mx-auto mb-5 w-fit rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-primary">
            Early access is open
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Your money, made clear.
          </h1>
          <p className="mx-auto mt-5 mb-8 max-w-xl text-lg text-balance text-muted-foreground">
            Track spending, plan budgets and reach your savings goals in one simple app.
          </p>
          <WaitlistForm id="hero-email" />
          <a href="/demo" className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-4">
            Try the demo
          </a>

          <Card className="mx-auto mt-14 max-w-xl text-left">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-semibold">Monthly budget</h2>
              <span className="text-xs text-muted-foreground">Sample data</span>
            </div>
            <ul className="mt-5 space-y-5">
              {budgets.map(({ name, spent, limit }) => (
                <li key={name}>
                  <div className="mb-2 flex flex-wrap justify-between gap-x-3 text-sm">
                    <span className="font-medium">{name}</span>
                    <span className="text-muted-foreground">
                      {rupees.format(spent)} of {rupees.format(limit)}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted" aria-hidden="true">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${(spent / limit) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        <section className="mx-auto grid max-w-5xl gap-4 px-5 py-12 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <Card key={title}>
              <Icon className="size-7 text-primary" />
              <h2 className="mt-4 text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </Card>
          ))}
        </section>

        <section className="mx-auto max-w-2xl px-5 py-12">
          <h2 className="mb-4 text-center text-2xl font-semibold">Questions</h2>
          <Accordion type="single" collapsible>
            {faqs.map(({ q, a }) => (
              <AccordionItem key={q} value={q} question={q}>
                {a}
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section id="signup" className="mx-auto max-w-5xl px-5 py-12">
          <div className="rounded-3xl bg-muted px-5 py-14 text-center">
            <h2 className="text-3xl font-semibold tracking-tight">Be an early bird</h2>
            <p className="mt-3 mb-7 text-muted-foreground">Join the list for early access.</p>
            <WaitlistForm id="footer-email" />
          </div>
        </section>
      </main>

      <footer className="px-5 py-8 text-center text-sm text-muted-foreground">
        © 2026 {APP_NAME}
      </footer>
    </>
  );
}
