import { useState, useEffect, useCallback } from "react";

export type StudentSession = {
  id: number;
  name: string;
  groupCode: string;
  sessionToken: string;
};

const STUDENT_KEY = "number_land_student";
const ADMIN_PREFIX = "number_land_admin_";

export function getStudentSession(): StudentSession | null {
  try {
    const raw = localStorage.getItem(STUDENT_KEY);
    return raw ? (JSON.parse(raw) as StudentSession) : null;
  } catch {
    return null;
  }
}

export function setStudentSession(session: StudentSession | null): void {
  if (session) {
    localStorage.setItem(STUDENT_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(STUDENT_KEY);
  }
  window.dispatchEvent(new Event("number-land:student-session-change"));
}

export function useStudentSession() {
  const [session, setSession] = useState<StudentSession | null>(() => getStudentSession());

  useEffect(() => {
    const handler = () => setSession(getStudentSession());
    window.addEventListener("number-land:student-session-change", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("number-land:student-session-change", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const signOut = useCallback(() => setStudentSession(null), []);

  return { session, signOut };
}

export function getAdminToken(code: string): string | null {
  return localStorage.getItem(ADMIN_PREFIX + code);
}

export function setAdminToken(code: string, token: string): void {
  localStorage.setItem(ADMIN_PREFIX + code, token);
}

export function clearAdminToken(code: string): void {
  localStorage.removeItem(ADMIN_PREFIX + code);
}

export function listAdminCodes(): string[] {
  const out: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(ADMIN_PREFIX)) {
      out.push(key.slice(ADMIN_PREFIX.length));
    }
  }
  return out;
}

export async function submitQuizResult(args: {
  quizId: string;
  score: number;
  total: number;
}): Promise<void> {
  const session = getStudentSession();
  if (!session) return;
  try {
    const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");
    const res = await fetch(`${baseUrl}/api/quiz-results`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionToken: session.sessionToken,
        quizId: args.quizId,
        score: args.score,
        total: args.total,
      }),
    });
    if (res.status === 401) {
      // Stale session — drop it
      setStudentSession(null);
    }
  } catch {
    // Best-effort; offline submission silently ignored
  }
}
