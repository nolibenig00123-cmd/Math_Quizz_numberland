import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

export default function QuizzesHub() {
  const { gameState } = useGameState();

  const quizzes = [
    {
      id: "integers",
      title: "Integers Quiz",
      description: "Test your knowledge of positive and negative numbers",
      image: "/images/integers-city.png"
    },
    {
      id: "fractions",
      title: "Fractions Quiz",
      description: "Show your mastery over parts and wholes",
      image: "/images/fraction-village.png"
    },
    {
      id: "decimals",
      title: "Decimals Quiz",
      description: "Prove your worth with points and place values",
      image: "/images/decimal-kingdom.png"
    }
  ];

  const completedCount = Object.keys(gameState.quizzesCompleted).length;
  const perfectCount = Object.values(gameState.quizzesCompleted).filter(q => q.perfect).length;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">The Trial Grounds</h1>
        <p className="text-lg text-muted-foreground">Test your knowledge to earn badges and prove your mastery</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-border flex items-center justify-between mb-8">
        <div>
          <h2 className="font-serif font-bold text-lg text-primary">Your Progress</h2>
          <p className="text-sm text-muted-foreground">Complete quizzes to unlock achievements</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{completedCount}/3</div>
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">{perfectCount}/3</div>
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Perfect Scores</div>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {quizzes.map(quiz => {
          const result = gameState.quizzesCompleted[quiz.id];
          const isPerfect = result?.perfect;
          
          return (
            <Card key={quiz.id} className="overflow-hidden flex flex-col md:flex-row transition-all hover:shadow-md border-2 hover:border-primary/50">
              <div className="md:w-1/3 h-48 md:h-auto">
                <img src={quiz.image} alt={quiz.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-col justify-between p-2">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl text-primary font-serif">{quiz.title}</CardTitle>
                      <CardDescription className="text-base mt-1">{quiz.description}</CardDescription>
                    </div>
                    {result && (
                      <Badge variant="outline" className={cn("px-3 py-1", isPerfect ? "bg-amber-100 text-amber-800 border-amber-300" : "bg-green-100 text-green-800 border-green-300")}>
                        {isPerfect ? <Trophy className="w-4 h-4 mr-2" /> : <CheckCircle2 className="w-4 h-4 mr-2" />}
                        {isPerfect ? "Perfect" : "Completed"}
                        <span className="ml-2 font-bold">{result.score}/5</span>
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardFooter className="flex justify-end pt-4 md:pt-0">
                  <Link href={`/quizzes/${quiz.id}`}>
                    <Button className="font-serif tracking-wide">
                      {result ? "Retake Quiz" : "Start Quiz"}
                    </Button>
                  </Link>
                </CardFooter>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
