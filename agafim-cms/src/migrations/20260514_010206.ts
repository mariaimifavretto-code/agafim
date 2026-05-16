import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_forum_threads_category" AS ENUM('Geral', 'Jurídico', 'Assuntos Parlamentares');
  CREATE TYPE "public"."enum_forum_threads_status" AS ENUM('Aberto', 'Fechado');
  CREATE TYPE "public"."enum_payments_status" AS ENUM('pending', 'paid', 'canceled');
  CREATE TYPE "public"."enum_accounting_type" AS ENUM('income', 'expense');
  CREATE TYPE "public"."enum_legal_cases_type" AS ENUM('civil', 'labor', 'administrative', 'other');
  CREATE TYPE "public"."enum_legal_cases_status" AS ENUM('open', 'in-progress', 'closed');
  CREATE TYPE "public"."enum_filiation_requests_status" AS ENUM('pending', 'approved', 'rejected');
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"time" varchar,
  	"location" varchar,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forum_threads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"author_id" integer NOT NULL,
  	"category" "enum_forum_threads_category" DEFAULT 'Geral',
  	"status" "enum_forum_threads_status" DEFAULT 'Aberto',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forum_messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"thread_id" integer NOT NULL,
  	"author_id" integer NOT NULL,
  	"body" jsonb NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forum_messages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "payments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"user_id" integer NOT NULL,
  	"month" varchar NOT NULL,
  	"amount" numeric NOT NULL,
  	"status" "enum_payments_status" DEFAULT 'pending' NOT NULL,
  	"receipt_id" integer,
  	"payment_date" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "accounting" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_accounting_type" NOT NULL,
  	"category" varchar NOT NULL,
  	"amount" numeric NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"description" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "accounting_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "legal_cases_updates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"content" varchar NOT NULL
  );
  
  CREATE TABLE "legal_cases" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"case_number" varchar NOT NULL,
  	"municipality" varchar NOT NULL,
  	"type" "enum_legal_cases_type" NOT NULL,
  	"status" "enum_legal_cases_status" DEFAULT 'open' NOT NULL,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "filiation_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_name" varchar NOT NULL,
  	"cpf" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"municipality" varchar NOT NULL,
  	"job_title" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"status" "enum_filiation_requests_status" DEFAULT 'pending' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "forum_threads_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "forum_messages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "payments_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "accounting_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "legal_cases_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "filiation_requests_id" integer;
  ALTER TABLE "forum_threads" ADD CONSTRAINT "forum_threads_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forum_messages" ADD CONSTRAINT "forum_messages_thread_id_forum_threads_id_fk" FOREIGN KEY ("thread_id") REFERENCES "public"."forum_threads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forum_messages" ADD CONSTRAINT "forum_messages_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forum_messages_rels" ADD CONSTRAINT "forum_messages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."forum_messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forum_messages_rels" ADD CONSTRAINT "forum_messages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payments" ADD CONSTRAINT "payments_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payments" ADD CONSTRAINT "payments_receipt_id_media_id_fk" FOREIGN KEY ("receipt_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "accounting_rels" ADD CONSTRAINT "accounting_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."accounting"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "accounting_rels" ADD CONSTRAINT "accounting_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_cases_updates" ADD CONSTRAINT "legal_cases_updates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_cases"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "forum_threads_author_idx" ON "forum_threads" USING btree ("author_id");
  CREATE INDEX "forum_threads_updated_at_idx" ON "forum_threads" USING btree ("updated_at");
  CREATE INDEX "forum_threads_created_at_idx" ON "forum_threads" USING btree ("created_at");
  CREATE INDEX "forum_messages_thread_idx" ON "forum_messages" USING btree ("thread_id");
  CREATE INDEX "forum_messages_author_idx" ON "forum_messages" USING btree ("author_id");
  CREATE INDEX "forum_messages_updated_at_idx" ON "forum_messages" USING btree ("updated_at");
  CREATE INDEX "forum_messages_created_at_idx" ON "forum_messages" USING btree ("created_at");
  CREATE INDEX "forum_messages_rels_order_idx" ON "forum_messages_rels" USING btree ("order");
  CREATE INDEX "forum_messages_rels_parent_idx" ON "forum_messages_rels" USING btree ("parent_id");
  CREATE INDEX "forum_messages_rels_path_idx" ON "forum_messages_rels" USING btree ("path");
  CREATE INDEX "forum_messages_rels_media_id_idx" ON "forum_messages_rels" USING btree ("media_id");
  CREATE INDEX "payments_user_idx" ON "payments" USING btree ("user_id");
  CREATE INDEX "payments_receipt_idx" ON "payments" USING btree ("receipt_id");
  CREATE INDEX "payments_updated_at_idx" ON "payments" USING btree ("updated_at");
  CREATE INDEX "payments_created_at_idx" ON "payments" USING btree ("created_at");
  CREATE INDEX "accounting_updated_at_idx" ON "accounting" USING btree ("updated_at");
  CREATE INDEX "accounting_created_at_idx" ON "accounting" USING btree ("created_at");
  CREATE INDEX "accounting_rels_order_idx" ON "accounting_rels" USING btree ("order");
  CREATE INDEX "accounting_rels_parent_idx" ON "accounting_rels" USING btree ("parent_id");
  CREATE INDEX "accounting_rels_path_idx" ON "accounting_rels" USING btree ("path");
  CREATE INDEX "accounting_rels_media_id_idx" ON "accounting_rels" USING btree ("media_id");
  CREATE INDEX "legal_cases_updates_order_idx" ON "legal_cases_updates" USING btree ("_order");
  CREATE INDEX "legal_cases_updates_parent_id_idx" ON "legal_cases_updates" USING btree ("_parent_id");
  CREATE INDEX "legal_cases_updated_at_idx" ON "legal_cases" USING btree ("updated_at");
  CREATE INDEX "legal_cases_created_at_idx" ON "legal_cases" USING btree ("created_at");
  CREATE INDEX "filiation_requests_updated_at_idx" ON "filiation_requests" USING btree ("updated_at");
  CREATE INDEX "filiation_requests_created_at_idx" ON "filiation_requests" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forum_threads_fk" FOREIGN KEY ("forum_threads_id") REFERENCES "public"."forum_threads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forum_messages_fk" FOREIGN KEY ("forum_messages_id") REFERENCES "public"."forum_messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payments_fk" FOREIGN KEY ("payments_id") REFERENCES "public"."payments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_accounting_fk" FOREIGN KEY ("accounting_id") REFERENCES "public"."accounting"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_legal_cases_fk" FOREIGN KEY ("legal_cases_id") REFERENCES "public"."legal_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_filiation_requests_fk" FOREIGN KEY ("filiation_requests_id") REFERENCES "public"."filiation_requests"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_forum_threads_id_idx" ON "payload_locked_documents_rels" USING btree ("forum_threads_id");
  CREATE INDEX "payload_locked_documents_rels_forum_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("forum_messages_id");
  CREATE INDEX "payload_locked_documents_rels_payments_id_idx" ON "payload_locked_documents_rels" USING btree ("payments_id");
  CREATE INDEX "payload_locked_documents_rels_accounting_id_idx" ON "payload_locked_documents_rels" USING btree ("accounting_id");
  CREATE INDEX "payload_locked_documents_rels_legal_cases_id_idx" ON "payload_locked_documents_rels" USING btree ("legal_cases_id");
  CREATE INDEX "payload_locked_documents_rels_filiation_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("filiation_requests_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forum_threads" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forum_messages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forum_messages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "accounting" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "accounting_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "legal_cases_updates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "legal_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "filiation_requests" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "events" CASCADE;
  DROP TABLE "forum_threads" CASCADE;
  DROP TABLE "forum_messages" CASCADE;
  DROP TABLE "forum_messages_rels" CASCADE;
  DROP TABLE "payments" CASCADE;
  DROP TABLE "accounting" CASCADE;
  DROP TABLE "accounting_rels" CASCADE;
  DROP TABLE "legal_cases_updates" CASCADE;
  DROP TABLE "legal_cases" CASCADE;
  DROP TABLE "filiation_requests" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_events_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_forum_threads_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_forum_messages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_payments_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_accounting_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_legal_cases_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_filiation_requests_fk";
  
  DROP INDEX "payload_locked_documents_rels_events_id_idx";
  DROP INDEX "payload_locked_documents_rels_forum_threads_id_idx";
  DROP INDEX "payload_locked_documents_rels_forum_messages_id_idx";
  DROP INDEX "payload_locked_documents_rels_payments_id_idx";
  DROP INDEX "payload_locked_documents_rels_accounting_id_idx";
  DROP INDEX "payload_locked_documents_rels_legal_cases_id_idx";
  DROP INDEX "payload_locked_documents_rels_filiation_requests_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "events_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "forum_threads_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "forum_messages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "payments_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "accounting_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "legal_cases_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "filiation_requests_id";
  DROP TYPE "public"."enum_forum_threads_category";
  DROP TYPE "public"."enum_forum_threads_status";
  DROP TYPE "public"."enum_payments_status";
  DROP TYPE "public"."enum_accounting_type";
  DROP TYPE "public"."enum_legal_cases_type";
  DROP TYPE "public"."enum_legal_cases_status";
  DROP TYPE "public"."enum_filiation_requests_status";`)
}
