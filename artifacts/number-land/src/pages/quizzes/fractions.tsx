import { useState } from "react";
import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Check, X, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const QUESTIONS = [
  {
    id: "q1",
    text: "1. What is 2/5 + 1/5?",
    options: ["3/10", "3/5", "2/10", "1/5"],
    correct: "3/5"
  },
  {
    id: "q2",
    text: "2. What is 1/2 + 1/3?",
    options: ["2/5", "5/6", "1/6", "2/6"],
    correct: "5/6"
  },
  {
    id: "q3",
    text: "3. What is 2/3 × 4/5?",
    options: ["6/8", "8/15", "2/15", "4/15"],
    correct: "8/15"
  },
  {
    id: "q4",
    text: "4. What is 3/4 ÷ 2/5?",
    options: ["6/20", "15/8", "8/15", "3/10"],
    correct: "15/8"
  },
  {
    id: "q5",
    text: "5. Which fraction is equivalent to 3/9?",
    options: ["1/3", "2/3", "3/6", "1/9"],
    correct: "1/3"
  }
];

export default function FractionsQuiz() {
  const { markQuizCompleted } = useGameState();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleOptionSelect = (questionId: string, value: string) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < QUESTIONS.length) {
      alert("Please answer all questions before submitting.");
      return;
    }

    let currentScore = 0;
    QUESTIONS.forEach(q => {
      if (answers[q.id] === q.correct) {
        currentScore++;
      }
    });

    setScore(currentScore);
    setIsSubmitted(true);
    markQuizCompleted("fractions", currentScore, QUESTIONS.length);
  };

  const resetQuiz = () => {
    setAnswers({});
    setIsSubmitted(false);
    setScore(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-3xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
      <div className="flex justify-between items-center mb-6">
        <Link href="/quizzes">
          <Button variant="ghost" className="-ml-4 text-muted-foreground hover:text-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Quizzes
          </Button>
        </Link>
      </div>

      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Fractions Quiz</h1>
        <p className="text-lg text-muted-foreground">Answer all questions to prove your mastery of Fraction Village.</p>
      </div>

      <div className="space-y-6">
        {QUESTIONS.map((q, idx) => {
          const isAnswered = !!answers[q.id];
          const isCorrect = answers[q.id] === q.correct;
          
          return (
            <Card key={q.id} className={cn("overflow-hidden transition-all duration-300", 
              isSubmitted && isCorrect ? "border-green-400 bg-green-50/30" : 
              isSubmitted && !isCorrect ? "border-red-400 bg-red-50/30" : 
              ""
            )}>
              <CardHeader className="bg-muted/30 pb-4">
                <CardTitle className="text-xl font-serif leading-relaxed">{q.text}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <RadioGroup 
                  value={answers[q.id]} 
                  onValueChange={(val) => handleOptionSelect(q.id, val)}
                  className="space-y-3"
                  disabled={isSubmitted}
                >
                  {q.options.map(opt => (
                    <div key={opt} className="flex items-center space-x-2">
                      <RadioGroupItem value={opt} id={`${q.id}-${opt}`} />
                      <Label 
                        htmlFor={`${q.id}-${opt}`} 
                        className="text-lg cursor-pointer flex-1"
                      >
                        {opt}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {isSubmitted && (
                  <div className={cn("mt-6 p-4 rounded-lg flex items-start gap-3", 
                    isCorrect ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                  )}>
                    {isCorrect ? (
                      <Check className="w-6 h-6 shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-6 h-6 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-bold">{isCorrect ? "Correct!" : "Incorrect."}</p>
                      {!isCorrect && (
                        <p className="text-sm mt-1 opacity-90">The correct answer is <strong>{q.correct}</strong>.</p>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center">
        {!isSubmitted ? (
          <Button 
            size="lg" 
            onClick={handleSubmit} 
            className="w-full max-w-md font-serif text-xl tracking-widest uppercase py-8"
            disabled={Object.keys(answers).length < QUESTIONS.length}
          >
            Submit Quiz
          </Button>
        ) : (
          <div className="w-full max-w-md text-center p-8 bg-white border-2 border-secondary rounded-2xl shadow-lg animate-in zoom-in duration-500">
            <h2 className="text-3xl font-serif font-bold text-primary mb-2 flex items-center justify-center gap-2">
              <Sparkles className="text-secondary" />
              Quiz Completed!
              <Sparkles className="text-secondary" />
            </h2>
            <div className="text-6xl font-bold text-secondary my-6">
              {score} / {QUESTIONS.length}
            </div>
            <p className="text-lg text-muted-foreground mb-8">
              {score === QUESTIONS.length ? "Perfect score! You are a true Master." : "Good effort! Keep practicing to achieve perfection."}
            </p>
            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={resetQuiz} className="font-serif">Retry Quiz</Button>
              <Link href="/quizzes">
                <Button className="font-serif">Return to Hub</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
