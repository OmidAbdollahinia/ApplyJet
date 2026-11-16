import "server-only";

import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL
  ?? "postgresql://apply_jet:apply_jet_dev@127.0.0.1:54329/apply_jet";

const databaseGlobal = globalThis as typeof globalThis & {
  __applyJetDatabase?: ReturnType<typeof postgres>;
};

export const database = databaseGlobal.__applyJetDatabase ?? postgres(databaseUrl, {
  max: 8,
  idle_timeout: 20,
  connect_timeout: 5,
  onnotice: () => undefined,
});

if (process.env.NODE_ENV !== "production") databaseGlobal.__applyJetDatabase = database;
