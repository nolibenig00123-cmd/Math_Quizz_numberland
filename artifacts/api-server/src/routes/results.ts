import { Router, type IRouter } from "express";
import { db, studentsTable, quizResultsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { SubmitQuizResultBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/quiz-results", async (req, res) => {
  const parsed = SubmitQuizResultBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid body", details: parsed.error.flatten() });
  }

  const { sessionToken, quizId, score, total } = parsed.data;

  const [student] = await db
    .select()
    .from(studentsTable)
    .where(eq(studentsTable.sessionToken, sessionToken))
    .limit(1);

  if (!student) return res.status(401).json({ error: "Invalid session" });

  const [result] = await db
    .insert(quizResultsTable)
    .values({
      studentId: student.id,
      quizId,
      score,
      total,
    })
    .returning();

  res.status(201).json({
    id: result.id,
    studentId: result.studentId,
    quizId: result.quizId,
    score: result.score,
    total: result.total,
    completedAt: result.completedAt.toISOString(),
  });
});

export default router;
