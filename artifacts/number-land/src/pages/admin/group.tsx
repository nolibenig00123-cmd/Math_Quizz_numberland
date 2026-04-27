import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowLeft, Crown, Lock, Unlock, RefreshCw, Trophy, Users, Award, Activity } from "lucide-react";
import { getAdminToken } from "@/lib/student-session";

type QuizResult = {
  id: number;
  studentId: number;
  quizId: string;
  score: number;
  total: number;
  completedAt: string;
};

type StudentSummary = {
  id: number;
  name: string;
  joinedAt: string;
  results: QuizResult[];
  bestTotal: number;
  attempts: number;
};

type Dashboard = {
  group: { code: string; name: string; disabled: boolean; createdAt: string };
  students: StudentSummary[];
  stats: {
    studentCount: number;
    attemptCount: number;
    averagePercent: number;
    highestPercent: number;
  };
};

const QUIZ_LABELS: Record<string, string> = {
  integers: "Integers",
  fractions: "Fractions",
  decimals: "Decimals",
};

const QUIZ_IDS = ["integers", "fractions", "decimals"];

export default function AdminGroupPage() {
  const params = useParams<{ code: string }>();
  const code = (params.code || "").toUpperCase();
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [toggling, setToggling] = useState(false);
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
  const token = getAdminToken(code);

  async function loadDashboard() {
    if (!token) return;
    setRefreshing(true);
    try {
      const res = await fetch(`${baseUrl}/api/groups/${encodeURIComponent(code)}/dashboard`, {
        headers: { "x-admin-token": token },
      });
      if (res.status === 401) {
        setError("This device no longer has access to that class.");
        return;
      }
      if (res.status === 404) {
        setError("Class not found.");
        return;
      }
      if (!res.ok) {
        setError("Could not load the dashboard.");
        return;
      }
      const data = (await res.json()) as Dashboard;
      setDashboard(data);
      setError(null);
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadDashboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  async function toggleDisabled() {
    if (!dashboard || !token) return;
    setToggling(true);
    try {
      const res = await fetch(`${baseUrl}/api/groups/${encodeURIComponent(code)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify({ disabled: !dashboard.group.disabled }),
      });
      if (res.ok) await loadDashboard();
    } finally {
      setToggling(false);
    }
  }

  const sortedStudents = useMemo(() => {
    if (!dashboard) return [];
    return [...dashboard.students].sort((a, b) => b.bestTotal - a.bestTotal);
  }, [dashboard]);

  const joinUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    return `${window.location.origin}${baseUrl}/join`;
  }, [baseUrl]);

  if (!token) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center">
        <Lock className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
        <h1 className="font-serif text-3xl text-primary font-bold mb-2">Locked</h1>
        <p className="text-muted-foreground mb-6">This device doesn't have admin access for class <span className="font-mono font-bold">{code}</span>.</p>
        <Link href="/admin">
          <Button>Back to Teacher's Hall</Button>
        </Link>
      </div>
    );
  }

  if (loading) {
    return <div className="text-center py-16 text-muted-foreground italic">Summoning the dashboard...</div>;
  }

  if (error || !dashboard) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center">
        <p className="text-destructive mb-4">{error ?? "Unknown error"}</p>
        <Link href="/admin">
          <Button>Back to Teacher's Hall</Button>
        </Link>
      </div>
    );
  }

  const bestPerQuiz = (student: StudentSummary, quizId: string) => {
    const attempts = student.results.filter((r) => r.quizId === quizId);
    if (attempts.length === 0) return null;
    return attempts.reduce((acc, r) => (r.score / r.total > acc.score / acc.total ? r : acc));
  };

  return (
    <div className="max-w-6xl mx-auto py-8 animate-in fade-in duration-500">
      <Link href="/admin">
        <Button variant="ghost" className="mb-4 -ml-2">
          <ArrowLeft className="w-4 h-4 mr-2" /> All Classes
        </Button>
      </Link>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-secondary font-bold uppercase tracking-widest text-xs mb-2">
            <Crown className="w-4 h-4" /> Class Dashboard
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary">{dashboard.group.name}</h1>
          <p className="font-mono text-2xl tracking-[0.4em] text-secondary mt-2" data-testid="text-group-code">{dashboard.group.code}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="outline" onClick={loadDashboard} disabled={refreshing} data-testid="button-refresh">
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? "animate-spin" : ""}`} /> Refresh
          </Button>
          <Button
            variant={dashboard.group.disabled ? "default" : "outline"}
            onClick={toggleDisabled}
            disabled={toggling}
            data-testid="button-toggle-disabled"
          >
            {dashboard.group.disabled ? <Unlock className="w-4 h-4 mr-2" /> : <Lock className="w-4 h-4 mr-2" />}
            {dashboard.group.disabled ? "Re-open Class" : "Close Class"}
          </Button>
        </div>
      </div>

      <Card className="mb-8 bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
        <CardContent className="p-5 text-sm">
          <p className="font-serif font-bold text-primary mb-1">Share with students:</p>
          <p className="text-muted-foreground">
            Send them to <span className="font-mono text-foreground">{joinUrl}</span> and have them enter access code{" "}
            <span className="font-mono font-bold text-secondary">{dashboard.group.code}</span>.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<Users className="w-5 h-5" />} label="Students" value={String(dashboard.stats.studentCount)} />
        <StatCard icon={<Activity className="w-5 h-5" />} label="Attempts" value={String(dashboard.stats.attemptCount)} />
        <StatCard icon={<Award className="w-5 h-5" />} label="Avg Score" value={`${dashboard.stats.averagePercent}%`} />
        <StatCard icon={<Trophy className="w-5 h-5" />} label="Top Score" value={`${dashboard.stats.highestPercent}%`} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-2xl text-primary">Students</CardTitle>
        </CardHeader>
        <CardContent>
          {sortedStudents.length === 0 ? (
            <p className="text-muted-foreground text-center py-8 italic">No students have joined yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">#</TableHead>
                    <TableHead>Name</TableHead>
                    {QUIZ_IDS.map((q) => (
                      <TableHead key={q} className="text-center">{QUIZ_LABELS[q]}</TableHead>
                    ))}
                    <TableHead className="text-right">Attempts</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedStudents.map((s, i) => (
                    <TableRow key={s.id} data-testid={`row-student-${s.id}`}>
                      <TableCell className="font-mono text-muted-foreground">{i + 1}</TableCell>
                      <TableCell className="font-serif font-bold text-primary">{s.name}</TableCell>
                      {QUIZ_IDS.map((q) => {
                        const best = bestPerQuiz(s, q);
                        return (
                          <TableCell key={q} className="text-center">
                            {best ? (
                              <span className={best.score === best.total ? "font-bold text-emerald-600" : "font-mono"}>
                                {best.score}/{best.total}
                              </span>
                            ) : (
                              <span className="text-muted-foreground">—</span>
                            )}
                          </TableCell>
                        );
                      })}
                      <TableCell className="text-right text-muted-foreground">{s.attempts}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card className="border-2 border-secondary/20 bg-gradient-to-b from-amber-50/50 to-white">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 text-muted-foreground text-xs uppercase tracking-wider font-bold">
          {icon} {label}
        </div>
        <p className="font-serif text-3xl font-bold text-primary mt-2">{value}</p>
      </CardContent>
    </Card>
  );
}
