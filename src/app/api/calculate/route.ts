// Dummy backend: nothing is stored. Each request is calculated and returned.
const FIELDS = ["income", "rent", "food", "transport", "other", "goal"] as const;
const MAX = 1_000_000_000;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const values = {} as Record<(typeof FIELDS)[number], number>;

  for (const field of FIELDS) {
    const value = body?.[field];
    if (typeof value !== "number" || !(value >= 0 && value <= MAX)) {
      return Response.json({ error: "Please enter amounts from 0 to 100 crore." }, { status: 400 });
    }
    values[field] = value;
  }
  if (values.income === 0) {
    return Response.json({ error: "Monthly income must be more than 0." }, { status: 400 });
  }

  const { income, rent, food, transport, other, goal } = values;
  const expenses = rent + food + transport + other;
  const savings = income - expenses;

  return Response.json({
    expenses,
    savings,
    savingsRate: Math.round((savings / income) * 100),
    monthsToGoal: goal > 0 && savings > 0 ? Math.ceil(goal / savings) : null,
  });
}
