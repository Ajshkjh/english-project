import { randomizeQuestions } from "@/ai/flows/randomize-questions";
import { QuizClient } from "@/components/QuizClient";
import { BrainCircuit } from 'lucide-react';

const QNA_DATA = [
  {
    question: "What is the capital of India?",
    answer: "New Delhi is the capital of India. It is a massive metropolitan area in the country’s north.",
  },
  {
    question: "Which river is considered the holiest in India?",
    answer: "The Ganges River (Ganga) is considered the holiest river in Hinduism and is a lifeline to millions of Indians who live along its course.",
  },
  {
    question: "What is the national animal of India?",
    answer: "The Bengal Tiger, known for its majestic appearance and power, is the national animal of India.",
  },
  {
    question: "Who was the first Prime Minister of India?",
    answer: "Jawaharlal Nehru was the first Prime Minister of India, serving from India's independence in 1947 until his death in 1964.",
  },
  {
    question: "What is the famous monument in Agra, India, built for love?",
    answer: "The Taj Mahal, an ivory-white marble mausoleum on the south bank of the Yamuna river, was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal.",
  },
  {
    question: "What is India's national flower?",
    answer: "The Lotus is the national flower of India. It represents purity, beauty, and non-attachment.",
  },
  {
    question: "Which festival is known as the 'Festival of Lights'?",
    answer: "Diwali, one of the most significant festivals in India, is celebrated across the country and is known as the 'Festival of Lights'.",
  }
];

export default async function Home() {
  const questionsOnly = QNA_DATA.map(item => item.question);
  
  let randomizedQuestions: string[];
  try {
    randomizedQuestions = await randomizeQuestions(questionsOnly);
  } catch (error) {
    console.error("Failed to randomize questions, using original order:", error);
    randomizedQuestions = questionsOnly;
  }
  
  const randomizedQnA = randomizedQuestions.map(q => {
    const originalItem = QNA_DATA.find(item => item.question === q);
    return originalItem || { question: "Error", answer: "Could not find answer." };
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 bg-background text-foreground">
      <div className="w-full max-w-4xl flex flex-col items-center gap-6">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-accent">India Quiz</h1>
          <p className="mt-2 md:mt-4 text-lg md:text-xl text-foreground/80">
            Test your knowledge about the rich culture and history of India.
          </p>
        </div>
        
        <QuizClient items={randomizedQnA} />

        <p className="mt-8 text-sm text-muted-foreground flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-accent" />
          <span>Question order is randomized on each visit.</span>
        </p>
      </div>
    </main>
  );
}
