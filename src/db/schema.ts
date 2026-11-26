import {
  pgTable,
  integer,
  varchar,
  text,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

// Only the server writes enquiries. There is intentionally no public read endpoint.
export const enquiries = pgTable(
  "store_enquiries",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    name: varchar("name", { length: 100 }).notNull(),
    phone: varchar("phone", { length: 24 }).notNull(),
    email: varchar("email", { length: 254 }),
    product: varchar("product", { length: 160 }),
    message: text("message").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("enquiries_created_at_idx").on(table.createdAt)],
);
