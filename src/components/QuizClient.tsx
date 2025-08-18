"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
          <AccordionTrigger className="text-left font-headline text-lg hover:no-underline hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r from-yellow-400 to-orange-500">
            {index + 1}. {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-base text-foreground/80">
            Answer: {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
