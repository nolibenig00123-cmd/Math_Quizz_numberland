import { useEffect } from "react";
import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function DecimalsLesson() {
  const { markLessonVisited } = useGameState();

  useEffect(() => {
    markLessonVisited("decimals");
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
          src="/images/decimal-kingdom.png" 
          alt="Decimal Kingdom" 
          className="w-full h-[300px] md:h-[400px] object-cover"
        />
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border prose prose-lg md:prose-xl max-w-none prose-headings:font-serif prose-headings:text-primary prose-a:text-secondary hover:prose-a:text-primary transition-colors">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-4">
          <span className="text-5xl">👑</span> Decimal Kingdom
        </h1>
        <p className="lead text-xl text-muted-foreground font-medium mb-8">
          Welcome to Decimal Kingdom! Here numbers stretch beyond whole values to capture every tiny part.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">What Are Decimals?</h2>
        <p>Decimals are another way of writing fractions whose denominators are 10, 100, 1000, and so on. The decimal point separates whole numbers from parts.</p>
        <Card className="my-6 bg-[#fdfbf7] border-primary/20">
          <CardContent className="p-6 text-center font-bold text-lg">
            3.25 = three and twenty-five hundredths = 3 + 2/10 + 5/100
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Place Values</h2>
        <ul className="list-disc pl-6 space-y-2 marker:text-primary">
          <li><strong>1st place</strong> after the point → tenths (1/10)</li>
          <li><strong>2nd place</strong> after the point → hundredths (1/100)</li>
          <li><strong>3rd place</strong> after the point → thousandths (1/1000)</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Adding & Subtracting Decimals</h2>
        <p>Line up the decimal points, then add or subtract as usual.</p>
        <Card className="my-4 bg-[#fdfbf7] border-primary/20 w-fit mx-auto">
          <CardContent className="p-6 font-mono text-xl font-bold text-center leading-loose">
            <div>&nbsp;4.50</div>
            <div>+ 1.25</div>
            <div className="border-t-2 border-primary w-24 mx-auto my-1"></div>
            <div>&nbsp;5.75</div>
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Multiplying Decimals</h2>
        <p>Multiply as if there were no decimal points, then count the total decimal places in the factors and place the point in the answer.</p>
        <Card className="my-4 bg-[#fdfbf7] border-primary/20">
          <CardContent className="p-6 text-center font-bold text-lg">
            0.4 × 0.3 = 0.12 <span className="text-muted-foreground font-normal italic">(2 decimal places total)</span>
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Dividing Decimals</h2>
        <p>Move the decimal in the divisor to make it a whole number, and shift the dividend's decimal the same number of places.</p>
        <Card className="my-4 bg-[#fdfbf7] border-primary/20">
          <CardContent className="p-6 text-center font-bold text-lg">
            7.5 ÷ 0.5 &nbsp;→&nbsp; 75 ÷ 5 = 15
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold mt-10 mb-4 border-b-2 border-primary/20 pb-2">Real-World Examples</h2>
        <Card className="my-6 bg-gradient-to-br from-[#fff8e1] to-[#ffe0b2] border-secondary/30">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-start gap-4">
              <span className="text-3xl">💵</span>
              <div>
                <strong>Money:</strong> $4.99 means 4 dollars and 99 cents.
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">📏</span>
              <div>
                <strong>Measurement:</strong> 1.75 meters of rope.
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">⛽</span>
              <div>
                <strong>Fuel:</strong> 12.4 liters of gasoline.
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center p-8 bg-muted/30 rounded-2xl border border-border">
          <h3 className="text-2xl font-bold mb-4 font-serif text-primary">Show what you know!</h3>
          <Link href="/quizzes/decimals">
            <Button size="lg" className="font-serif tracking-widest text-lg px-8">
              Take the Decimals Quiz
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
