import { useEffect, useState, useMemo } from "react";
import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Flame, Check, X, Lock, Unlock, Map, BookOpen, Star, Trophy, Target, Shield, Crown, Medal } from "lucide-react";
import { cn } from "@/lib/utils";
import heroBanner from "@assets/number-land-main_1777197134442.jpeg";
import numberHeroes from "@assets/ChatGPT_Image_Apr_22,_2026,_08_58_23_PM_1777197331442.png";

// Deterministic random number generator based on date string
function mulberry32(a: number) {
  return function() {
    var t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

function getDailyProblem() {
  const today = new Date().toISOString().split('T')[0];
  const seed = today.split('-').join('');
  const rand = mulberry32(parseInt(seed, 10));
  
  const type = Math.floor(rand() * 3); // 0: integer, 1: fraction, 2: decimal
  
  if (type === 0) {
    const a = Math.floor(rand() * 20) - 10;
    const b = Math.floor(rand() * 20) - 10;
    return {
      question: `What is (${a}) + (${b})?`,
      answer: (a + b).toString(),
      type: 'Integers'
    };
  } else if (type === 1) {
    const denoms = [2, 3, 4, 5, 6, 8, 10];
    const denom = denoms[Math.floor(rand() * denoms.length)];
    const a = Math.floor(rand() * denom) + 1;
    const b = Math.floor(rand() * denom) + 1;
    // Simple common denominator addition
    return {
      question: `What is ${a}/${denom} + ${b}/${denom}?`,
      answer: `${a + b}/${denom}`,
      type: 'Fractions'
    };
  } else {
    const a = (Math.floor(rand() * 100) / 10).toFixed(1);
    const b = (Math.floor(rand() * 100) / 10).toFixed(1);
    return {
      question: `What is ${a} + ${b}?`,
      answer: (parseFloat(a) + parseFloat(b)).toFixed(1),
      type: 'Decimals'
    };
  }
}

function getIconForAchievement(id: string) {
  switch (id) {
    case 'first_steps': return <Map className="w-8 h-8 text-amber-600" />;
    case 'apprentice': return <BookOpen className="w-8 h-8 text-amber-600" />;
    case 'master': return <Star className="w-8 h-8 text-amber-600" />;
    case 'grand_sage': return <Crown className="w-8 h-8 text-amber-600" />;
    case 'daily_adventurer': return <Target className="w-8 h-8 text-amber-600" />;
    case 'number_champion': return <Shield className="w-8 h-8 text-amber-600" />;
    case 'cartographer': return <Map className="w-8 h-8 text-amber-600" />;
    case 'quest_complete': return <Trophy className="w-8 h-8 text-amber-600" />;
    default: return <Medal className="w-8 h-8 text-amber-600" />;
  }
}

export default function Home() {
  const { gameState, solveDailyQuest, achievementsDef } = useGameState();
  const [dailyAnswer, setDailyAnswer] = useState("");
  const [dailyFeedback, setDailyFeedback] = useState<"none" | "success" | "error">("none");
  const problem = useMemo(() => getDailyProblem(), []);

  const today = new Date().toISOString().split('T')[0];
  const hasPlayedToday = gameState.lastPlayedDate === today;
  const isCorrectToday = gameState.lastCorrectDate === today;

  const handleDailySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasPlayedToday) return;

    const isCorrect = dailyAnswer.trim().toLowerCase() === problem.answer.toLowerCase();
    setDailyFeedback(isCorrect ? "success" : "error");
    solveDailyQuest(isCorrect);
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl shadow-xl">
        <div className="absolute inset-0 bg-black/20 z-10 rounded-3xl"></div>
        <img 
          src={heroBanner} 
          alt="Grand Quest of Number Land" 
          className="w-full h-[400px] md:h-[500px] object-cover rounded-3xl"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-6">
          <div className="bg-background/90 backdrop-blur-sm p-8 rounded-2xl border-4 border-secondary max-w-2xl shadow-2xl animate-in zoom-in duration-500">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary mb-4 drop-shadow-sm">
              Grand Quest of Number Land
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground font-medium mb-6">
              Embark on a magical journey through the realms of mathematics. Explore mystical lands, solve ancient riddles, and become a Number Champion!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/lessons/integers">
                <Button size="lg" className="font-serif text-lg tracking-wider border-2 border-primary-foreground/20">
                  Begin Quest
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Quest */}
      <section>
        <Card className="border-4 border-primary bg-gradient-to-br from-[#fff8e1] to-[#ffe0b2] shadow-lg relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl"></div>
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-2">
            <div>
              <CardTitle className="text-3xl text-primary flex items-center gap-2">
                Daily Quest
              </CardTitle>
              <CardDescription className="text-base font-medium text-primary/70">
                A new challenge appears every dawn
              </CardDescription>
            </div>
            <div className="bg-primary/10 border-2 border-primary rounded-full px-4 py-1.5 flex items-center gap-2 mt-4 sm:mt-0">
              <Flame className={cn("w-6 h-6", gameState.streak > 0 ? "text-orange-500 fill-orange-500 animate-pulse" : "text-muted-foreground")} />
              <span className="font-bold text-xl text-orange-600">{gameState.streak}</span>
              <span className="text-xs uppercase tracking-wider text-primary font-bold">Streak</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-white border-2 border-dashed border-primary rounded-xl p-6 text-center mt-4">
              <Badge variant="outline" className="mb-4 text-primary border-primary bg-primary/5">{problem.type} Magic</Badge>
              <p className="text-2xl font-serif font-bold text-foreground mb-6">{problem.question}</p>
              
              <form onSubmit={handleDailySubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto items-center">
                <Input 
                  value={dailyAnswer}
                  onChange={(e) => setDailyAnswer(e.target.value)}
                  placeholder="Your answer..."
                  disabled={hasPlayedToday}
                  className="text-lg py-6 text-center font-serif border-2 focus-visible:ring-primary"
                />
                <Button 
                  type="submit" 
                  disabled={hasPlayedToday || !dailyAnswer}
                  size="lg"
                  className="w-full sm:w-auto font-serif tracking-widest uppercase py-6"
                >
                  {hasPlayedToday ? "Completed" : "Submit"}
                </Button>
              </form>

              {hasPlayedToday && (
                <div className="mt-6 flex flex-col items-center animate-in slide-in-from-bottom-4">
                  {isCorrectToday ? (
                    <div className="flex items-center gap-2 text-green-600 font-bold text-lg bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                      <Check className="w-6 h-6" />
                      Brilliant! The magic answers to you!
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-red-600 font-bold text-lg bg-red-50 px-4 py-2 rounded-lg border border-red-200">
                      <X className="w-6 h-6" />
                      The magic fizzled. The correct answer was {problem.answer}. Try again tomorrow!
                    </div>
                  )}
                  <p className="text-sm text-muted-foreground mt-4">A new quest will appear at dawn.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Number Heroes */}
      <section className="relative bg-gradient-to-br from-secondary/20 via-background to-primary/10 rounded-3xl p-6 md:p-10 border-4 border-secondary/50 shadow-xl overflow-hidden">
        {/* Decorative corner ornaments */}
        <div className="pointer-events-none absolute -top-10 -left-10 w-40 h-40 rounded-full bg-secondary/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-primary/20 blur-3xl" />

        <div className="relative text-center mb-8">
          <Badge className="mb-3 bg-secondary text-secondary-foreground border-2 border-primary/30 shadow-md uppercase tracking-widest text-xs px-3 py-1">
            The Fellowship
          </Badge>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-3 drop-shadow-sm">
            Meet the Number Heroes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Ten brave digits guard the realms of Number Land. Wizards, knights, archers, and sages —
            each one ready to guide you on your quest.
          </p>
        </div>

        {/* Hero lineup image with framed treatment */}
        <div className="relative rounded-2xl bg-white/60 backdrop-blur-sm border-4 border-secondary/40 shadow-inner p-4 md:p-6 mb-8">
          <img
            src={numberHeroes}
            alt="The ten number heroes of Number Land"
            className="w-full h-auto object-contain transition-transform duration-700 hover:scale-[1.02]"
          />
        </div>

        {/* Character roles */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {[
            { n: "0", role: "Elf King", color: "from-emerald-400 to-emerald-600" },
            { n: "1", role: "Wizard", color: "from-purple-400 to-purple-600" },
            { n: "2", role: "Knight", color: "from-orange-400 to-orange-600" },
            { n: "3", role: "Princess", color: "from-pink-400 to-pink-600" },
            { n: "4", role: "Scholar", color: "from-blue-500 to-blue-700" },
            { n: "5", role: "Rogue", color: "from-teal-400 to-teal-600" },
            { n: "6", role: "Sage", color: "from-yellow-400 to-yellow-600" },
            { n: "7", role: "Ranger", color: "from-red-400 to-red-600" },
            { n: "8", role: "Viking", color: "from-sky-500 to-sky-700" },
            { n: "9", role: "Druid", color: "from-green-500 to-green-700" },
          ].map((hero) => (
            <div
              key={hero.n}
              className="group relative flex items-center gap-3 rounded-xl bg-white/80 border-2 border-secondary/30 p-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-primary/40 transition-all duration-200 cursor-default"
            >
              <div
                className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br text-white font-serif font-bold text-lg shadow-md ring-2 ring-white",
                  hero.color
                )}
              >
                {hero.n}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-serif font-bold text-primary text-sm leading-tight truncate">
                  {hero.role}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Hero of {hero.n}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Realms of Knowledge */}
      <section>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-primary mb-2">Realms of Knowledge</h2>
          <p className="text-muted-foreground">Journey through the three magical lands</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/lessons/integers">
            <Card className="overflow-hidden hover:-translate-y-2 transition-transform duration-300 cursor-pointer h-full border-4 border-white shadow-lg group">
              <div className="h-48 overflow-hidden">
                <img src="/images/integers-city.png" alt="Integers City" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardHeader className="bg-background/95 backdrop-blur z-10 border-t border-border">
                <CardTitle className="text-2xl text-primary group-hover:text-secondary transition-colors">Integers City</CardTitle>
                <CardDescription className="text-base">Master positive and negative whole numbers</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/lessons/fractions">
            <Card className="overflow-hidden hover:-translate-y-2 transition-transform duration-300 cursor-pointer h-full border-4 border-white shadow-lg group">
              <div className="h-48 overflow-hidden">
                <img src="/images/fraction-village.png" alt="Fraction Village" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardHeader className="bg-background/95 backdrop-blur z-10 border-t border-border">
                <CardTitle className="text-2xl text-primary group-hover:text-secondary transition-colors">Fraction Village</CardTitle>
                <CardDescription className="text-base">Discover the magic of parts and wholes</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/lessons/decimals">
            <Card className="overflow-hidden hover:-translate-y-2 transition-transform duration-300 cursor-pointer h-full border-4 border-white shadow-lg group">
              <div className="h-48 overflow-hidden">
                <img src="/images/decimal-kingdom.png" alt="Decimal Kingdom" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <CardHeader className="bg-background/95 backdrop-blur z-10 border-t border-border">
                <CardTitle className="text-2xl text-primary group-hover:text-secondary transition-colors">Decimal Kingdom</CardTitle>
                <CardDescription className="text-base">Uncover the secrets of place values</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-white rounded-3xl p-8 shadow-sm border border-border">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif font-bold text-primary mb-2">Trophy Hall</h2>
          <p className="text-muted-foreground">Unlock badges as you complete your quest</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievementsDef.map(ach => {
            const isUnlocked = gameState.achievements.includes(ach.id);
            return (
              <div 
                key={ach.id} 
                className={cn(
                  "flex flex-col items-center p-6 rounded-2xl border-2 transition-all duration-300 text-center",
                  isUnlocked 
                    ? "bg-gradient-to-b from-[#fff8e1] to-[#ffe0b2] border-secondary shadow-md hover:-translate-y-1" 
                    : "bg-muted/30 border-muted grayscale opacity-70"
                )}
              >
                <div className="mb-4">
                  {getIconForAchievement(ach.id)}
                </div>
                <h3 className={cn("font-serif font-bold mb-2", isUnlocked ? "text-primary" : "text-muted-foreground")}>
                  {ach.name}
                </h3>
                <p className="text-xs text-muted-foreground font-medium">{ach.description}</p>
                {isUnlocked ? (
                  <Badge variant="secondary" className="mt-4 bg-amber-100 text-amber-800 border-amber-300">Unlocked</Badge>
                ) : (
                  <Badge variant="outline" className="mt-4 text-muted-foreground"><Lock className="w-3 h-3 mr-1" /> Locked</Badge>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
