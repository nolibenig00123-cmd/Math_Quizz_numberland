import { useEffect } from "react";
import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function FractionsLesson() {
  const { markLessonVisited } = useGameState();

  useEffect(() => {
    markLessonVisited("fractions");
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
          src="/images/fraction-village.png" 
          alt="Fraction Village" 
          className="w-full h-[300px] md:h-[400px] object-cover"
        />
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border prose prose-lg md:prose-xl max-w-none prose-headings:font-serif prose-headings:text-primary prose-a:text-secondary hover:prose-a:text-primary transition-colors">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-4">
          <span className="text-5xl">🏡</span> Fraction Village
        </h1>
        <p className="lead text-xl text-muted-foreground font-medium mb-8">
          Welcome to Fraction Village, where every number is part of a whole!
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">What Is a Fraction?</h2>
        <p>A fraction represents part of a whole. It is written as <strong>numerator / denominator</strong>.</p>
        <Card className="my-6 bg-[#fdfbf7] border-primary/20">
          <CardContent className="p-6 text-center font-bold text-lg">
            In 3/4, the numerator is 3 (parts we have) and the denominator is 4 (total equal parts).
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Equivalent Fractions</h2>
        <p>Different fractions can represent the same value. Multiply or divide top and bottom by the same number.</p>
        <ul className="list-disc pl-6 space-y-2 marker:text-primary">
          <li>1/2 = 2/4 = 3/6 = 4/8</li>
          <li>3/9 = 1/3 (divide both by 3)</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Adding & Subtracting Fractions</h2>
        <ul className="list-disc pl-6 space-y-3 marker:text-primary">
          <li><strong>Same denominator:</strong> add or subtract numerators. <br/><span className="text-muted-foreground italic">Example: 2/5 + 1/5 = 3/5</span></li>
          <li><strong>Different denominators:</strong> find a common denominator first. <br/><span className="text-muted-foreground italic">Example: 1/2 + 1/3 = 3/6 + 2/6 = 5/6</span></li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Multiplying Fractions</h2>
        <p>Multiply the numerators and the denominators.</p>
        <Card className="my-4 bg-[#fdfbf7] border-primary/20">
          <CardContent className="p-6 text-center font-bold text-lg">
            2/3 × 4/5 = (2 × 4) / (3 × 5) = 8/15
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Dividing Fractions</h2>
        <p>Flip (invert) the second fraction and multiply.</p>
        <Card className="my-4 bg-[#fdfbf7] border-primary/20">
          <CardContent className="p-6 text-center font-bold text-lg">
            3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Real-World Examples</h2>
        <Card className="my-6 bg-gradient-to-br from-[#fff8e1] to-[#ffe0b2] border-secondary/30">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-start gap-4">
              <span className="text-3xl">🍕</span>
              <div>
                <strong>Pizza slices:</strong> 3 out of 8 slices = 3/8.
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">⏰</span>
              <div>
                <strong>Time:</strong> 15 minutes is 1/4 of an hour.
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🥤</span>
              <div>
                <strong>Recipes:</strong> half a cup = 1/2 cup.
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center p-8 bg-muted/30 rounded-2xl border border-border">
          <h3 className="text-2xl font-bold mb-4 font-serif text-primary">Try it out!</h3>
          <Link href="/quizzes/fractions">
            <Button size="lg" className="font-serif tracking-widest text-lg px-8">
              Take the Fractions Quiz
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
