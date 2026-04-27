import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Lock, Trophy, Shield, Medal } from "lucide-react";
import { cn } from "@/lib/utils";

export default function QuizzesHub() {
  const { gameState } = useGameState();

  const quizzes = [
    {
      id: "integers",
      title: "Integers Trial",
      description: "Test your knowledge of positive and negative numbers in the frozen peaks.",
      image: "/images/integers-city.png",
      color: "from-blue-900 to-indigo-900"
    },
    {
      id: "fractions",
      title: "Fractions Trial",
      description: "Show your mastery over parts and wholes in the village square.",
      image: "/images/fraction-village.png",
      color: "from-emerald-900 to-teal-900"
    },
    {
      id: "decimals",
      title: "Decimals Trial",
      description: "Prove your worth with points and place values in the grand castle.",
      image: "/images/decimal-kingdom.png",
      color: "from-amber-900 to-orange-900"
    }
  ];

  const completedCount = Object.keys(gameState.quizzesCompleted).length;
  const perfectCount = Object.values(gameState.quizzesCompleted).filter(q => q.perfect).length;

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-16 animate-in fade-in duration-700">
      <div className="text-center mb-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-secondary/10 blur-[100px] -z-10 rounded-full"></div>
        <Badge variant="outline" className="mb-4 text-primary border-primary/20 bg-primary/5 uppercase tracking-widest">
          The Grand Challenges
        </Badge>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-6 drop-shadow-sm">The Trial Hall</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Test your knowledge, earn majestic crests, and prove your mastery to the Number Heroes.
        </p>
      </div>

      <div className="bg-gradient-to-r from-primary to-[#1b5e20] rounded-3xl p-8 shadow-xl border-4 border-secondary/50 flex flex-col md:flex-row items-center justify-between mb-12 text-primary-foreground transform hover:scale-[1.01] transition-transform duration-300">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h2 className="font-serif font-bold text-3xl mb-2 flex items-center gap-3 justify-center md:justify-start">
            <Shield className="w-8 h-8 text-secondary" />
            Your Trial Progress
          </h2>
          <p className="text-primary-foreground/80 font-medium">Complete all trials to become a Grand Sage</p>
        </div>
        <div className="flex gap-8 bg-black/20 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-1">{completedCount}/3</div>
            <div className="text-sm font-bold uppercase tracking-wider text-secondary">Completed</div>
          </div>
          <div className="w-px bg-white/20"></div>
          <div className="text-center">
            <div className="text-4xl font-bold text-secondary mb-1">{perfectCount}/3</div>
            <div className="text-sm font-bold uppercase tracking-wider text-white">Perfect Scores</div>
          </div>
        </div>
      </div>

      <div className="grid gap-8">
        {quizzes.map(quiz => {
          const result = gameState.quizzesCompleted[quiz.id];
          const isPerfect = result?.perfect;
          const isLocked = !result && quiz.id !== "integers" && !gameState.quizzesCompleted["integers"]; // Optional: implement a locking mechanism if desired, or just visual lock
          
          return (
            <Card key={quiz.id} className={cn(
              "overflow-hidden flex flex-col md:flex-row transition-all duration-300 shadow-lg border-2 hover:shadow-xl group",
              isPerfect ? "border-secondary bg-[#fffdf5]" : "border-border hover:border-primary/40"
            )}>
              <div className="md:w-2/5 relative overflow-hidden h-64 md:h-auto">
                <div className={cn("absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent to-black/60 z-10")}></div>
                <img 
                  src={quiz.image} 
                  alt={quiz.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* Status Crest Overlay */}
                <div className="absolute top-4 left-4 z-20">
                  {isPerfect ? (
                    <div className="bg-secondary text-secondary-foreground rounded-full w-14 h-14 flex items-center justify-center shadow-lg border-2 border-white ring-4 ring-secondary/30 animate-pulse">
                      <Trophy className="w-7 h-7" />
                    </div>
                  ) : result ? (
                    <div className="bg-green-500 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg border-2 border-white">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                  ) : (
                    <div className="bg-slate-800/80 backdrop-blur-sm text-slate-300 rounded-full w-14 h-14 flex items-center justify-center shadow-lg border-2 border-white/20">
                      <Lock className="w-7 h-7" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between p-6 md:p-8 bg-white z-20 relative">
                {isPerfect && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
                )}
                
                <CardHeader className="p-0 mb-6">
                  <div className="flex justify-between items-start gap-4 flex-col sm:flex-row">
                    <div>
                      <CardTitle className="text-3xl text-primary font-serif font-bold mb-2">{quiz.title}</CardTitle>
                      <CardDescription className="text-lg text-muted-foreground">{quiz.description}</CardDescription>
                    </div>
                    {result && (
                      <Badge variant="outline" className={cn(
                        "px-4 py-2 text-sm shadow-sm whitespace-nowrap", 
                        isPerfect 
                          ? "bg-gradient-to-r from-amber-100 to-yellow-200 text-amber-900 border-amber-400" 
                          : "bg-green-50 text-green-800 border-green-300"
                      )}>
                        {isPerfect ? <Trophy className="w-4 h-4 mr-2" /> : <Medal className="w-4 h-4 mr-2" />}
                        {isPerfect ? "Champion" : "Completed"}
                        <span className="ml-3 font-bold bg-white/50 px-2 py-0.5 rounded text-xs">{result.score}/{result.total ?? 5}</span>
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardFooter className="p-0 flex justify-end">
                  <Link href={`/quizzes/${quiz.id}`}>
                    <Button 
                      size="lg"
                      className={cn(
                        "font-serif tracking-widest uppercase shadow-md transition-all hover:-translate-y-0.5",
                        isPerfect ? "bg-secondary text-secondary-foreground hover:bg-secondary/90" : ""
                      )}
                    >
                      {result ? "Retake Trial" : "Enter Trial"}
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
