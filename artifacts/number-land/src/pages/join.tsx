import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Compass, Scroll } from "lucide-react";
import { setStudentSession } from "@/lib/student-session";

export default function JoinPage() {
  const [, setLocation] = useLocation();
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [groupName, setGroupName] = useState<string | null>(null);
  const [step, setStep] = useState<"code" | "name">("code");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  async function lookupCode() {
    setError(null);
    setLoading(true);
    try {
      const cleaned = code.trim().toUpperCase();
      if (!cleaned) {
        setError("Enter the access code your teacher gave you.");
        return;
      }
      const res = await fetch(`${baseUrl}/api/groups/${encodeURIComponent(cleaned)}`);
      if (res.status === 404) {
        setError("No class found with that code. Double-check it.");
        return;
      }
      if (!res.ok) {
        setError("Could not reach the keep. Try again in a moment.");
        return;
      }
      const data = await res.json();
      if (data.disabled) {
        setError("This class is currently closed by the teacher.");
        return;
      }
      setGroupName(data.name);
      setCode(cleaned);
      setStep("name");
    } finally {
      setLoading(false);
    }
  }

  async function joinClass() {
    setError(null);
    setLoading(true);
    try {
      const trimmed = name.trim();
      if (!trimmed) {
        setError("Enter your name so your teacher can find your scores.");
        return;
      }
      const res = await fetch(`${baseUrl}/api/groups/${encodeURIComponent(code)}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });
      if (!res.ok) {
        setError("Could not join the class. Try again.");
        return;
      }
      const session = await res.json();
      setStudentSession({
        id: session.id,
        name: session.name,
        groupCode: session.groupCode,
        sessionToken: session.sessionToken,
      });
      setLocation("/quizzes");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto py-12 animate-in fade-in duration-500">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary text-secondary-foreground border-4 border-white shadow-lg mb-6">
          <Compass className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-3">Enter the Realm</h1>
        <p className="text-muted-foreground text-lg">Join your classroom expedition with the code your teacher shared.</p>
      </div>

      <Card className="shadow-xl border-2 border-secondary/30 bg-gradient-to-b from-amber-50 to-white">
        <CardHeader>
          <CardTitle className="font-serif text-2xl text-primary flex items-center gap-2">
            <Scroll className="w-6 h-6" />
            {step === "code" ? "Enter Access Code" : `Joining ${groupName}`}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {step === "code" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="code-input" className="font-serif font-bold">Class Access Code</Label>
                <Input
                  id="code-input"
                  data-testid="input-class-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="e.g. WIZRD2"
                  maxLength={12}
                  className="text-center font-mono text-2xl tracking-[0.4em] h-14 uppercase"
                  onKeyDown={(e) => e.key === "Enter" && lookupCode()}
                />
              </div>
              {error && <p className="text-sm text-destructive font-medium" data-testid="text-join-error">{error}</p>}
              <Button
                data-testid="button-find-class"
                onClick={lookupCode}
                disabled={loading}
                className="w-full h-12 text-base font-serif font-bold"
                size="lg"
              >
                {loading ? "Searching..." : "Find My Class"}
              </Button>
            </>
          )}

          {step === "name" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="name-input" className="font-serif font-bold">Your Name</Label>
                <Input
                  id="name-input"
                  data-testid="input-student-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="How your teacher will see you"
                  maxLength={80}
                  className="h-12 text-base"
                  onKeyDown={(e) => e.key === "Enter" && joinClass()}
                />
                <p className="text-xs text-muted-foreground">You'll be able to take quizzes and your scores will appear on the class dashboard.</p>
              </div>
              {error && <p className="text-sm text-destructive font-medium">{error}</p>}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => { setStep("code"); setError(null); }}
                  className="flex-1"
                  disabled={loading}
                >
                  Back
                </Button>
                <Button
                  data-testid="button-join-class"
                  onClick={joinClass}
                  disabled={loading}
                  className="flex-1 font-serif font-bold"
                >
                  {loading ? "Joining..." : "Begin Quest"}
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <div className="text-center mt-8 text-sm text-muted-foreground">
        Are you a teacher? <a href={`${baseUrl}/admin`} className="text-primary font-bold hover:underline">Create a class</a>
      </div>
    </div>
  );
}
