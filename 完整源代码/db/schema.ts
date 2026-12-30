import {sqliteTable,text,integer,index} from "drizzle-orm/sqlite-core";
export const events=sqliteTable("events",{
  id:text("id").primaryKey(),visitor:text("visitor").notNull(),day:text("day").notNull(),
  kind:text("kind").notNull(),mode:text("mode").notNull(),product:text("product"),source:text("source").notNull(),created:integer("created").notNull()
},t=>[index("events_day_kind").on(t.day,t.kind),index("events_visitor_day").on(t.visitor,t.day)]);
export const submissions=sqliteTable("submissions",{
  id:text("id").primaryKey(),visitor:text("visitor").notNull(),type:text("type").notNull(),
  target:text("target"),name:text("name").notNull(),category:text("category").notNull(),series:text("series").notNull(),
  price:integer("price"),note:text("note").notNull(),photo:text("photo"),status:text("status").notNull(),
  created:integer("created").notNull(),reviewed:integer("reviewed")
},t=>[index("submissions_status").on(t.status,t.created),index("submissions_visitor").on(t.visitor,t.created)]);
