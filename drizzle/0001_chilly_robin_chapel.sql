CREATE TYPE "public"."statut_proposition" AS ENUM('en_attente', 'approuve', 'refuse');--> statement-breakpoint
CREATE TABLE "propositions" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "propositions_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"type" "type_cible" NOT NULL,
	"statut" "statut_proposition" DEFAULT 'en_attente' NOT NULL,
	"proposer_nom" varchar(120) NOT NULL,
	"proposer_email" varchar(160) NOT NULL,
	"proposer_tel" varchar(30) NOT NULL,
	"data" jsonb NOT NULL,
	"motif_refus" text,
	"reviewed_at" timestamp with time zone,
	"reviewed_by" integer,
	"locale" "locale" DEFAULT 'fr' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "propositions" ADD CONSTRAINT "propositions_reviewed_by_users_admin_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users_admin"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "propositions_statut_idx" ON "propositions" USING btree ("statut","created_at");--> statement-breakpoint
CREATE INDEX "propositions_type_statut_idx" ON "propositions" USING btree ("type","statut");