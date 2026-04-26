import { useEffect } from "react";
import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Pizza, Clock, CupSoda, BookOpen } from "lucide-react";
import divider from "@/assets/ornamental-divider.png";

export default function FractionsLesson() {
  const { markLessonVisited } = useGameState();

  useEffect(() => {
    markLessonVisited("fractions");
    window.scrollTo(0, 0);
  }, [markLessonVisited]);

  return (
    <article className="max-w-4xl mx-auto pb-16 animate-in fade-in duration-700">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" className="-ml-4 text-muted-foreground hover:text-primary transition-all hover:-translate-x-1">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Hub
          </Button>
        </Link>
        <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 uppercase tracking-widest text-xs font-bold py-1">
          Chapter II
        </Badge>
      </div>

      <div className="relative rounded-3xl overflow-hidden mb-12 shadow-2xl border-4 border-secondary/40 group">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-90"></div>
        <img 
          src="/images/fraction-village.png" 
          alt="Fraction Village" 
          className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-end text-center p-8 pb-12">
          <Badge className="mb-4 bg-secondary text-secondary-foreground border border-white/20 shadow-lg uppercase tracking-widest text-sm px-4 py-1.5 animate-in slide-in-from-bottom-4 duration-500 delay-100">
            Realm of Parts
          </Badge>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-4 drop-shadow-lg filter animate-in slide-in-from-bottom-4 duration-500 delay-200">
            Fraction Village
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl drop-shadow-md animate-in slide-in-from-bottom-4 duration-500 delay-300">
            Discover the magic hidden within the pieces of a whole.
          </p>
        </div>
      </div>

      <div className="space-y-16">
        <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border-2 border-secondary/20 relative animate-in slide-in-from-bottom-8 duration-700 delay-100">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-background border-2 border-secondary/30 rounded-full p-3 shadow-md">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>

          <div className="prose prose-lg md:prose-xl max-w-none text-foreground mt-4">
            <p className="lead text-2xl text-center text-muted-foreground font-medium mb-12 italic font-serif">
              Welcome to Fraction Village, where every number is part of a whole!
            </p>

            <div className="flex flex-col items-center mb-8">
              <h2 className="text-3xl font-serif font-bold text-primary text-center m-0">What Is a Fraction?</h2>
              <img src={divider} alt="divider" className="w-48 opacity-70 mt-4 mb-2" />
            </div>
            
            <p className="text-center mb-8 text-lg">A fraction represents part of a whole. It is written as <strong>numerator / denominator</strong>.</p>
            
            <Card className="my-10 bg-[#fdfbf7] border-2 border-dashed border-secondary shadow-inner max-w-3xl mx-auto transform rotate-[0.5deg]">
              <CardContent className="p-8 text-center font-bold text-lg md:text-xl text-primary font-serif">
                In 3/4, the numerator is 3 (parts we have) and the denominator is 4 (total equal parts).
              </CardContent>
            </Card>

            <div className="flex flex-col items-center mb-8 mt-16">
              <h2 className="text-3xl font-serif font-bold text-primary text-center m-0">Equivalent Fractions</h2>
              <img src={divider} alt="divider" className="w-48 opacity-70 mt-4 mb-2" />
            </div>

            <p className="text-center text-lg mb-8">Different fractions can represent the same value. Multiply or divide top and bottom by the same number.</p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="bg-[#fff8e1]/50 border-secondary/30 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-serif font-bold text-primary mb-2">Multiplying</div>
                  <p className="font-mono text-lg text-muted-foreground">1/2 = 2/4 = 3/6 = 4/8</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/30 border-muted-foreground/20 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-serif font-bold text-slate-600 mb-2">Dividing</div>
                  <p className="font-mono text-lg text-muted-foreground">3/9 = 1/3</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mt-16">
              <div>
                <div className="flex flex-col items-center mb-6">
                  <h2 className="text-2xl font-serif font-bold text-primary text-center m-0">Adding & Subtracting</h2>
                  <div className="h-1 w-16 bg-secondary/50 rounded-full mt-4"></div>
                </div>
                <div className="space-y-4">
                  <Card className="bg-[#fdfbf7] border-primary/20 hover:border-primary/40 transition-colors">
                    <CardContent className="p-5">
                      <p className="font-bold text-primary mb-2">Same denominator</p>
                      <div className="bg-white/60 p-3 rounded font-mono text-center border border-border">2/5 + 1/5 = 3/5</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#fdfbf7] border-primary/20 hover:border-primary/40 transition-colors">
                    <CardContent className="p-5">
                      <p className="font-bold text-primary mb-2">Different denominators</p>
                      <div className="bg-white/60 p-3 rounded font-mono text-center border border-border text-sm">1/2 + 1/3 = 3/6 + 2/6 = 5/6</div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div>
                <div className="flex flex-col items-center mb-6">
                  <h2 className="text-2xl font-serif font-bold text-primary text-center m-0">Multiplying & Dividing</h2>
                  <div className="h-1 w-16 bg-secondary/50 rounded-full mt-4"></div>
                </div>
                <div className="space-y-4">
                  <Card className="bg-[#fdfbf7] border-primary/20 hover:border-primary/40 transition-colors">
                    <CardContent className="p-5">
                      <p className="font-bold text-primary mb-2">Multiplying Fractions</p>
                      <div className="bg-white/60 p-3 rounded font-mono text-center border border-border">2/3 × 4/5 = 8/15</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#fdfbf7] border-primary/20 hover:border-primary/40 transition-colors">
                    <CardContent className="p-5">
                      <p className="font-bold text-primary mb-2">Dividing (Flip & Multiply)</p>
                      <div className="bg-white/60 p-3 rounded font-mono text-center border border-border">3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8</div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center mb-10 mt-20">
              <h2 className="text-3xl font-serif font-bold text-primary text-center m-0">Real-World Magic</h2>
              <img src={divider} alt="divider" className="w-48 opacity-70 mt-4 mb-2" />
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-orange-100">
                    <Pizza className="w-8 h-8 text-orange-500" />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2">Pizza Slices</h3>
                  <p className="text-sm text-muted-foreground">3 out of 8 slices makes 3/8 of a whole pizza.</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-blue-100">
                    <Clock className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2">Time</h3>
                  <p className="text-sm text-muted-foreground">15 minutes is 1/4 of a full 60-minute hour.</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-yellow-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-yellow-200">
                    <CupSoda className="w-8 h-8 text-yellow-600" />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2">Recipes</h3>
                  <p className="text-sm text-muted-foreground">Measuring ingredients like half a cup (1/2).</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <Card className="bg-gradient-to-br from-primary to-[#1b5e20] text-primary-foreground border-4 border-secondary/50 shadow-2xl overflow-hidden relative">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
          <CardContent className="p-12 text-center relative z-10 flex flex-col items-center">
            <Badge variant="outline" className="text-white border-white/30 bg-white/10 mb-6 font-bold tracking-widest px-4 py-1">
              Prove Your Worth
            </Badge>
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-4 drop-shadow-md">
              Ready to test what you learned?
            </h3>
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
              Face the Trial of Fractions to earn your badge and prove your mastery over the realm.
            </p>
            <Link href="/quizzes/fractions">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-serif tracking-widest text-lg px-10 py-6 h-auto shadow-xl hover:shadow-secondary/50 hover:-translate-y-1 transition-all duration-300">
                Take the Fractions Trial
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t-2 border-border/60">
          <Link href="/lessons/integers">
            <Button variant="outline" className="font-serif text-lg tracking-wide py-6 px-6 bg-white hover:bg-muted group">
              <ArrowLeft className="w-5 h-5 mr-3 transition-transform group-hover:-translate-x-1 text-primary" />
              Prev Realm: Integers
            </Button>
          </Link>
          <Link href="/lessons/decimals">
            <Button variant="outline" className="font-serif text-lg tracking-wide py-6 px-6 bg-white hover:bg-muted group">
              Next Realm: Decimals
              <ArrowRight className="w-5 h-5 ml-3 transition-transform group-hover:translate-x-1 text-primary" />
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
