import { Router, type IRouter } from "express";
import { db, groupsTable, studentsTable, quizResultsTable } from "@workspace/db";
import { and, eq } from "drizzle-orm";
import {
  CreateGroupBody,
  UpdateGroupBody,
  JoinGroupBody,
} from "@workspace/api-zod";
import { generateGroupCode, generateToken } from "../lib/codes";

const router: IRouter = Router();

async function generateUniqueCode(): Promise<string> {
  for (let i = 0; i < 10; i++) {
    const code = generateGroupCode(6);
    const existing = await db
      .select({ id: groupsTable.id })
      .from(groupsTable)
      .where(eq(groupsTable.code, code))
      .limit(1);
    if (existing.length === 0) return code;
  }
  // fall back to longer code
  return generateGroupCode(8);
}

router.post("/groups", async (req, res) => {
  const parsed = CreateGroupBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid body", details: parsed.error.flatten() });
  }
  const code = await generateUniqueCode();
  const adminToken = generateToken();
  const [group] = await db
    .insert(groupsTable)
    .values({ code, adminToken, name: parsed.data.name })
    .returning();
  res.status(201).json({
    code: group.code,
    name: group.name,
    disabled: group.disabled,
    createdAt: group.createdAt.toISOString(),
    adminToken: group.adminToken,
  });
});

router.get("/groups/:code", async (req, res) => {
  const code = req.params.code.toUpperCase();
  const [group] = await db
    .select()
    .from(groupsTable)
    .where(eq(groupsTable.code, code))
    .limit(1);
  if (!group) return res.status(404).json({ error: "Group not found" });
  res.json({
    code: group.code,
    name: group.name,
    disabled: group.disabled,
    createdAt: group.createdAt.toISOString(),
  });
});

router.patch("/groups/:code", async (req, res) => {
  const code = req.params.code.toUpperCase();
  const adminToken = req.header("x-admin-token");
  if (!adminToken) return res.status(401).json({ error: "Missing admin token" });

  const parsed = UpdateGroupBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid body", details: parsed.error.flatten() });
  }

  const [group] = await db
    .select()
    .from(groupsTable)
    .where(eq(groupsTable.code, code))
    .limit(1);
  if (!group) return res.status(404).json({ error: "Group not found" });
  if (group.adminToken !== adminToken) {
    return res.status(401).json({ error: "Invalid admin token" });
  }

  const update: Partial<typeof groupsTable.$inferInsert> = {};
  if (parsed.data.disabled !== undefined) update.disabled = parsed.data.disabled;
  if (parsed.data.name !== undefined) update.name = parsed.data.name;

  if (Object.keys(update).length === 0) {
    return res.json({
      code: group.code,
      name: group.name,
      disabled: group.disabled,
      createdAt: group.createdAt.toISOString(),
    });
  }

  const [updated] = await db
    .update(groupsTable)
    .set(update)
    .where(eq(groupsTable.code, code))
    .returning();

  res.json({
    code: updated.code,
    name: updated.name,
    disabled: updated.disabled,
    createdAt: updated.createdAt.toISOString(),
  });
});

router.post("/groups/:code/students", async (req, res) => {
  const code = req.params.code.toUpperCase();
  const parsed = JoinGroupBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid body", details: parsed.error.flatten() });
  }

  const [group] = await db
    .select()
    .from(groupsTable)
    .where(eq(groupsTable.code, code))
    .limit(1);
  if (!group) return res.status(404).json({ error: "Group not found" });
  if (group.disabled) return res.status(403).json({ error: "Group is disabled" });

  const sessionToken = generateToken();
  const [student] = await db
    .insert(studentsTable)
    .values({
      groupCode: group.code,
      name: parsed.data.name,
      sessionToken,
    })
    .returning();

  res.status(201).json({
    id: student.id,
    name: student.name,
    groupCode: student.groupCode,
    sessionToken: student.sessionToken,
  });
});

router.get("/groups/:code/dashboard", async (req, res) => {
  const code = req.params.code.toUpperCase();
  const adminToken = req.header("x-admin-token");
  if (!adminToken) return res.status(401).json({ error: "Missing admin token" });

  const [group] = await db
    .select()
    .from(groupsTable)
    .where(eq(groupsTable.code, code))
    .limit(1);
  if (!group) return res.status(404).json({ error: "Group not found" });
  if (group.adminToken !== adminToken) {
    return res.status(401).json({ error: "Invalid admin token" });
  }

  const students = await db
    .select()
    .from(studentsTable)
    .where(eq(studentsTable.groupCode, group.code));

  const studentIds = students.map((s) => s.id);
  let allResults: (typeof quizResultsTable.$inferSelect)[] = [];
  if (studentIds.length > 0) {
    allResults = await db.select().from(quizResultsTable);
    allResults = allResults.filter((r) => studentIds.includes(r.studentId));
  }

  const summaries = students.map((s) => {
    const results = allResults
      .filter((r) => r.studentId === s.id)
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
    // Best per-quiz: keep highest score per quizId
    const bestByQuiz = new Map<string, typeof results[number]>();
    for (const r of results) {
      const existing = bestByQuiz.get(r.quizId);
      const pct = r.score / r.total;
      if (!existing || pct > existing.score / existing.total) {
        bestByQuiz.set(r.quizId, r);
      }
    }
    const bestTotal = Array.from(bestByQuiz.values()).reduce((acc, r) => acc + r.score, 0);
    return {
      id: s.id,
      name: s.name,
      joinedAt: s.joinedAt.toISOString(),
      results: results.map((r) => ({
        id: r.id,
        studentId: r.studentId,
        quizId: r.quizId,
        score: r.score,
        total: r.total,
        completedAt: r.completedAt.toISOString(),
      })),
      bestTotal,
      attempts: results.length,
    };
  });

  // Stats: average and highest percent across all attempts
  let averagePercent = 0;
  let highestPercent = 0;
  if (allResults.length > 0) {
    const pcts = allResults.map((r) => (r.score / r.total) * 100);
    averagePercent = pcts.reduce((a, b) => a + b, 0) / pcts.length;
    highestPercent = Math.max(...pcts);
  }

  res.json({
    group: {
      code: group.code,
      name: group.name,
      disabled: group.disabled,
      createdAt: group.createdAt.toISOString(),
    },
    students: summaries,
    stats: {
      studentCount: students.length,
      attemptCount: allResults.length,
      averagePercent: Math.round(averagePercent * 10) / 10,
      highestPercent: Math.round(highestPercent * 10) / 10,
    },
  });
});

export default router;
