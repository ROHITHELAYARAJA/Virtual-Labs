"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Database, InitSqlJsStatic, SqlJsStatic, SqlValue } from "sql.js";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Copy,
  Database as DatabaseIcon,
  Download,
  Eye,
  Info,
  KeyRound,
  Link2,
  Loader2,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  RotateCcw,
  Table as TableIcon,
  Terminal,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export type QueryStatementType =
  | "SELECT"
  | "INSERT"
  | "UPDATE"
  | "DELETE"
  | "CREATE"
  | "ALTER"
  | "DROP"
  | "VIEW"
  | "TRIGGER"
  | "INDEX"
  | "PRAGMA"
  | "TRANSACTION"
  | "EXPLAIN"
  | "OTHER";

export interface QueryResult {
  statement: string;
  type: QueryStatementType;
  columns?: string[];
  rows?: SqlValue[][];
  rowsModified?: number;
  message?: string;
  executionTimeMs: number;
  error?: string;
}

export interface SchemaColumn {
  cid: number;
  name: string;
  type: string;
  notNull: boolean;
  defaultValue: string | null;
  pk: boolean;
  isFk: boolean;
}

export interface SchemaObject {
  name: string;
  type: "table" | "view";
  rowCount: number | null;
  columns: SchemaColumn[];
}

export interface SqlCompilerProps {
  title?: string;
  subtitle?: string;
  initialSql?: string;
  presetQueries?: { label: string; sql: string; category?: string }[];
  currentExperimentId?: string;
}

// ============================================================================
// SEED DATABASE (SQLite 3 with Foreign Keys Enabled)
// ============================================================================

const SEED_SQL = `
CREATE TABLE Departments (
    dept_id INTEGER PRIMARY KEY,
    dept_name TEXT NOT NULL UNIQUE,
    hod_name TEXT NOT NULL,
    budget REAL NOT NULL CHECK (budget >= 0),
    location TEXT
);

CREATE TABLE Students (
    student_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    dept_id INTEGER NOT NULL,
    gpa REAL NOT NULL CHECK (gpa >= 0.0 AND gpa <= 4.0),
    enrollment_year INTEGER NOT NULL,
    FOREIGN KEY (dept_id) REFERENCES Departments(dept_id) ON DELETE CASCADE
);

CREATE TABLE Courses (
    course_id TEXT PRIMARY KEY,
    course_name TEXT NOT NULL,
    dept_id INTEGER NOT NULL,
    credits INTEGER NOT NULL CHECK (credits > 0),
    instructor TEXT NOT NULL,
    FOREIGN KEY (dept_id) REFERENCES Departments(dept_id) ON DELETE CASCADE
);

CREATE TABLE Enrollments (
    enrollment_id INTEGER PRIMARY KEY,
    student_id INTEGER NOT NULL,
    course_id TEXT NOT NULL,
    grade TEXT,
    semester TEXT NOT NULL,
    UNIQUE (student_id, course_id, semester),
    FOREIGN KEY (student_id) REFERENCES Students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES Courses(course_id) ON DELETE CASCADE
);

INSERT INTO Departments (dept_id, dept_name, hod_name, budget, location) VALUES
    (1, 'AI & Data Science', 'Dr. K. Raman', 920000.00, 'Turing Block'),
    (2, 'Computer Science & Engg', 'Dr. A. Joseph', 880000.00, 'Von Neumann Hall'),
    (3, 'Information Technology', 'Dr. R. Chandran', 740000.00, 'Lovelace Tower'),
    (4, 'Electronics & Comm', 'Dr. M. Lakshmi', 680000.00, 'Shannon Wing');

INSERT INTO Students (student_id, name, email, dept_id, gpa, enrollment_year) VALUES
    (101, 'Aarav Sharma', 'aarav.s@college.edu', 1, 3.88, 2024),
    (102, 'Diya Nair', 'diya.n@college.edu', 1, 3.94, 2024),
    (103, 'Rohan Varma', 'rohan.v@college.edu', 2, 3.65, 2023),
    (104, 'Ananya Iyer', 'ananya.i@college.edu', 2, 3.91, 2023),
    (105, 'Karthik Raja', 'karthik.r@college.edu', 3, 3.42, 2024),
    (106, 'Sneha Reddy', 'sneha.r@college.edu', 4, 3.78, 2023),
    (107, 'Vikram Patel', 'vikram.p@college.edu', 1, 3.55, 2024),
    (108, 'Meera Krishnan', 'meera.k@college.edu', 3, 3.72, 2022);

INSERT INTO Courses (course_id, course_name, dept_id, credits, instructor) VALUES
    ('AI201', 'Database Management Systems', 1, 4, 'Dr. K. Raman'),
    ('AI202', 'Machine Learning Foundations', 1, 4, 'Prof. S. Meena'),
    ('CS301', 'Operating Systems', 2, 3, 'Dr. A. Joseph'),
    ('CS302', 'Computer Networks', 2, 3, 'Prof. V. Gupta'),
    ('IT104', 'Web Application Engineering', 3, 3, 'Dr. R. Chandran'),
    ('EC201', 'Digital Signal Processing', 4, 4, 'Dr. M. Lakshmi');

INSERT INTO Enrollments (enrollment_id, student_id, course_id, grade, semester) VALUES
    (1, 101, 'AI201', 'A+', 'Fall 2024'),
    (2, 101, 'AI202', 'A', 'Fall 2024'),
    (3, 102, 'AI201', 'O', 'Fall 2024'),
    (4, 102, 'AI202', 'A+', 'Spring 2025'),
    (5, 103, 'CS301', 'B+', 'Fall 2024'),
    (6, 103, 'CS302', 'A', 'Spring 2025'),
    (7, 104, 'CS301', 'A+', 'Fall 2024'),
    (8, 104, 'AI201', 'O', 'Spring 2025'),
    (9, 105, 'IT104', 'A', 'Fall 2024'),
    (10, 106, 'EC201', 'A+', 'Fall 2024'),
    (11, 107, 'AI201', 'B+', 'Fall 2024'),
    (12, 108, 'IT104', NULL, 'Spring 2025');
`;

const DEFAULT_INITIAL_SQL = `-- Select students with their department details (SQLite 3 WASM)
SELECT
    s.student_id,
    s.name AS student_name,
    s.gpa,
    d.dept_name,
    d.location
FROM Students s
INNER JOIN Departments d ON s.dept_id = d.dept_id
WHERE s.gpa >= 3.60
ORDER BY s.gpa DESC;`;

// ============================================================================
// DEFAULT PRESETS (100% VALID SQLITE 3)
// ============================================================================

export const DEFAULT_DBMS_PRESETS = [
  {
    label: "DDL & Constraints",
    category: "DDL",
    sql: `-- 1. Create parent & child tables with CHECK + FOREIGN KEY constraints
CREATE TABLE Laboratories (
    lab_id INTEGER PRIMARY KEY,
    lab_name TEXT NOT NULL UNIQUE,
    capacity INTEGER NOT NULL CHECK (capacity > 0)
);

CREATE TABLE LabEquipment (
    equip_id INTEGER PRIMARY KEY,
    equip_name TEXT NOT NULL,
    lab_id INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE',
    FOREIGN KEY (lab_id) REFERENCES Laboratories(lab_id) ON DELETE CASCADE
);

-- 2. Alter schema dynamically
ALTER TABLE LabEquipment ADD COLUMN purchase_year INTEGER;

-- 3. Insert sample records
INSERT INTO Laboratories (lab_id, lab_name, capacity) VALUES (1, 'AI Compute Lab', 40);
INSERT INTO LabEquipment (equip_id, equip_name, lab_id, purchase_year) VALUES (501, 'GPU Workstation', 1, 2025);

-- 4. Inspect catalog
SELECT name, type FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY name;`,
  },
  {
    label: "DML & GROUP BY / HAVING",
    category: "DML",
    sql: `-- 1. Insert new student records
INSERT INTO Students (student_id, name, email, dept_id, gpa, enrollment_year) VALUES
    (109, 'Nikhil Rao', 'nikhil.r@college.edu', 1, 3.95, 2024),
    (110, 'Priya Menon', 'priya.m@college.edu', 2, 3.68, 2023);

-- 2. Aggregate GPA statistics per department
SELECT
    d.dept_name,
    COUNT(s.student_id) AS student_count,
    ROUND(AVG(s.gpa), 2) AS avg_gpa,
    MAX(s.gpa) AS top_gpa
FROM Departments d
INNER JOIN Students s ON d.dept_id = s.dept_id
GROUP BY d.dept_id, d.dept_name
HAVING COUNT(s.student_id) >= 2
ORDER BY avg_gpa DESC;`,
  },
  {
    label: "Multi-Table JOIN",
    category: "Joins",
    sql: `-- Students joined with departments, enrollments, and courses
SELECT
    s.student_id,
    s.name AS student_name,
    d.dept_name,
    c.course_id,
    c.course_name,
    e.grade,
    e.semester
FROM Students s
INNER JOIN Departments d ON s.dept_id = d.dept_id
INNER JOIN Enrollments e ON s.student_id = e.student_id
INNER JOIN Courses c ON e.course_id = c.course_id
ORDER BY s.gpa DESC, c.course_id ASC;`,
  },
  {
    label: "Subqueries & CTE",
    category: "Subquery",
    sql: `-- Students scoring above the overall average GPA using a CTE & scalar subquery
WITH DeptAverages AS (
    SELECT dept_id, ROUND(AVG(gpa), 2) AS dept_avg
    FROM Students
    GROUP BY dept_id
)
SELECT
    s.name,
    d.dept_name,
    s.gpa,
    da.dept_avg,
    ROUND((SELECT AVG(gpa) FROM Students), 2) AS campus_avg
FROM Students s
INNER JOIN Departments d ON s.dept_id = d.dept_id
INNER JOIN DeptAverages da ON s.dept_id = da.dept_id
WHERE s.gpa > (SELECT AVG(gpa) FROM Students)
ORDER BY s.gpa DESC;`,
  },
  {
    label: "Views & Triggers",
    category: "Views",
    sql: `-- 1. Create a reusable view
CREATE VIEW IF NOT EXISTS HighAchieversView AS
SELECT s.student_id, s.name, d.dept_name, s.gpa
FROM Students s
INNER JOIN Departments d ON s.dept_id = d.dept_id
WHERE s.gpa >= 3.80;

-- 2. Create an audit table & AFTER INSERT trigger
CREATE TABLE IF NOT EXISTS EnrollmentAudit (
    audit_id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    course_id TEXT NOT NULL,
    logged_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TRIGGER IF NOT EXISTS trg_enrollment_insert
AFTER INSERT ON Enrollments
BEGIN
    INSERT INTO EnrollmentAudit (student_id, course_id)
    VALUES (NEW.student_id, NEW.course_id);
END;

-- 3. Fire the trigger & query both view and audit log
INSERT OR IGNORE INTO Enrollments (enrollment_id, student_id, course_id, grade, semester)
VALUES (13, 105, 'AI201', 'A', 'Spring 2025');

SELECT * FROM HighAchieversView ORDER BY gpa DESC;
SELECT * FROM EnrollmentAudit;`,
  },
  {
    label: "Transactions & PRAGMA",
    category: "ACID",
    sql: `-- Verify foreign key enforcement
PRAGMA foreign_keys;

-- Atomic transaction with SAVEPOINT + ROLLBACK TO
BEGIN;
UPDATE Departments SET budget = budget + 50000 WHERE dept_id = 1;
SAVEPOINT sp_after_ai;
UPDATE Departments SET budget = budget - 20000 WHERE dept_id = 4;
ROLLBACK TO sp_after_ai;
RELEASE sp_after_ai;
COMMIT;

SELECT dept_id, dept_name, budget FROM Departments ORDER BY dept_id;`,
  },
];

const MAX_COLLECTED_ROWS = 10000;
const MAX_DISPLAY_ROWS = 500;

// ============================================================================
// SQLITE HELPER FUNCTIONS
// ============================================================================

function escapeSqliteIdent(name: string): string {
  return name.replace(/"/g, '""');
}

function stripLeadingSqlComments(sql: string): string {
  let rest = sql.trimStart();
  while (rest.length > 0) {
    if (rest.startsWith("--")) {
      const nl = rest.indexOf("\n");
      rest = nl === -1 ? "" : rest.slice(nl + 1).trimStart();
    } else if (rest.startsWith("/*")) {
      const end = rest.indexOf("*/");
      rest = end === -1 ? "" : rest.slice(end + 2).trimStart();
    } else {
      break;
    }
  }
  return rest;
}

function compactStatement(sql: string): string {
  const cleaned = stripLeadingSqlComments(sql).replace(/\s+/g, " ").trim();
  return cleaned || sql.replace(/\s+/g, " ").trim();
}

function detectStatementType(sql: string): QueryStatementType {
  const upper = stripLeadingSqlComments(sql).replace(/\s+/g, " ").toUpperCase();
  if (upper.startsWith("SELECT") || upper.startsWith("WITH") || upper.startsWith("VALUES")) {
    return "SELECT";
  }
  if (upper.startsWith("INSERT") || upper.startsWith("REPLACE")) return "INSERT";
  if (upper.startsWith("UPDATE")) return "UPDATE";
  if (upper.startsWith("DELETE")) return "DELETE";
  if (upper.startsWith("CREATE VIEW") || upper.startsWith("CREATE TEMP VIEW") || upper.startsWith("CREATE TEMPORARY VIEW")) {
    return "VIEW";
  }
  if (upper.startsWith("CREATE TRIGGER") || upper.startsWith("CREATE TEMP TRIGGER") || upper.startsWith("CREATE TEMPORARY TRIGGER")) {
    return "TRIGGER";
  }
  if (upper.startsWith("CREATE INDEX") || upper.startsWith("CREATE UNIQUE INDEX")) {
    return "INDEX";
  }
  if (upper.startsWith("CREATE")) return "CREATE";
  if (upper.startsWith("ALTER")) return "ALTER";
  if (upper.startsWith("DROP")) return "DROP";
  if (upper.startsWith("PRAGMA")) return "PRAGMA";
  if (
    upper.startsWith("BEGIN") ||
    upper.startsWith("COMMIT") ||
    upper.startsWith("END") ||
    upper.startsWith("ROLLBACK") ||
    upper.startsWith("SAVEPOINT") ||
    upper.startsWith("RELEASE")
  ) {
    return "TRANSACTION";
  }
  if (upper.startsWith("EXPLAIN")) return "EXPLAIN";
  return "OTHER";
}

function isDmlType(type: QueryStatementType): boolean {
  return type === "INSERT" || type === "UPDATE" || type === "DELETE";
}

function formatErrorMessage(err: unknown): string {
  if (err instanceof Error && err.message) return err.message;
  return String(err);
}

function formatSqlValue(value: SqlValue): string {
  if (value === null || value === undefined) return "NULL";
  if (value instanceof Uint8Array) {
    const preview = Array.from(value.slice(0, 8))
      .map((b) => b.toString(16).padStart(2, "0").toUpperCase())
      .join(" ");
    return `BLOB(${value.byteLength}B${value.byteLength > 0 ? `: ${preview}${value.byteLength > 8 ? "…" : ""}` : ""})`;
  }
  return String(value);
}

function escapeCsvCell(value: SqlValue): string {
  if (value === null || value === undefined) return "";
  const str = value instanceof Uint8Array ? formatSqlValue(value) : String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function readLiveSchema(db: Database): SchemaObject[] {
  const catalogRes = db.exec(
    "SELECT name, type FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY type ASC, name ASC;"
  );
  if (!catalogRes.length) return [];

  return catalogRes[0].values.map((row) => {
    const name = String(row[0]);
    const objType: "table" | "view" = String(row[1]) === "view" ? "view" : "table";
    const safeName = escapeSqliteIdent(name);

    const colRes = db.exec(`PRAGMA table_info("${safeName}");`);
    const fkCols = new Set<string>();

    if (objType === "table") {
      try {
        const fkRes = db.exec(`PRAGMA foreign_key_list("${safeName}");`);
        if (fkRes.length) {
          for (const fkRow of fkRes[0].values) {
            if (fkRow[3] !== null && fkRow[3] !== undefined) {
              fkCols.add(String(fkRow[3]));
            }
          }
        }
      } catch {
        // Ignore foreign_key_list errors on virtual/unusual tables
      }
    }

    const columns: SchemaColumn[] = colRes.length
      ? colRes[0].values.map((col) => {
          const colName = String(col[1]);
          return {
            cid: Number(col[0]),
            name: colName,
            type: String(col[2] || "ANY").toUpperCase(),
            notNull: Number(col[3]) === 1,
            defaultValue: col[4] === null || col[4] === undefined ? null : String(col[4]),
            pk: Number(col[5]) > 0,
            isFk: fkCols.has(colName),
          };
        })
      : [];

    let rowCount: number | null = null;
    try {
      const countRes = db.exec(`SELECT COUNT(*) FROM "${safeName}";`);
      if (countRes.length && countRes[0].values.length > 0) {
        rowCount = Number(countRes[0].values[0][0]);
      }
    } catch {
      rowCount = null;
    }

    return { name, type: objType, rowCount, columns };
  });
}

const MYSQL_COMPAT_VERSION = "8.0.36-VSB-MySQL-Sandbox";
const MYSQL_COMPAT_DB_NAME = "vsb_virtual_lab";
const MYSQL_COMPAT_USER = "student@localhost";

function formatLocalTimestamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function parseDateParts(value: SqlValue): { year: number; month: number; day: number } | null {
  if (value === null || value === undefined || value instanceof Uint8Array) return null;
  const text = String(value).trim();
  if (!text) return null;

  const isoMatch = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s].*)?$/);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]);
    const day = Number(isoMatch[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { year, month, day };
    }
    return null;
  }

  const parsed = new Date(text);
  if (Number.isNaN(parsed.getTime())) return null;
  return {
    year: parsed.getFullYear(),
    month: parsed.getMonth() + 1,
    day: parsed.getDate(),
  };
}

function concatMysqlValues(values: SqlValue[]): string | null {
  let out = "";
  for (const val of values) {
    if (val === null || val === undefined) return null;
    out += val instanceof Uint8Array ? formatSqlValue(val) : String(val);
  }
  return out;
}

function concatWsMysqlValues(separator: SqlValue, values: SqlValue[]): string | null {
  if (separator === null || separator === undefined) return null;
  const sep = separator instanceof Uint8Array ? formatSqlValue(separator) : String(separator);
  const parts: string[] = [];
  for (const val of values) {
    if (val !== null && val !== undefined) {
      parts.push(val instanceof Uint8Array ? formatSqlValue(val) : String(val));
    }
  }
  return parts.join(sep);
}

function isMysqlTruthy(cond: SqlValue): boolean {
  if (cond === null || cond === undefined) return false;
  if (typeof cond === "number") return cond !== 0;
  if (typeof cond === "string") return cond !== "" && cond !== "0";
  return Boolean(cond);
}

function registerMysqlCompatFunctions(db: Database): void {
  // Identity & server metadata
  db.create_function("VERSION", () => MYSQL_COMPAT_VERSION);
  db.create_function("DATABASE", () => MYSQL_COMPAT_DB_NAME);
  db.create_function("SCHEMA", () => MYSQL_COMPAT_DB_NAME);
  db.create_function("USER", () => MYSQL_COMPAT_USER);
  db.create_function("CURRENT_USER", () => MYSQL_COMPAT_USER);

  // Date & time functions
  db.create_function("NOW", () => formatLocalTimestamp(new Date()));
  db.create_function("CURRENT_TIMESTAMP", () => formatLocalTimestamp(new Date()));
  db.create_function("SYSDATE", () => formatLocalTimestamp(new Date()));
  db.create_function("CURDATE", () => formatLocalTimestamp(new Date()).slice(0, 10));
  db.create_function("CURTIME", () => formatLocalTimestamp(new Date()).slice(11, 19));
  db.create_function("YEAR", (d: SqlValue) => parseDateParts(d)?.year ?? null);
  db.create_function("MONTH", (d: SqlValue) => parseDateParts(d)?.month ?? null);
  db.create_function("DAY", (d: SqlValue) => parseDateParts(d)?.day ?? null);

  // String helpers (sql.js uses func.length for SQLite arity matching; 7+ args fall back to SQLite 3.44+ built-ins)
  db.create_function("CONCAT", (a: SqlValue) => concatMysqlValues([a]));
  db.create_function("CONCAT", (a: SqlValue, b: SqlValue) => concatMysqlValues([a, b]));
  db.create_function("CONCAT", (a: SqlValue, b: SqlValue, c: SqlValue) =>
    concatMysqlValues([a, b, c])
  );
  db.create_function("CONCAT", (a: SqlValue, b: SqlValue, c: SqlValue, d: SqlValue) =>
    concatMysqlValues([a, b, c, d])
  );
  db.create_function("CONCAT", (a: SqlValue, b: SqlValue, c: SqlValue, d: SqlValue, e: SqlValue) =>
    concatMysqlValues([a, b, c, d, e])
  );
  db.create_function(
    "CONCAT",
    (a: SqlValue, b: SqlValue, c: SqlValue, d: SqlValue, e: SqlValue, f: SqlValue) =>
      concatMysqlValues([a, b, c, d, e, f])
  );

  db.create_function("CONCAT_WS", (sep: SqlValue, a: SqlValue) => concatWsMysqlValues(sep, [a]));
  db.create_function("CONCAT_WS", (sep: SqlValue, a: SqlValue, b: SqlValue) =>
    concatWsMysqlValues(sep, [a, b])
  );
  db.create_function("CONCAT_WS", (sep: SqlValue, a: SqlValue, b: SqlValue, c: SqlValue) =>
    concatWsMysqlValues(sep, [a, b, c])
  );
  db.create_function(
    "CONCAT_WS",
    (sep: SqlValue, a: SqlValue, b: SqlValue, c: SqlValue, d: SqlValue) =>
      concatWsMysqlValues(sep, [a, b, c, d])
  );
  db.create_function(
    "CONCAT_WS",
    (sep: SqlValue, a: SqlValue, b: SqlValue, c: SqlValue, d: SqlValue, e: SqlValue) =>
      concatWsMysqlValues(sep, [a, b, c, d, e])
  );

  db.create_function("LEFT", (s: SqlValue, n: SqlValue) => {
    if (s === null || s === undefined || n === null || n === undefined) return null;
    const count = Math.trunc(Number(n));
    if (!Number.isFinite(count) || count <= 0) return "";
    const text = s instanceof Uint8Array ? formatSqlValue(s) : String(s);
    return text.slice(0, count);
  });
  db.create_function("RIGHT", (s: SqlValue, n: SqlValue) => {
    if (s === null || s === undefined || n === null || n === undefined) return null;
    const count = Math.trunc(Number(n));
    if (!Number.isFinite(count) || count <= 0) return "";
    const text = s instanceof Uint8Array ? formatSqlValue(s) : String(s);
    return text.slice(-count);
  });

  // Control flow & math helpers
  db.create_function("IF", (cond: SqlValue, whenTrue: SqlValue, whenFalse: SqlValue) =>
    isMysqlTruthy(cond) ? whenTrue : whenFalse
  );
  db.create_function("IFNULL", (a: SqlValue, b: SqlValue) =>
    a === null || a === undefined ? b : a
  );
  db.create_function("POW", (x: SqlValue, y: SqlValue) => {
    if (x === null || x === undefined || y === null || y === undefined) return null;
    const result = Math.pow(Number(x), Number(y));
    return Number.isFinite(result) ? result : null;
  });
}

function scanSqlSegments(
  sql: string,
  transformCode: (segment: string) => string
): string {
  let out = "";
  let codeStart = 0;
  let i = 0;

  while (i < sql.length) {
    const ch = sql[i];
    const next = sql[i + 1];

    if (ch === "-" && next === "-") {
      out += transformCode(sql.slice(codeStart, i));
      const nl = sql.indexOf("\n", i + 2);
      const end = nl === -1 ? sql.length : nl + 1;
      out += sql.slice(i, end);
      i = end;
      codeStart = i;
      continue;
    }

    if (ch === "/" && next === "*") {
      out += transformCode(sql.slice(codeStart, i));
      const close = sql.indexOf("*/", i + 2);
      const end = close === -1 ? sql.length : close + 2;
      out += sql.slice(i, end);
      i = end;
      codeStart = i;
      continue;
    }

    if (ch === "'" || ch === '"' || ch === "`") {
      out += transformCode(sql.slice(codeStart, i));
      const quote = ch;
      let j = i + 1;
      while (j < sql.length) {
        if (quote === "'" && sql[j] === "\\" && j + 1 < sql.length) {
          j += 2;
          continue;
        }
        if (sql[j] === quote) {
          if (sql[j + 1] === quote) {
            j += 2;
            continue;
          }
          j += 1;
          break;
        }
        j += 1;
      }
      out += sql.slice(i, j);
      i = j;
      codeStart = i;
      continue;
    }

    i += 1;
  }

  out += transformCode(sql.slice(codeStart));
  return out;
}

function splitSqlStatements(sql: string): string[] {
  const statements: string[] = [];
  let start = 0;
  let i = 0;

  while (i < sql.length) {
    const ch = sql[i];
    const next = sql[i + 1];

    if (ch === "-" && next === "-") {
      const nl = sql.indexOf("\n", i + 2);
      i = nl === -1 ? sql.length : nl + 1;
      continue;
    }

    if (ch === "/" && next === "*") {
      const close = sql.indexOf("*/", i + 2);
      i = close === -1 ? sql.length : close + 2;
      continue;
    }

    if (ch === "'" || ch === '"' || ch === "`") {
      const quote = ch;
      i += 1;
      while (i < sql.length) {
        if (quote === "'" && sql[i] === "\\" && i + 1 < sql.length) {
          i += 2;
          continue;
        }
        if (sql[i] === quote) {
          if (sql[i + 1] === quote) {
            i += 2;
            continue;
          }
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }

    if (ch === ";") {
      statements.push(sql.slice(start, i));
      start = i + 1;
    }
    i += 1;
  }

  if (start < sql.length) {
    statements.push(sql.slice(start));
  }

  return statements;
}

function splitTopLevelCommas(body: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  let i = 0;

  while (i < body.length) {
    const ch = body[i];
    const next = body[i + 1];

    if (ch === "-" && next === "-") {
      const nl = body.indexOf("\n", i + 2);
      i = nl === -1 ? body.length : nl + 1;
      continue;
    }

    if (ch === "/" && next === "*") {
      const close = body.indexOf("*/", i + 2);
      i = close === -1 ? body.length : close + 2;
      continue;
    }

    if (ch === "'" || ch === '"' || ch === "`") {
      const quote = ch;
      i += 1;
      while (i < body.length) {
        if (quote === "'" && body[i] === "\\" && i + 1 < body.length) {
          i += 2;
          continue;
        }
        if (body[i] === quote) {
          if (body[i + 1] === quote) {
            i += 2;
            continue;
          }
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }

    if (ch === "(") depth += 1;
    else if (ch === ")" && depth > 0) depth -= 1;
    else if (ch === "," && depth === 0) {
      parts.push(body.slice(start, i));
      start = i + 1;
    }
    i += 1;
  }

  parts.push(body.slice(start));
  return parts;
}

function findMatchingCloseParen(sql: string, openParenIdx: number): number {
  let depth = 0;
  let i = openParenIdx;

  while (i < sql.length) {
    const ch = sql[i];
    const next = sql[i + 1];

    if (ch === "-" && next === "-") {
      const nl = sql.indexOf("\n", i + 2);
      i = nl === -1 ? sql.length : nl + 1;
      continue;
    }

    if (ch === "/" && next === "*") {
      const close = sql.indexOf("*/", i + 2);
      i = close === -1 ? sql.length : close + 2;
      continue;
    }

    if (ch === "'" || ch === '"' || ch === "`") {
      const quote = ch;
      i += 1;
      while (i < sql.length) {
        if (quote === "'" && sql[i] === "\\" && i + 1 < sql.length) {
          i += 2;
          continue;
        }
        if (sql[i] === quote) {
          if (sql[i + 1] === quote) {
            i += 2;
            continue;
          }
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }

    if (ch === "(") depth += 1;
    else if (ch === ")") {
      depth -= 1;
      if (depth === 0) return i;
    }
    i += 1;
  }

  return -1;
}

function normalizeMysqlDataTypes(segment: string): string {
  return segment
    .replace(/\b(?:BIG|MEDIUM|SMALL|TINY)?INT\s*\(\s*\d+\s*\)/gi, "INTEGER")
    .replace(/\b(?:BIG|MEDIUM|SMALL|TINY)INT\b/gi, "INTEGER")
    .replace(/\bUNSIGNED\b/gi, "")
    .replace(/\bDOUBLE(?:\s+PRECISION)?\b/gi, "REAL")
    .replace(/\bDATETIME(?:\s*\(\s*\d+\s*\))?\b/gi, "TEXT")
    .replace(/\bON\s+UPDATE\s+CURRENT_TIMESTAMP(?:\s*\(\s*\))?\b/gi, "");
}

function stripMysqlTableOptions(suffix: string): string {
  const cleaned = suffix
    .replace(/\bENGINE\s*=\s*[A-Za-z0-9_]+/gi, "")
    .replace(/\bAUTO_INCREMENT\s*=\s*\d+/gi, "")
    .replace(/\b(?:DEFAULT\s+)?(?:CHARSET|CHARACTER\s+SET)\s*=?\s*[A-Za-z0-9_-]+/gi, "")
    .replace(/\b(?:DEFAULT\s+)?COLLATE\s*=?\s*[A-Za-z0-9_-]+/gi, "")
    .replace(/\bROW_FORMAT\s*=\s*[A-Za-z0-9_]+/gi, "")
    .replace(/\bAVG_ROW_LENGTH\s*=\s*\d+/gi, "")
    .replace(/\bCHECKSUM\s*=\s*\d+/gi, "")
    .replace(/\bKEY_BLOCK_SIZE\s*=\s*\d+/gi, "")
    .replace(/\bPACK_KEYS\s*=\s*[A-Za-z0-9_]+/gi, "")
    .replace(/\bSTATS_PERSISTENT\s*=\s*\d+/gi, "")
    .replace(/\bCOMMENT\s*=?\s*'(?:\\'|''|[^'])*'/gi, "")
    .replace(/\bCOMPRESSION\s*=\s*'(?:\\'|''|[^'])*'/gi, "")
    .replace(/,/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned ? ` ${cleaned}` : "";
}

function normalizeCreateTableStatement(stmt: string): string {
  const headerMatch = stmt.match(
    /^CREATE\s+(?:(?:TEMP|TEMPORARY)\s+)?TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:`[^`]+`|"[^"]+"|[A-Za-z0-9_.$]+)\s*\(/i
  );
  if (!headerMatch) return stmt;

  const openParenIdx = headerMatch[0].length - 1;
  const closeParenIdx = findMatchingCloseParen(stmt, openParenIdx);
  if (closeParenIdx === -1) return stmt;

  const prefix = stmt.slice(0, openParenIdx + 1);
  const body = stmt.slice(openParenIdx + 1, closeParenIdx);
  const suffix = stripMysqlTableOptions(stmt.slice(closeParenIdx + 1));

  const rawDefs = splitTopLevelCommas(body);
  const tablePkCols = new Map<string, number>();

  rawDefs.forEach((def, idx) => {
    const clean = stripLeadingSqlComments(def).trim();
    const pkMatch = clean.match(
      /^PRIMARY\s+KEY\s*\(\s*(?:`([^`]+)`|"([^"]+)"|([A-Za-z0-9_$-]+))\s*\)\s*$/i
    );
    if (pkMatch) {
      const colName = (pkMatch[1] ?? pkMatch[2] ?? pkMatch[3]).toLowerCase();
      tablePkCols.set(colName, idx);
    }
  });

  const droppedIndices = new Set<number>();
  const normalizedDefs = rawDefs.map((rawDef) => {
    const leadingLen = rawDef.length - rawDef.trimStart().length;
    const leadingWs = rawDef.slice(0, leadingLen);
    const trailingLen = rawDef.length - rawDef.trimEnd().length;
    const trailingWs = trailingLen > 0 ? rawDef.slice(rawDef.length - trailingLen) : "";
    const trimmedDef = rawDef.trim();
    if (!trimmedDef) return rawDef;

    let def = scanSqlSegments(trimmedDef, normalizeMysqlDataTypes)
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\s+([,)])/g, "$1")
      .trim();

    const colMatch = stripLeadingSqlComments(def).match(
      /^(?:`([^`]+)`|"([^"]+)"|([A-Za-z0-9_$-]+))\s+([\s\S]+)$/
    );

    if (colMatch) {
      const colIdent = (colMatch[1] ?? colMatch[2] ?? colMatch[3]).toLowerCase();
      const isTableConstraint = /^(?:constraint|primary|unique|foreign|check|index|key)$/i.test(colIdent);

      if (!isTableConstraint && /\bAUTO_INCREMENT\b/i.test(def)) {
        const inlinePk = /\bPRIMARY\s+KEY\b/i.test(def);
        const tablePkIdx = tablePkCols.get(colIdent);

        if (inlinePk || tablePkIdx !== undefined) {
          if (tablePkIdx !== undefined && !inlinePk) {
            droppedIndices.add(tablePkIdx);
          }
          const colTokenMatch = def.match(/^((?:`[^`]+`|"[^"]+"|[A-Za-z0-9_$-]+)\s+)([\s\S]+)$/);
          if (colTokenMatch) {
            const rest = colTokenMatch[2]
              .replace(/\b(?:INTEGER|INT)\b/gi, "")
              .replace(/\bNOT\s+NULL\b/gi, "")
              .replace(/\bAUTO_INCREMENT\b/gi, "")
              .replace(/\bPRIMARY\s+KEY\b/gi, "")
              .replace(/[ \t]{2,}/g, " ")
              .trim();
            def = `${colTokenMatch[1]}INTEGER PRIMARY KEY AUTOINCREMENT${rest ? ` ${rest}` : ""}`;
          }
        } else {
          def = def.replace(/\bAUTO_INCREMENT\b/gi, "AUTOINCREMENT");
        }
      }
    }

    return `${leadingWs}${def}${trailingWs}`;
  });

  const keptDefs = normalizedDefs.filter((_, idx) => !droppedIndices.has(idx));
  return `${prefix}${keptDefs.join(",")})${suffix}`;
}

function normalizeMysqlToSqlite(sql: string): string {
  const rawStatements = splitSqlStatements(sql);
  const output: string[] = [];

  for (const raw of rawStatements) {
    const clean = stripLeadingSqlComments(raw).trim();
    if (!clean) continue;

    if (/^CREATE\s+(?:DATABASE|SCHEMA)\b/i.test(clean)) {
      continue;
    }

    if (/^USE\s+(?:`[^`]+`|"[^"]+"|[A-Za-z0-9_$-]+)\s*$/i.test(clean)) {
      continue;
    }

    if (/^SHOW\s+(?:DATABASES|SCHEMAS)\s*$/i.test(clean)) {
      output.push(`SELECT '${MYSQL_COMPAT_DB_NAME}' AS "Database";`);
      continue;
    }

    if (/^SHOW\s+(?:FULL\s+)?TABLES(?:\s+(?:FROM|IN)\s+(?:`[^`]+`|"[^"]+"|[A-Za-z0-9_$-]+))?\s*$/i.test(clean)) {
      output.push(
        `SELECT name AS Tables_in_${MYSQL_COMPAT_DB_NAME} FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name;`
      );
      continue;
    }

    const inspectMatch =
      clean.match(/^(?:DESCRIBE|DESC)\s+(?:`([^`]+)`|"([^"]+)"|([A-Za-z0-9_$-]+))\s*$/i) ??
      clean.match(
        /^SHOW\s+(?:FULL\s+)?(?:COLUMNS|FIELDS)\s+FROM\s+(?:`([^`]+)`|"([^"]+)"|([A-Za-z0-9_$-]+))(?:\s+(?:FROM|IN)\s+(?:`[^`]+`|"[^"]+"|[A-Za-z0-9_$-]+))?\s*$/i
      );
    if (inspectMatch) {
      const tableName = (inspectMatch[1] ?? inspectMatch[2] ?? inspectMatch[3]).replace(/'/g, "''");
      output.push(
        `SELECT name AS Field, type AS Type, CASE WHEN "notnull"=1 THEN 'NO' ELSE 'YES' END AS "Null", CASE WHEN pk>0 THEN 'PRI' ELSE '' END AS "Key", dflt_value AS "Default" FROM pragma_table_info('${tableName}');`
      );
      continue;
    }

    let normalized = scanSqlSegments(clean, (segment) =>
      segment.replace(/\bCURRENT_TIMESTAMP\s*\(\s*\)/gi, "CURRENT_TIMESTAMP")
    );

    if (/^CREATE\s+(?:(?:TEMP|TEMPORARY)\s+)?TABLE\b/i.test(normalized)) {
      normalized = normalizeCreateTableStatement(normalized);
    } else if (/^ALTER\s+TABLE\b/i.test(normalized)) {
      normalized = scanSqlSegments(normalized, (segment) =>
        normalizeMysqlDataTypes(segment).replace(/\bAUTO_INCREMENT\b/gi, "AUTOINCREMENT")
      );
    }

    output.push(`${normalized.trim()};`);
  }

  return output.join("\n").trim();
}

function executeSqlStatements(db: Database, sqlScript: string): QueryResult[] {
  const trimmed = normalizeMysqlToSqlite(sqlScript);
  if (!trimmed) {
    return [
      {
        statement: "(empty editor)",
        type: "OTHER",
        executionTimeMs: 0,
        message: "Enter one or more SQLite 3 statements to execute.",
      },
    ];
  }

  const results: QueryResult[] = [];
  const iterator = db.iterateStatements(trimmed);
  let exhausted = false;

  try {
    while (true) {
      let stepResult: IteratorResult<ReturnType<Database["prepare"]>>;
      const prepStart = performance.now();

      try {
        stepResult = iterator.next();
      } catch (err) {
        exhausted = true;
        const elapsed = Number((performance.now() - prepStart).toFixed(2));
        const remaining = compactStatement(iterator.getRemainingSQL() || trimmed);
        const preview = remaining.includes(";") ? remaining.slice(0, remaining.indexOf(";") + 1) : remaining;
        results.push({
          statement: preview || trimmed,
          type: detectStatementType(preview || remaining),
          executionTimeMs: elapsed,
          error: formatErrorMessage(err),
        });
        break;
      }

      if (stepResult.done) {
        exhausted = true;
        break;
      }

      const stmt = stepResult.value;
      const rawStmtSql = stmt.getSQL();
      const displaySql = compactStatement(rawStmtSql);
      const stmtType = detectStatementType(rawStmtSql);
      const execStart = performance.now();

      try {
        const columns = stmt.getColumnNames();
        const rows: SqlValue[][] = [];
        let truncated = false;

        while (stmt.step()) {
          if (columns.length > 0) {
            if (rows.length < MAX_COLLECTED_ROWS) {
              rows.push(stmt.get());
            } else {
              truncated = true;
            }
          }
        }

        const executionTimeMs = Number((performance.now() - execStart).toFixed(2));
        const rowsModified = isDmlType(stmtType) ? db.getRowsModified() : undefined;

        if (columns.length > 0) {
          const rowLabel = `${rows.length} row${rows.length === 1 ? "" : "s"}`;
          const note = truncated ? ` (capped at ${MAX_COLLECTED_ROWS.toLocaleString()} rows)` : "";
          const modNote = rowsModified !== undefined ? `, ${rowsModified} modified` : "";
          results.push({
            statement: displaySql,
            type: stmtType,
            columns,
            rows,
            rowsModified,
            executionTimeMs,
            message: `Returned ${rowLabel}${note}${modNote}.`,
          });
        } else {
          let message = "Statement executed successfully.";
          if (rowsModified !== undefined) {
            message = `Query OK — ${rowsModified} row${rowsModified === 1 ? "" : "s"} modified.`;
          } else if (stmtType === "CREATE") {
            message = "Object created successfully.";
          } else if (stmtType === "ALTER") {
            message = "Table schema altered successfully.";
          } else if (stmtType === "DROP") {
            message = "Object dropped successfully.";
          } else if (stmtType === "VIEW") {
            message = "View created successfully.";
          } else if (stmtType === "TRIGGER") {
            message = "Trigger created successfully.";
          } else if (stmtType === "INDEX") {
            message = "Index created successfully.";
          } else if (stmtType === "TRANSACTION") {
            message = "Transaction statement executed.";
          } else if (stmtType === "PRAGMA") {
            message = "PRAGMA applied.";
          }

          results.push({
            statement: displaySql,
            type: stmtType,
            rowsModified,
            executionTimeMs,
            message,
          });
        }
      } catch (err) {
        const executionTimeMs = Number((performance.now() - execStart).toFixed(2));
        results.push({
          statement: displaySql,
          type: stmtType,
          executionTimeMs,
          error: formatErrorMessage(err),
        });
        break;
      }
    }
  } finally {
    const closeable = iterator as typeof iterator & { return?: () => unknown };
    if (!exhausted && typeof closeable.return === "function") {
      closeable.return();
    }
  }

  if (results.length === 0) {
    return [
      {
        statement: compactStatement(trimmed),
        type: "OTHER",
        executionTimeMs: 0,
        message: "No executable SQL statements found.",
      },
    ];
  }

  return results;
}

function seedNewDatabase(SQL: SqlJsStatic): Database {
  const db = new SQL.Database();
  registerMysqlCompatFunctions(db);
  db.run("PRAGMA foreign_keys = ON;");
  db.run(SEED_SQL);
  return db;
}

async function resolveInitSqlJs(): Promise<InitSqlJsStatic> {
  const mod: unknown = await import("sql.js");
  if (typeof mod === "function") return mod as InitSqlJsStatic;
  if (mod && typeof mod === "object" && "default" in mod) {
    const def = (mod as { default: unknown }).default;
    if (typeof def === "function") return def as InitSqlJsStatic;
    if (def && typeof def === "object" && "default" in def) {
      const inner = (def as { default: unknown }).default;
      if (typeof inner === "function") return inner as InitSqlJsStatic;
    }
  }
  throw new Error("Unable to load sql.js initializer.");
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function SqlCompiler({
  title = "Interactive SQLite 3 Studio",
  subtitle = "Real SQLite 3 WebAssembly engine with foreign keys, joins, views, triggers & transactions",
  initialSql,
  presetQueries = DEFAULT_DBMS_PRESETS,
  currentExperimentId,
}: SqlCompilerProps) {
  const sqlStaticRef = useRef<SqlJsStatic | null>(null);
  const dbRef = useRef<Database | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  const [engineStatus, setEngineStatus] = useState<"loading" | "ready" | "error">("loading");
  const [engineError, setEngineError] = useState<string | null>(null);
  const [schema, setSchema] = useState<SchemaObject[]>([]);
  const [expandedObjects, setExpandedObjects] = useState<Record<string, boolean>>({
    Students: true,
    Departments: true,
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [sqlCode, setSqlCode] = useState<string>(initialSql || DEFAULT_INITIAL_SQL);
  const [queryResults, setQueryResults] = useState<QueryResult[]>([]);
  const [activeBottomTab, setActiveBottomTab] = useState<"results" | "logs" | "presets">("results");
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(true);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [totalRunMs, setTotalRunMs] = useState<number | null>(null);

  const refreshSchema = useCallback((db: Database) => {
    setSchema(readLiveSchema(db));
  }, []);

  const initializeEngine = useCallback(async () => {
    setEngineStatus("loading");
    setEngineError(null);
    try {
      const initSqlJs = await resolveInitSqlJs();
      const SQL = await initSqlJs({
        locateFile: () => "/sql-wasm.wasm",
      });
      sqlStaticRef.current = SQL;

      const freshDb = seedNewDatabase(SQL);
      if (dbRef.current) {
        dbRef.current.close();
      }
      dbRef.current = freshDb;
      refreshSchema(freshDb);
      setEngineStatus("ready");
      return freshDb;
    } catch (err) {
      setEngineError(formatErrorMessage(err));
      setEngineStatus("error");
      return null;
    }
  }, [refreshSchema]);

  useEffect(() => {
    let cancelled = false;
    let mountedDb: Database | null = null;

    async function boot() {
      setEngineStatus("loading");
      setEngineError(null);
      try {
        const initSqlJs = await resolveInitSqlJs();
        const SQL = await initSqlJs({
          locateFile: () => "/sql-wasm.wasm",
        });
        if (cancelled) return;

        sqlStaticRef.current = SQL;
        mountedDb = seedNewDatabase(SQL);
        if (cancelled) {
          mountedDb.close();
          mountedDb = null;
          return;
        }

        if (dbRef.current && dbRef.current !== mountedDb) {
          dbRef.current.close();
        }
        dbRef.current = mountedDb;
        refreshSchema(mountedDb);
        setEngineStatus("ready");
      } catch (err) {
        if (!cancelled) {
          setEngineError(formatErrorMessage(err));
          setEngineStatus("error");
        }
      }
    }

    boot();

    return () => {
      cancelled = true;
      if (mountedDb) {
        mountedDb.close();
        if (dbRef.current === mountedDb) {
          dbRef.current = null;
        }
      }
    };
  }, [refreshSchema]);

  useEffect(() => {
    if (initialSql !== undefined) {
      setSqlCode(initialSql || DEFAULT_INITIAL_SQL);
    }
  }, [initialSql]);

  useEffect(() => {
    if (currentExperimentId !== undefined) {
      setQueryResults([]);
      setTotalRunMs(null);
    }
  }, [currentExperimentId]);

  const runSql = useCallback(
    (codeToRun: string) => {
      const db = dbRef.current;
      if (!db || engineStatus !== "ready") return;

      setIsExecuting(true);
      setIsDrawerOpen(true);

      const start = performance.now();
      const results = executeSqlStatements(db, codeToRun);
      const elapsed = Number((performance.now() - start).toFixed(2));

      setQueryResults(results);
      setTotalRunMs(elapsed);
      refreshSchema(db);
      setActiveBottomTab("results");
      setIsExecuting(false);
    },
    [engineStatus, refreshSchema]
  );

  const handleRunSql = useCallback(() => {
    runSql(sqlCode);
  }, [runSql, sqlCode]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleRunSql();
    }
  };

  const handleEditorScroll = () => {
    if (textareaRef.current && lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleResetDb = useCallback(() => {
    const SQL = sqlStaticRef.current;
    if (!SQL) {
      void initializeEngine();
      return;
    }

    const start = performance.now();
    const freshDb = seedNewDatabase(SQL);
    if (dbRef.current) {
      dbRef.current.close();
    }
    dbRef.current = freshDb;
    const liveObjects = readLiveSchema(freshDb);
    setSchema(liveObjects);
    setExpandedObjects({ Students: true, Departments: true });
    const elapsed = Number((performance.now() - start).toFixed(2));
    setQueryResults([
      {
        statement: "RESET DATABASE (PRAGMA foreign_keys = ON)",
        type: "OTHER",
        executionTimeMs: elapsed,
        message: `Database reset and re-seeded with ${liveObjects.length} tables (Departments, Students, Courses, Enrollments).`,
      },
    ]);
    setTotalRunMs(elapsed);
    setIsDrawerOpen(true);
    setActiveBottomTab("results");
  }, [initializeEngine]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sqlCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleExportCsv = (result: QueryResult, idx: number) => {
    if (!result.columns || !result.rows || result.rows.length === 0) return;
    const header = result.columns.map((c) => escapeCsvCell(c)).join(",");
    const body = result.rows.map((row) => row.map((cell) => escapeCsvCell(cell)).join(","));
    const csv = [header, ...body].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sqlite_result_${idx + 1}_${Date.now()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleObjectExpanded = (name: string) => {
    setExpandedObjects((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleQuickSelect = (objName: string) => {
    const query = `SELECT * FROM "${escapeSqliteIdent(objName)}" LIMIT 25;`;
    setSqlCode(query);
    runSql(query);
  };

  const lines = useMemo(() => sqlCode.split("\n"), [sqlCode]);

  const tableCount = useMemo(() => schema.filter((o) => o.type === "table").length, [schema]);
  const viewCount = useMemo(() => schema.filter((o) => o.type === "view").length, [schema]);
  const totalTableRows = useMemo(
    () =>
      schema
        .filter((o) => o.type === "table")
        .reduce((sum, obj) => sum + (obj.rowCount ?? 0), 0),
    [schema]
  );

  const errorCount = useMemo(() => queryResults.filter((r) => Boolean(r.error)).length, [queryResults]);

  const firstTabularResultIdx = useMemo(
    () => queryResults.findIndex((r) => r.columns && r.rows && r.rows.length > 0),
    [queryResults]
  );

  const getBadgeClass = (res: QueryResult): string => {
    if (res.error) {
      return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30";
    }
    if (res.type === "SELECT" || res.type === "PRAGMA" || res.type === "EXPLAIN") {
      return "bg-[#2563EB]/10 text-[#2563EB] dark:text-blue-400 border-[#2563EB]/30";
    }
    if (res.type === "INSERT" || res.type === "UPDATE" || res.type === "DELETE") {
      return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30";
    }
    return "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30";
  };

  return (
    <div className="w-full rounded-none border border-border bg-card shadow-sm overflow-hidden flex flex-col font-sans">
      {/* 1. STUDIO HEADER (#0F172A + #2563EB) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#0F172A] text-white border-b border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setIsSidebarOpen((open) => !open)}
            className="inline-flex items-center justify-center h-8 w-8 rounded-none border border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors shrink-0"
            title={isSidebarOpen ? "Hide Schema Browser" : "Show Schema Browser"}
            aria-label={isSidebarOpen ? "Hide Schema Browser" : "Show Schema Browser"}
          >
            {isSidebarOpen ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeftOpen className="h-4 w-4" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <DatabaseIcon className="h-4 w-4 text-[#60A5FA] shrink-0" />
              <span className="text-sm font-semibold tracking-tight truncate">{title}</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#2563EB]/20 text-[#93C5FD] border border-[#2563EB]/40 rounded-none shrink-0">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    engineStatus === "ready"
                      ? "bg-emerald-400"
                      : engineStatus === "loading"
                        ? "bg-amber-400 animate-pulse"
                        : "bg-rose-400"
                  }`}
                />
                {engineStatus === "ready"
                  ? "SQLite 3 WASM · MySQL 8.0 Compat"
                  : engineStatus === "loading"
                    ? "Loading WASM"
                    : "Engine Error"}
              </span>
            </div>
            {subtitle && (
              <p className="text-[11px] text-slate-400 truncate mt-0.5 hidden sm:block">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden xl:flex items-center gap-2 text-[11px] font-mono text-slate-300 pr-2 border-r border-slate-700">
            <span>{tableCount} tables</span>
            {viewCount > 0 && (
              <>
                <span className="text-slate-600">•</span>
                <span>{viewCount} view{viewCount === 1 ? "" : "s"}</span>
              </>
            )}
            <span className="text-slate-600">•</span>
            <span className="text-[#93C5FD]">{totalTableRows} rows</span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center h-8 px-2.5 rounded-none border border-slate-700 bg-slate-800/80 text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-white transition-colors gap-1.5"
            title="Copy SQL"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">{copied ? "Copied" : "Copy"}</span>
          </button>

          <button
            type="button"
            onClick={() => setSqlCode("")}
            className="inline-flex items-center justify-center h-8 px-2.5 rounded-none border border-slate-700 bg-slate-800/80 text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
            title="Clear Editor"
          >
            Clear
          </button>

          <button
            type="button"
            onClick={handleResetDb}
            disabled={engineStatus === "loading"}
            className="inline-flex items-center justify-center h-8 px-3 rounded-none border border-slate-700 bg-slate-800 text-xs font-semibold text-slate-100 hover:bg-slate-700 hover:text-white disabled:opacity-50 transition-colors gap-1.5"
            title="Reset Database to seed tables"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset Database</span>
          </button>

          <button
            type="button"
            onClick={handleRunSql}
            disabled={engineStatus !== "ready" || isExecuting}
            className="inline-flex items-center justify-center h-8 px-3.5 rounded-none bg-[#2563EB] hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold gap-1.5 shadow-sm transition-colors"
            title="Run SQL Query (Ctrl + Enter)"
          >
            {engineStatus === "loading" || isExecuting ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
            <span>Run SQL</span>
          </button>
        </div>
      </div>

      {/* Engine Compatibility & Sandbox Scope Strip */}
      <div className="flex items-start gap-2 px-4 py-1.5 bg-[#2563EB]/5 dark:bg-slate-900/80 border-b border-border text-[11px] text-slate-700 dark:text-slate-300">
        <Info className="h-3.5 w-3.5 text-[#2563EB] shrink-0 mt-0.5" />
        <p className="leading-snug">
          Runs locally in-browser on{" "}
          <span className="font-semibold text-foreground">SQLite 3 WASM</span> with{" "}
          <span className="font-semibold text-foreground">MySQL 8.0 compatibility</span> for common
          scalar functions (<code className="font-mono text-[10px]">VERSION</code>,{" "}
          <code className="font-mono text-[10px]">DATABASE</code>,{" "}
          <code className="font-mono text-[10px]">NOW</code>,{" "}
          <code className="font-mono text-[10px]">CONCAT</code>,{" "}
          <code className="font-mono text-[10px]">IF</code>, date/string helpers) and DDL/inspection
          commands (<code className="font-mono text-[10px]">SHOW DATABASES/TABLES</code>,{" "}
          <code className="font-mono text-[10px]">DESCRIBE</code>,{" "}
          <code className="font-mono text-[10px]">AUTO_INCREMENT</code>,{" "}
          <code className="font-mono text-[10px]">ENGINE=InnoDB</code>). Sandbox limits: no stored
          routines (<code className="font-mono text-[10px]">PROCEDURE</code>/
          <code className="font-mono text-[10px]">DELIMITER</code>), network triggers, or user
          privilege statements (<code className="font-mono text-[10px]">GRANT</code>/
          <code className="font-mono text-[10px]">REVOKE</code>).
        </p>
      </div>

      {/* Engine Load Error Banner */}
      {engineStatus === "error" && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-rose-500/10 border-b border-rose-500/30 text-rose-700 dark:text-rose-400 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span className="font-mono break-all">
              Failed to initialize SQLite 3 WebAssembly: {engineError}
            </span>
          </div>
          <button
            type="button"
            onClick={() => void initializeEngine()}
            className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-none text-xs transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* 2. BODY: LIVE SCHEMA BROWSER SIDEBAR + EDITOR & RESULTS */}
      <div className="flex flex-col lg:flex-row min-h-[500px] w-full">
        {/* Live Schema Browser Sidebar */}
        {isSidebarOpen && (
          <aside className="w-full lg:w-64 xl:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-border bg-slate-50/70 dark:bg-[#0F172A]/60 flex flex-col max-h-64 lg:max-h-none">
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-border bg-card">
              <span className="text-[11px] font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                <DatabaseIcon className="h-3.5 w-3.5 text-[#2563EB]" />
                Schema Browser
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">
                FK: ON
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {engineStatus === "loading" ? (
                <div className="flex items-center gap-2 p-3 text-xs text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2563EB]" />
                  <span>Initializing SQLite schema…</span>
                </div>
              ) : schema.length === 0 ? (
                <div className="p-3 text-xs text-muted-foreground text-center">
                  No tables or views found.
                </div>
              ) : (
                schema.map((obj) => {
                  const isExpanded = Boolean(expandedObjects[obj.name]);
                  const isView = obj.type === "view";

                  return (
                    <div key={`${obj.type}:${obj.name}`} className="border border-border/70 bg-card rounded-none">
                      <div className="flex items-center justify-between gap-1 px-2 py-1.5 hover:bg-muted/50 transition-colors">
                        <button
                          type="button"
                          onClick={() => toggleObjectExpanded(obj.name)}
                          className="flex items-center gap-1.5 min-w-0 flex-1 text-left"
                        >
                          {isExpanded ? (
                            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                          )}
                          {isView ? (
                            <Eye className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                          ) : (
                            <TableIcon className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                          )}
                          <span className="text-xs font-mono font-semibold text-foreground truncate">
                            {obj.name}
                          </span>
                        </button>

                        <div className="flex items-center gap-1 shrink-0">
                          <span className="text-[10px] font-mono px-1 py-0.5 bg-muted text-muted-foreground rounded-none">
                            {isView ? "VIEW" : obj.rowCount ?? "—"}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuickSelect(obj.name)}
                            disabled={engineStatus !== "ready"}
                            className="p-0.5 text-muted-foreground hover:text-[#2563EB] disabled:opacity-40 transition-colors"
                            title={`Query ${obj.name}`}
                            aria-label={`Query ${obj.name}`}
                          >
                            <Play className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="border-t border-border/60 bg-slate-50/60 dark:bg-slate-950/40 divide-y divide-border/40">
                          {obj.columns.map((col) => (
                            <div
                              key={`${obj.name}:${col.name}`}
                              className="flex items-center justify-between gap-2 px-3 py-1 text-[11px] font-mono"
                            >
                              <div className="flex items-center gap-1.5 min-w-0">
                                {col.pk ? (
                                  <KeyRound
                                    className="h-3 w-3 text-amber-500 shrink-0"
                                    aria-label="Primary key"
                                  />
                                ) : col.isFk ? (
                                  <Link2
                                    className="h-3 w-3 text-[#2563EB] shrink-0"
                                    aria-label="Foreign key"
                                  />
                                ) : (
                                  <span className="w-3 shrink-0" />
                                )}
                                <span
                                  className={`truncate ${
                                    col.pk ? "font-bold text-foreground" : "text-foreground/85"
                                  }`}
                                >
                                  {col.name}
                                </span>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                <span className="text-[10px] text-[#2563EB] dark:text-blue-400">
                                  {col.type}
                                </span>
                                {col.notNull && !col.pk && (
                                  <span
                                    className="text-[9px] text-muted-foreground"
                                    title="NOT NULL"
                                  >
                                    NN
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </aside>
        )}

        {/* Right Workspace: Editor + Results Drawer */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Code Editor */}
          <div className="w-full relative bg-white dark:bg-[#0B1120] flex h-[260px] sm:h-[300px] overflow-hidden">
            <div
              ref={lineNumbersRef}
              aria-hidden="true"
              className="w-11 py-3.5 bg-slate-50 dark:bg-[#0F172A] select-none text-right pr-2.5 text-slate-400 dark:text-slate-500 font-mono text-xs border-r border-border shrink-0 overflow-hidden"
            >
              {lines.map((_, idx) => (
                <div key={idx} className="h-6 leading-6">
                  {idx + 1}
                </div>
              ))}
            </div>

            <textarea
              ref={textareaRef}
              value={sqlCode}
              onChange={(e) => setSqlCode(e.target.value)}
              onKeyDown={handleKeyDown}
              onScroll={handleEditorScroll}
              spellCheck={false}
              aria-label="SQLite 3 query editor"
              placeholder="Write SQLite 3 queries here (Ctrl+Enter to run)..."
              className="flex-1 h-full p-3.5 bg-transparent text-[#0F172A] dark:text-slate-100 font-mono text-[13px] leading-6 resize-none focus:outline-none selection:bg-[#2563EB]/20 overflow-auto"
            />
          </div>

          {/* Bottom Tabbed Drawer */}
          <div className="border-t border-border bg-card flex flex-col flex-1 min-h-0">
            <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-muted/40 border-b border-border">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <button
                  type="button"
                  onClick={() => {
                    setActiveBottomTab("results");
                    setIsDrawerOpen(true);
                  }}
                  className={`px-2.5 py-1 rounded-none text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap border ${
                    activeBottomTab === "results"
                      ? "bg-[#2563EB]/10 text-[#2563EB] dark:text-blue-400 border-[#2563EB]/30"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <TableIcon className="h-3.5 w-3.5" />
                  <span>Results</span>
                  {queryResults.length > 0 && (
                    <span
                      className={`text-[10px] px-1.5 rounded-none font-mono font-bold ${
                        errorCount > 0
                          ? "bg-rose-500/20 text-rose-600 dark:text-rose-400"
                          : "bg-[#2563EB]/15 text-[#2563EB] dark:text-blue-400"
                      }`}
                    >
                      {queryResults.length}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveBottomTab("logs");
                    setIsDrawerOpen(true);
                  }}
                  className={`px-2.5 py-1 rounded-none text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap border ${
                    activeBottomTab === "logs"
                      ? "bg-[#2563EB]/10 text-[#2563EB] dark:text-blue-400 border-[#2563EB]/30"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Execution Log</span>
                </button>

                {presetQueries && presetQueries.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveBottomTab("presets");
                      setIsDrawerOpen(true);
                    }}
                    className={`px-2.5 py-1 rounded-none text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap border ${
                      activeBottomTab === "presets"
                        ? "bg-[#2563EB]/10 text-[#2563EB] dark:text-blue-400 border-[#2563EB]/30"
                        : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <Zap className="h-3.5 w-3.5 text-amber-500" />
                    <span>Presets</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {totalRunMs !== null && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground">
                    <Clock className="h-3 w-3 text-[#2563EB]" />
                    {totalRunMs} ms
                  </span>
                )}

                {activeBottomTab === "results" && firstTabularResultIdx >= 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      handleExportCsv(queryResults[firstTabularResultIdx], firstTabularResultIdx)
                    }
                    className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-foreground px-2 py-0.5 rounded-none border border-border hover:bg-muted transition-colors"
                    title="Export first result set as CSV"
                  >
                    <Download className="h-3 w-3" />
                    <span>CSV</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsDrawerOpen((open) => !open)}
                  className="p-1 rounded-none text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  title={isDrawerOpen ? "Collapse panel" : "Expand panel"}
                  aria-label={isDrawerOpen ? "Collapse panel" : "Expand panel"}
                >
                  {isDrawerOpen ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronUp className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {isDrawerOpen && (
              <div className="p-3.5 max-h-80 overflow-auto space-y-3 bg-muted/10 flex-1">
                {/* TAB 1: RESULTS */}
                {activeBottomTab === "results" && (
                  <div>
                    {queryResults.length === 0 ? (
                      <div className="p-6 text-center text-muted-foreground text-xs space-y-1">
                        <p className="font-semibold text-foreground">
                          {engineStatus === "ready"
                            ? "SQLite 3 WebAssembly Engine Ready"
                            : engineStatus === "loading"
                              ? "Loading SQLite 3 WebAssembly…"
                              : "SQLite Engine Unavailable"}
                        </p>
                        <p className="text-[11px]">
                          Press{" "}
                          <strong className="font-mono text-foreground">Ctrl+Enter</strong> or click{" "}
                          <strong className="text-[#2563EB] dark:text-blue-400">Run SQL</strong> to
                          execute real SQLite 3 statements against the live in-memory database.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {queryResults.map((res, qIdx) => {
                          const hasRows = Boolean(res.columns && res.rows && res.rows.length > 0);
                          const displayRows = res.rows ? res.rows.slice(0, MAX_DISPLAY_ROWS) : [];

                          return (
                            <div key={qIdx} className="space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-none bg-card border border-border text-xs">
                                <div className="flex items-center gap-2 min-w-0">
                                  <Badge
                                    variant="outline"
                                    className={`text-[10px] font-mono rounded-none shrink-0 ${getBadgeClass(res)}`}
                                  >
                                    {res.type}
                                  </Badge>
                                  <span className="font-mono text-foreground font-medium truncate max-w-xs sm:max-w-lg">
                                    {res.statement}
                                  </span>
                                </div>

                                <div className="flex items-center gap-2.5 text-[11px] font-mono text-muted-foreground shrink-0">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3 text-[#2563EB]" />
                                    {res.executionTimeMs} ms
                                  </span>
                                  {res.rowsModified !== undefined && (
                                    <span className="text-emerald-700 dark:text-emerald-400">
                                      {res.rowsModified} modified
                                    </span>
                                  )}
                                  {res.columns && (
                                    <span>
                                      {res.rows?.length ?? 0} row
                                      {res.rows?.length === 1 ? "" : "s"}
                                    </span>
                                  )}
                                  {hasRows && (
                                    <button
                                      type="button"
                                      onClick={() => handleExportCsv(res, qIdx)}
                                      className="inline-flex items-center gap-1 px-1.5 py-0.5 border border-border hover:bg-muted text-foreground rounded-none transition-colors"
                                      title="Export this result set as CSV"
                                    >
                                      <Download className="h-3 w-3" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              {res.error && (
                                <div className="p-2.5 rounded-none bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-400 text-xs flex items-start gap-2">
                                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                                  <div className="font-mono break-words">
                                    <span className="font-bold">SQLite Error: </span>
                                    <span>{res.error}</span>
                                  </div>
                                </div>
                              )}

                              {!res.error && res.message && (
                                <div className="px-2.5 py-1.5 rounded-none bg-emerald-500/5 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[11px] flex items-center gap-2 font-mono">
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                  <span>{res.message}</span>
                                </div>
                              )}

                              {!res.error && res.columns && res.columns.length > 0 && (
                                <div className="border border-border rounded-none overflow-x-auto bg-card">
                                  <table className="w-full text-left text-xs border-collapse">
                                    <thead className="bg-[#0F172A] text-slate-100 font-semibold border-b border-border">
                                      <tr>
                                        <th className="px-2.5 py-2 w-10 text-center font-mono text-[10px] text-slate-400 border-r border-slate-700">
                                          #
                                        </th>
                                        {res.columns.map((col, cIdx) => (
                                          <th
                                            key={`${cIdx}-${col}`}
                                            className="px-2.5 py-2 font-mono text-[11px] whitespace-nowrap"
                                          >
                                            {col}
                                          </th>
                                        ))}
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border/50 font-mono">
                                      {displayRows.length === 0 ? (
                                        <tr>
                                          <td
                                            colSpan={res.columns.length + 1}
                                            className="px-3 py-3 text-center text-muted-foreground italic"
                                          >
                                            0 rows returned
                                          </td>
                                        </tr>
                                      ) : (
                                        displayRows.map((row, rIdx) => (
                                          <tr
                                            key={rIdx}
                                            className="hover:bg-muted/40 transition-colors"
                                          >
                                            <td className="px-2.5 py-1.5 text-center text-muted-foreground text-[10px] border-r border-border/50 bg-muted/20">
                                              {rIdx + 1}
                                            </td>
                                            {res.columns!.map((_, cIdx) => {
                                              const val = row[cIdx];
                                              return (
                                                <td
                                                  key={cIdx}
                                                  className="px-2.5 py-1.5 text-foreground whitespace-nowrap"
                                                >
                                                  {val === null || val === undefined ? (
                                                    <span className="text-muted-foreground/60 italic">
                                                      NULL
                                                    </span>
                                                  ) : typeof val === "number" ? (
                                                    <span className="text-[#2563EB] dark:text-blue-400 font-semibold tabular-nums">
                                                      {val}
                                                    </span>
                                                  ) : val instanceof Uint8Array ? (
                                                    <span className="text-amber-600 dark:text-amber-400">
                                                      {formatSqlValue(val)}
                                                    </span>
                                                  ) : (
                                                    String(val)
                                                  )}
                                                </td>
                                              );
                                            })}
                                          </tr>
                                        ))
                                      )}
                                    </tbody>
                                  </table>
                                  {res.rows && res.rows.length > MAX_DISPLAY_ROWS && (
                                    <div className="px-3 py-1.5 text-[11px] font-mono text-muted-foreground bg-muted/30 border-t border-border">
                                      Showing first {MAX_DISPLAY_ROWS} of{" "}
                                      {res.rows.length.toLocaleString()} rows. Use CSV export to
                                      download all collected rows.
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 2: EXECUTION LOG */}
                {activeBottomTab === "logs" && (
                  <div className="space-y-1.5 font-mono text-xs">
                    {queryResults.length === 0 ? (
                      <div className="text-muted-foreground p-4 text-center">
                        [SQLite 3 WASM] Ready — {tableCount} tables, {viewCount} views, foreign keys
                        enabled.
                      </div>
                    ) : (
                      queryResults.map((res, idx) => (
                        <div
                          key={idx}
                          className={`p-2 rounded-none bg-card border flex items-start justify-between gap-3 ${
                            res.error ? "border-rose-500/40" : "border-border"
                          }`}
                        >
                          <div className="min-w-0">
                            <div
                              className={`truncate ${
                                res.error
                                  ? "text-rose-600 dark:text-rose-400"
                                  : "text-[#2563EB] dark:text-blue-400"
                              }`}
                            >
                              &gt; {res.statement}
                            </div>
                            <div className="text-[11px] text-muted-foreground mt-0.5 break-words">
                              {res.error ? `ERROR: ${res.error}` : res.message}
                            </div>
                          </div>
                          <span className="text-[11px] text-muted-foreground shrink-0 tabular-nums">
                            {res.executionTimeMs} ms
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* TAB 3: PRESETS */}
                {activeBottomTab === "presets" && presetQueries && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
                    {presetQueries.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={engineStatus !== "ready"}
                        onClick={() => {
                          setSqlCode(preset.sql);
                          runSql(preset.sql);
                        }}
                        className="p-2.5 rounded-none border border-border bg-card hover:border-[#2563EB]/50 hover:bg-[#2563EB]/5 disabled:opacity-50 text-left text-xs transition-colors space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-foreground flex items-center gap-1.5 truncate">
                            <Zap className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                            <span className="truncate">{preset.label}</span>
                          </span>
                          {preset.category && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 bg-muted text-muted-foreground rounded-none shrink-0">
                              {preset.category}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground line-clamp-1 font-mono">
                          {compactStatement(preset.sql)}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
