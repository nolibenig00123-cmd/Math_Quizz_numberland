import { useEffect } from "react";
import { Link } from "wouter";
import { useGameState } from "@/lib/game-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Thermometer, Wallet, Mountain, BookOpen } from "lucide-react";
import divider from "@/assets/ornamental-divider.png";

export default function IntegersLesson() {
  const { markLessonVisited } = useGameState();

  useEffect(() => {
    markLessonVisited("integers");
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
          Chapter I
        </Badge>
      </div>

      <div className="relative rounded-3xl overflow-hidden mb-12 shadow-2xl border-4 border-secondary/40 group">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-90"></div>
        <img 
          src="/images/integers-city.png" 
          alt="Integers City" 
          className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-end text-center p-8 pb-12">
          <Badge className="mb-4 bg-secondary text-secondary-foreground border border-white/20 shadow-lg uppercase tracking-widest text-sm px-4 py-1.5 animate-in slide-in-from-bottom-4 duration-500 delay-100">
            Realm of Wholes
          </Badge>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-4 drop-shadow-lg filter animate-in slide-in-from-bottom-4 duration-500 delay-200">
            Integers City
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-medium max-w-2xl drop-shadow-md animate-in slide-in-from-bottom-4 duration-500 delay-300">
            Master the balance of positive heights and negative depths.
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
              Welcome to Integers City! Here you'll learn all about whole numbers and their negative counterparts.
            </p>

            <div className="flex flex-col items-center mb-8">
              <h2 className="text-3xl font-serif font-bold text-primary text-center m-0">What Are Integers?</h2>
              <img src={divider} alt="divider" className="w-48 opacity-70 mt-4 mb-2" />
            </div>
            
            <p className="text-center mb-8 text-lg">Integers are whole numbers that can be positive, negative, or zero. They do not include fractions or decimals.</p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="bg-[#fff8e1]/50 border-secondary/30 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-serif font-bold text-green-600 mb-2">Positive</div>
                  <p className="font-mono text-lg text-muted-foreground">1, 2, 3, 4, 5...</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/30 border-muted-foreground/20 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-serif font-bold text-slate-600 mb-2">Zero</div>
                  <p className="font-mono text-lg text-muted-foreground">0</p>
                </CardContent>
              </Card>
              <Card className="bg-red-50/50 border-red-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-serif font-bold text-red-600 mb-2">Negative</div>
                  <p className="font-mono text-lg text-muted-foreground">-1, -2, -3, -4...</p>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-col items-center mb-8 mt-16">
              <h2 className="text-3xl font-serif font-bold text-primary text-center m-0">The Number Line</h2>
              <img src={divider} alt="divider" className="w-48 opacity-70 mt-4 mb-2" />
            </div>

            <p className="text-center text-lg mb-8">Integers can be placed on a number line. Negative numbers are to the left of zero, and positive numbers are to the right.</p>
            
            <div className="relative p-8 my-10 bg-[#fdfbf7] rounded-xl border-2 border-dashed border-secondary shadow-inner mx-auto max-w-3xl transform rotate-[-0.5deg]">
              <div className="absolute top-0 left-4 w-4 h-4 bg-secondary/40 rounded-full -translate-y-1/2"></div>
              <div className="absolute top-0 right-4 w-4 h-4 bg-secondary/40 rounded-full -translate-y-1/2"></div>
              <div className="text-center font-mono text-2xl md:text-3xl font-bold text-primary tracking-widest whitespace-nowrap overflow-x-auto">
                <span className="text-muted-foreground/50">...</span> -3, -2, -1, <span className="text-secondary scale-125 inline-block mx-2">0</span>, 1, 2, 3 <span className="text-muted-foreground/50">...</span>
              </div>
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
                      <p className="font-bold text-primary mb-2">Same signs → add, keep sign</p>
                      <div className="bg-white/60 p-3 rounded font-mono text-center border border-border">(-3) + (-5) = -8</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#fdfbf7] border-primary/20 hover:border-primary/40 transition-colors">
                    <CardContent className="p-5">
                      <p className="font-bold text-primary mb-2">Different signs → subtract, keep larger</p>
                      <div className="bg-white/60 p-3 rounded font-mono text-center border border-border">(-7) + 4 = -3</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#fdfbf7] border-primary/20 hover:border-primary/40 transition-colors">
                    <CardContent className="p-5">
                      <p className="font-bold text-primary mb-2">Subtracting a negative = adding</p>
                      <div className="bg-white/60 p-3 rounded font-mono text-center border border-border">5 - (-2) = 5 + 2 = 7</div>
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
                      <p className="font-bold text-primary mb-2">Same signs → positive</p>
                      <div className="bg-white/60 p-3 rounded font-mono text-center border border-border">(-4) × (-3) = 12</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#fdfbf7] border-primary/20 hover:border-primary/40 transition-colors">
                    <CardContent className="p-5">
                      <p className="font-bold text-primary mb-2">Different signs → negative</p>
                      <div className="bg-white/60 p-3 rounded font-mono text-center border border-border">6 × (-2) = -12</div>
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
                  <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-blue-100">
                    <Thermometer className="w-8 h-8 text-blue-500" />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2">Temperature</h3>
                  <p className="text-sm text-muted-foreground">-5°C means 5 degrees below the freezing point.</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-emerald-100">
                    <Wallet className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2">Wealth & Debt</h3>
                  <p className="text-sm text-muted-foreground">A debt of 20 gold coins is written as -20.</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-2 border-primary/10 hover:border-primary/30 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-slate-200">
                    <Mountain className="w-8 h-8 text-slate-600" />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2">Elevation</h3>
                  <p className="text-sm text-muted-foreground">The deep caves sit at -86 meters below sea level.</p>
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
              Face the Trial of Integers to earn your badge and prove your mastery over the realm.
            </p>
            <Link href="/quizzes/integers">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-serif tracking-widest text-lg px-10 py-6 h-auto shadow-xl hover:shadow-secondary/50 hover:-translate-y-1 transition-all duration-300">
                Take the Integers Trial
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-8 border-t-2 border-border/60">
          <div></div> {/* Empty div for flex spacing since this is the first lesson */}
          <Link href="/lessons/fractions">
            <Button variant="outline" className="font-serif text-lg tracking-wide py-6 px-6 bg-white hover:bg-muted group">
              Next Realm: Fraction Village
              <ArrowRight className="w-5 h-5 ml-3 transition-transform group-hover:translate-x-1 text-primary" />
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
