import { useEffect } from "react";
import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function IntegersLesson() {
  const { markLessonVisited } = useGameState();

  useEffect(() => {
    markLessonVisited("integers");
  }, [markLessonVisited]);

  return (
    <article className="max-w-4xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
      <Link href="/">
        <Button variant="ghost" className="mb-6 -ml-4 text-muted-foreground hover:text-primary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Hub
        </Button>
      </Link>

      <div className="rounded-3xl overflow-hidden mb-10 shadow-xl border-4 border-white">
        <img 
          src="/images/integers-city.png" 
          alt="Integers City" 
          className="w-full h-[300px] md:h-[400px] object-cover"
        />
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border prose prose-lg md:prose-xl max-w-none prose-headings:font-serif prose-headings:text-primary prose-a:text-secondary hover:prose-a:text-primary transition-colors">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-4">
          <span className="text-5xl">🌆</span> Integers City
        </h1>
        <p className="lead text-xl text-muted-foreground font-medium mb-8">
          Welcome to Integers City! Here you'll learn all about whole numbers and their negative counterparts.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">What Are Integers?</h2>
        <p>Integers are whole numbers that can be positive, negative, or zero. They do not include fractions or decimals.</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-primary">
          <li><strong>Positive integers:</strong> 1, 2, 3, 4, 5, ...</li>
          <li><strong>Negative integers:</strong> -1, -2, -3, -4, -5, ...</li>
          <li><strong>Zero:</strong> 0 (neither positive nor negative)</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">The Number Line</h2>
        <p>Integers can be placed on a number line. Negative numbers are to the left of zero, and positive numbers are to the right.</p>
        <Card className="my-6 bg-[#fdfbf7] border-primary/20">
          <CardContent className="p-6 text-center font-mono text-xl md:text-2xl font-bold text-primary">
            ← ... -3, -2, -1, <span className="text-secondary">0</span>, 1, 2, 3 ... →
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Adding & Subtracting Integers</h2>
        <ul className="list-disc pl-6 space-y-3 marker:text-primary">
          <li><strong>Same signs</strong> → add the values, keep the sign. <br/><span className="text-muted-foreground italic">Example: (-3) + (-5) = -8</span></li>
          <li><strong>Different signs</strong> → subtract smaller from larger, keep sign of larger. <br/><span className="text-muted-foreground italic">Example: (-7) + 4 = -3</span></li>
          <li><strong>Subtracting a negative</strong> is the same as adding. <br/><span className="text-muted-foreground italic">Example: 5 - (-2) = 5 + 2 = 7</span></li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Multiplying & Dividing Integers</h2>
        <ul className="list-disc pl-6 space-y-3 marker:text-primary">
          <li><strong>Same signs</strong> → result is positive. <br/><span className="text-muted-foreground italic">Example: (-4) × (-3) = 12</span></li>
          <li><strong>Different signs</strong> → result is negative. <br/><span className="text-muted-foreground italic">Example: 6 × (-2) = -12</span></li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Real-World Examples</h2>
        <Card className="my-6 bg-gradient-to-br from-[#fff8e1] to-[#ffe0b2] border-secondary/30">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-start gap-4">
              <span className="text-3xl">🌡️</span>
              <div>
                <strong>Temperature:</strong> -5°C means 5 degrees below zero.
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">💰</span>
              <div>
                <strong>Money:</strong> A debt of $20 can be written as -20.
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🏔️</span>
              <div>
                <strong>Elevation:</strong> Sea level = 0; Death Valley is about -86 m.
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center p-8 bg-muted/30 rounded-2xl border border-border">
          <h3 className="text-2xl font-bold mb-4 font-serif text-primary">Ready to test what you learned?</h3>
          <Link href="/quizzes/integers">
            <Button size="lg" className="font-serif tracking-widest text-lg px-8">
              Take the Integers Quiz
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
