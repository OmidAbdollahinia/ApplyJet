#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import postgres from "postgres";

const projectRoot = path.resolve(import.meta.dirname, "..");
const databaseUrl = process.env.DATABASE_URL
  ?? "postgresql://apply_jet:apply_jet_dev@127.0.0.1:54329/apply_jet";
const sql = postgres(databaseUrl, { max: 1, onnotice: () => undefined });

try {
  await sql`CREATE TABLE IF NOT EXISTS schema_migrations (
    version text PRIMARY KEY,
    applied_at timestamptz NOT NULL DEFAULT now()
  )`;
  const migrationDirectory = path.join(projectRoot, "db", "migrations");
  const migrationFiles = await fs.readdir(migrationDirectory).catch((error) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  const migrations = [
    { version: "001_initial_catalog", file: path.join(projectRoot, "db", "schema.sql") },
    ...migrationFiles.filter((file) => file.endsWith(".sql")).sort().map((file) => ({
      version: file.replace(/\.sql$/, ""),
      file: path.join(migrationDirectory, file),
    })),
  ];
  for (const migration of migrations) {
    const existing = await sql`SELECT version FROM schema_migrations WHERE version = ${migration.version}`;
    if (existing.length > 0) {
      console.log(`${migration.version} already applied`);
      continue;
    }
    const source = await fs.readFile(migration.file, "utf8");
    await sql.begin(async (transaction) => {
      await transaction.unsafe(source);
      await transaction`INSERT INTO schema_migrations (version) VALUES (${migration.version}) ON CONFLICT DO NOTHING`;
    });
    console.log(`Applied ${migration.version}`);
  }
} finally {
  await sql.end();
}
