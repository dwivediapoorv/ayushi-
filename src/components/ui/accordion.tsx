"use client";

import * as React from "react";
import { Accordion as Primitive } from "radix-ui";
import { ChevronDown } from "lucide-react";

export const Accordion = Primitive.Root;

export function AccordionItem({
  question,
  children,
  value,
}: {
  question: string;
  children: React.ReactNode;
  value: string;
}) {
  return (
    <Primitive.Item value={value} className="border-b border-border">
      <Primitive.Header>
        <Primitive.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
          {question}
          <ChevronDown className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
        </Primitive.Trigger>
      </Primitive.Header>
      <Primitive.Content className="pb-5 text-muted-foreground">{children}</Primitive.Content>
    </Primitive.Item>
  );
}
