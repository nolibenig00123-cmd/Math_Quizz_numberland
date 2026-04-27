import { pgTable, serial, text, boolean, timestamp, integer, index } from "drizzle-orm/pg-core";

export const groupsTable = pgTable("groups", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  adminToken: text("admin_token").notNull().unique(),
  disabled: boolean("disabled").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const studentsTable = pgTable(
  "students",
  {
    id: serial("id").primaryKey(),
    groupCode: text("group_code")
      .notNull()
      .references(() => groupsTable.code, { onDelete: "cascade" }),
    name: text("name").notNull(),
    sessionToken: text("session_token").notNull().unique(),
    joinedAt: timestamp("joined_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("students_group_code_idx").on(t.groupCode)],
);

export const quizResultsTable = pgTable(
  "quiz_results",
  {
    id: serial("id").primaryKey(),
    studentId: integer("student_id")
      .notNull()
      .references(() => studentsTable.id, { onDelete: "cascade" }),
    quizId: text("quiz_id").notNull(),
    score: integer("score").notNull(),
    total: integer("total").notNull(),
    completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("quiz_results_student_idx").on(t.studentId)],
);

export type Group = typeof groupsTable.$inferSelect;
export type Student = typeof studentsTable.$inferSelect;
export type QuizResult = typeof quizResultsTable.$inferSelect;
