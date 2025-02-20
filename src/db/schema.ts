import {
  integer,
  text,
  boolean,
  pgTable,
  timestamp,
} from "drizzle-orm/pg-core";

export const prompt = pgTable("prompt", {
  id: text("cuid").primaryKey(),
  content: text("content").notNull(),
  type: text("type").notNull().default(""),
  variables: text("variables").notNull().default("[]"),
  model: text("model").notNull(),
  modelSettings: text("model_settings").notNull().default("{}"),
  live: boolean("live").default(false).notNull(),
  version: integer("version").default(1).notNull(),
  spanId: text("span_id").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const promptRegistry = pgTable("prompt_registry", {
  id: text("cuid").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  promptId: text("prompt_id")
    .notNull()
    .references(() => prompt.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
