
import { QuizClient } from "@/components/QuizClient";

const QNA_DATA = [
  {
    question: "Who is the author of the prose ‘A Baker from Goa’?",
    answer: "Lucio Rodrigues.",
  },
  {
    question: "What are the bakers of Goa known as?",
    answer: "Paders.",
  },
  {
    question: "What is the lesson ‘A Baker from Goa’ about?",
    answer: "The tradition of bread-making in Goa.",
  },
  {
    question: "Which country is Coorg located in?",
    answer: "India.",
  },
  {
    question: "What is Coorg famous for?",
    answer: "Coffee plantations and its brave warriors.",
  },
  {
    question: "Which is the smallest district of Karnataka?",
    answer: "Coorg.",
  },
  {
    question: "What is the main crop of Coorg?",
    answer: "Coffee.",
  },
  {
    question: "What is Assam best known for?",
    answer: "Tea plantations.",
  },
  {
    question: "Who are Pranjol and Rajvir?",
    answer: "Classmates in a school in Delhi.",
  },
  {
    question: "Where were Pranjol and Rajvir going?",
    answer: "Assam.",
  },
  {
    question: "What were the groups of tea-pluckers wearing?",
    answer: "Plastic aprons.",
  },
  {
    question: "Where was tea first drunk?",
    answer: "China.",
  },
  {
    question: "What is the duration of the second flush or sprouting period?",
    answer: "May to July.",
  },
  {
    question: "What is the traditional dress of the bakers known as?",
    answer: "Kabai.",
  },
  {
    question: "What is the physical appearance of the bakers compared to?",
    answer: "A jackfruit.",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 bg-background text-foreground">
      <div className="w-full max-w-4xl flex flex-col items-center gap-6 flex-1 justify-center">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600">Quiz Time: Glimpses of India</h1>
          <p className="mt-2 md:mt-4 text-lg md:text-xl text-foreground/80">
            Test Your Knowledge!
          </p>
        </div>
        
        <QuizClient items={QNA_DATA} />
      </div>
      <footer className="w-full text-center p-4">
        <p className="text-sm text-foreground/60">Made by Ansh Maurya</p>
      </footer>
    </main>
  );
}
