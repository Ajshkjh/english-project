
import { QuizClient } from "@/components/QuizClient";

const QNA_DATA = [
  {
    question: "What are the elders in Goa nostalgic about?",
    answer: "The good old Portuguese days and their famous loaves of bread.",
  },
  {
    question: "What is the traditional Goan baker called?",
    answer: "Pader.",
  },
  {
    question: "Why did children run to meet the baker in Goa?",
    answer: "For the bread-bangles, not the loaves.",
  },
  {
    question: "What is Coorg famous for?",
    answer: "Evergreen rainforests, spices, and coffee plantations.",
  },
  {
    question: "Which Indian Army regiment is highly decorated and associated with Coorg?",
    answer: "The Coorg Regiment.",
  },
  {
    question: "What unique privilege do Kodavus (people of Coorg) have in India?",
    answer: "Permitted to carry firearms without a licence.",
  },
  {
    question: "What is the main crop of Coorg?",
    answer: "Coffee.",
  },
  {
    question: "What is the name of the river that obtains its water from the hills and forests of Coorg?",
    answer: "Kaveri.",
  },
  {
    question: "How many cups of tea are drunk every day throughout the world?",
    answer: "Over eighty crore cups.",
  },
  {
    question: "Where was tea first drunk, according to Rajvir?",
    answer: "China, as far back as 2700 B.C.",
  },
  {
    question: "What is the Indian legend about the origin of tea?",
    answer: "Bodhidharma cut off his eyelids, and ten tea plants grew from them, banishing sleep when consumed.",
  },
  {
    question: "When did tea come to Europe?",
    answer: "Only in the sixteenth century.",
  },
  {
    question: "What is the \"second-flush\" or sprouting period for tea, and what does it yield?",
    answer: "May to July, yielding the best tea.",
  },
  {
    question: "What is the traditional dress of the Goan baker called?",
    answer: "Kabai.",
  },
  {
    question: "What does a \"jackfruit-like physical appearance\" signify in the context of Goan bakers?",
    answer: "It signifies a plump, happy, and prosperous physique, indicating a profitable profession.",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12 bg-background text-foreground">
      <div className="w-full max-w-4xl flex flex-col items-center gap-6">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-accent">Quiz Time: Glimpses of India</h1>
          <p className="mt-2 md:mt-4 text-lg md:text-xl text-foreground/80">
            Test Your Knowledge!
          </p>
        </div>
        
        <QuizClient items={QNA_DATA} />
      </div>
    </main>
  );
}
