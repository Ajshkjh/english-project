"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronDown } from "lucide-react";

type QuizItem = {
  question: string;
  answer: string;
};

interface QuizClientProps {
  items: QuizItem[];
}

export function QuizClient({ items }: QuizClientProps) {
  if (!items || items.length === 0) {
    return <p>No questions to display.</p>;
  }
  
  return (
    <Accordion type="single" collapsible className="w-full max-w-2xl">
      {items.map((item, index) => (
        <AccordionItem value={`item-${index}`} key={index}>
          <AccordionTrigger className="group text-left font-headline text-lg hover:no-underline data-[state=open]:text-transparent data-[state=open]:bg-clip-text data-[state=open]:bg-gradient-to-r from-yellow-400 to-orange-500 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r from-yellow-400 to-orange-500">
            <span className="flex-1">{index + 1}. {item.question}</span>
            <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 text-foreground group-data-[state=open]:text-primary group-data-[state=open]:rotate-180" />
          </AccordionTrigger>
          <AccordionContent className="text-base text-foreground/80">
            Answer: {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
