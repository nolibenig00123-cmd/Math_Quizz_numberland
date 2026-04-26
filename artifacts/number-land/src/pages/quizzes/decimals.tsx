import { useState } from "react";
import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Check, X, Sparkles, Shield, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const QUESTIONS = [
  {
    id: "q1",
    text: "What is 4.50 + 1.25?",
    options: ["5.55", "5.75", "6.75", "5.25"],
    correct: "5.75"
  },
  {
    id: "q2",
    text: "What is 0.4 × 0.3?",
    options: ["1.2", "0.12", "0.012", "12"],
    correct: "0.12"
  },
  {
    id: "q3",
    text: "What is 7.5 ÷ 0.5?",
    options: ["1.5", "3.75", "15", "150"],
    correct: "15"
  },
  {
    id: "q4",
    text: "In the number 3.25, what is the place value of the '5'?",
    options: ["tenths", "hundredths", "thousandths", "ones"],
    correct: "hundredths"
  },
  {
    id: "q5",
    text: "Which decimal equals 3 + 2/10 + 5/100?",
    options: ["3.025", "3.25", "3.205", "3.52"],
    correct: "3.25"
  }
];

export default function DecimalsQuiz() {
  const { markQuizCompleted } = useGameState();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / QUESTIONS.length) * 100;

  const handleOptionSelect = (questionId: string, value: string) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = () => {
    if (answeredCount < QUESTIONS.length) {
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
    markQuizCompleted("decimals", currentScore, QUESTIONS.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetQuiz = () => {
    setAnswers({});
    setIsSubmitted(false);
    setScore(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-4xl mx-auto pb-16 animate-in fade-in duration-500">
      <div className="sticky top-[4.5rem] z-40 bg-background/95 backdrop-blur-md pb-4 pt-2 -mx-4 px-4 md:mx-0 md:px-0 mb-8 border-b border-border/50">
        <div className="flex justify-between items-center mb-4">
          <Link href="/quizzes">
            <Button variant="ghost" className="text-muted-foreground hover:text-primary transition-all hover:-translate-x-1">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Abandon Trial
            </Button>
          </Link>
          <div className="font-serif font-bold text-primary flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span>Trial of Decimals</span>
          </div>
          <div className="text-sm font-bold text-muted-foreground">
            {answeredCount} / {QUESTIONS.length}
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {!isSubmitted && (
        <div className="text-center mb-12 animate-in slide-in-from-bottom-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Face the Trial</h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Answer these 5 challenges to prove your worth to the heroes of Decimal Kingdom.
          </p>
        </div>
      )}

      {isSubmitted && (
        <div className="w-full mb-16 text-center p-10 bg-white border-4 border-secondary/40 rounded-3xl shadow-2xl animate-in zoom-in duration-700 relative overflow-hidden">
          {score === QUESTIONS.length && (
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-secondary/10"></div>
          )}
          
          <div className="relative z-10">
            <div className="flex justify-center mb-6">
              {score === QUESTIONS.length ? (
                <div className="bg-secondary text-secondary-foreground rounded-full w-24 h-24 flex items-center justify-center shadow-xl border-4 border-white ring-4 ring-secondary/30 animate-pulse">
                  <Trophy className="w-12 h-12" />
                </div>
              ) : (
                <div className="bg-primary text-primary-foreground rounded-full w-24 h-24 flex items-center justify-center shadow-xl border-4 border-white">
                  <Shield className="w-12 h-12" />
                </div>
              )}
            </div>
            
            <h2 className="text-4xl font-serif font-bold text-primary mb-2 flex items-center justify-center gap-3">
              {score === QUESTIONS.length && <Sparkles className="text-secondary w-8 h-8" />}
              Trial Concluded!
              {score === QUESTIONS.length && <Sparkles className="text-secondary w-8 h-8" />}
            </h2>
            
            <div className="text-7xl font-bold text-foreground my-8 drop-shadow-sm font-serif">
              {score} <span className="text-4xl text-muted-foreground">/ {QUESTIONS.length}</span>
            </div>
            
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto font-medium">
              {score === QUESTIONS.length 
                ? "Flawless victory! You are a true Champion of Decimal Kingdom." 
                : "A valiant effort! Review your answers below and try again to achieve perfection."}
            </p>
            
            <div className="flex gap-4 justify-center">
              <Button variant="outline" size="lg" onClick={resetQuiz} className="font-serif tracking-widest uppercase border-2">Retry Trial</Button>
              <Link href="/quizzes">
                <Button size="lg" className="font-serif tracking-widest uppercase shadow-md hover:-translate-y-1 transition-all">Return to Hub</Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-8">
        {QUESTIONS.map((q, idx) => {
          const isAnswered = !!answers[q.id];
          const isCorrect = answers[q.id] === q.correct;
          
          return (
            <Card key={q.id} className={cn("overflow-visible transition-all duration-500 border-2 relative", 
              !isSubmitted && isAnswered ? "border-primary/30 bg-[#fdfbf7] shadow-md" : "hover:border-primary/20",
              isSubmitted && isCorrect ? "border-emerald-400 bg-emerald-50/40 shadow-sm" : "",
              isSubmitted && !isCorrect ? "border-red-400 bg-red-50/40 shadow-sm" : ""
            )}>
              <div className="absolute -left-4 md:-left-6 top-6 w-8 h-8 md:w-12 md:h-12 bg-white rounded-full border-2 border-border shadow-sm flex items-center justify-center font-serif font-bold text-primary z-10 text-sm md:text-base">
                {idx + 1}
              </div>

              <CardHeader className="bg-muted/10 pb-4 pt-8 pl-8 md:pl-12 border-b border-border/50 rounded-t-xl">
                <CardTitle className="text-xl md:text-2xl font-serif leading-relaxed text-foreground">{q.text}</CardTitle>
              </CardHeader>
              
              <CardContent className="pt-8 pl-8 md:pl-12 pb-8">
                <RadioGroup 
                  value={answers[q.id]} 
                  onValueChange={(val) => handleOptionSelect(q.id, val)}
                  className="grid sm:grid-cols-2 gap-4"
                  disabled={isSubmitted}
                >
                  {q.options.map(opt => {
                    const isSelected = answers[q.id] === opt;
                    const isThisOptionCorrect = isSubmitted && opt === q.correct;
                    const isThisOptionWrong = isSubmitted && isSelected && opt !== q.correct;

                    return (
                      <div key={opt} className={cn(
                        "flex items-center space-x-3 border-2 rounded-xl p-4 transition-all",
                        !isSubmitted && isSelected ? "border-primary bg-primary/5 shadow-inner" : "border-border bg-white hover:border-primary/30 hover:bg-muted/20 cursor-pointer",
                        isThisOptionCorrect ? "border-emerald-500 bg-emerald-100/50 ring-2 ring-emerald-500/20" : "",
                        isThisOptionWrong ? "border-red-500 bg-red-100/50" : "",
                        isSubmitted && !isSelected && !isThisOptionCorrect ? "opacity-50 grayscale" : ""
                      )}>
                        <RadioGroupItem value={opt} id={`${q.id}-${opt}`} className={cn(
                          isThisOptionCorrect ? "border-emerald-500 text-emerald-600" : "",
                          isThisOptionWrong ? "border-red-500 text-red-600" : ""
                        )} />
                        <Label 
                          htmlFor={`${q.id}-${opt}`} 
                          className="text-lg md:text-xl font-mono cursor-pointer flex-1 py-1"
                        >
                          {opt}
                        </Label>
                        {isThisOptionCorrect && <Check className="w-5 h-5 text-emerald-600" />}
                        {isThisOptionWrong && <X className="w-5 h-5 text-red-600" />}
                      </div>
                    )
                  })}
                </RadioGroup>

                {isSubmitted && !isCorrect && (
                  <div className="mt-6 p-4 rounded-xl flex items-start gap-3 bg-red-100/50 border border-red-200 text-red-900 animate-in slide-in-from-top-2">
                    <X className="w-6 h-6 shrink-0 mt-0.5 text-red-600" />
                    <div>
                      <p className="font-bold text-lg">Magic fizzled!</p>
                      <p className="mt-1 opacity-90">The correct answer is <strong className="font-mono text-xl ml-1 bg-white/50 px-2 py-0.5 rounded">{q.correct}</strong>.</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!isSubmitted && (
        <div className="mt-12 flex flex-col items-center">
          <Button 
            size="lg" 
            onClick={handleSubmit} 
            className="w-full max-w-md font-serif text-xl tracking-widest uppercase py-8 shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1"
            disabled={answeredCount < QUESTIONS.length}
          >
            Submit Answers
          </Button>
          {answeredCount < QUESTIONS.length && (
            <p className="text-sm text-muted-foreground mt-4 font-medium">
              Answer {QUESTIONS.length - answeredCount} more to submit
            </p>
          )}
        </div>
      )}
    </div>
  );
}
