ALTER TABLE "demandes_reservations" ALTER COLUMN "nb_personnes" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "demandes_reservations" ALTER COLUMN "nb_personnes" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "activites" ADD COLUMN "date_inscription_debut" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "activites" ADD COLUMN "date_inscription_fin" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "activites" ADD COLUMN "site_web" text;--> statement-breakpoint
ALTER TABLE "activites" ADD COLUMN "instagram" text;--> statement-breakpoint
ALTER TABLE "activites" ADD COLUMN "tiktok" text;--> statement-breakpoint
ALTER TABLE "activites" ADD COLUMN "facebook" text;--> statement-breakpoint
ALTER TABLE "demandes_reservations" ADD COLUMN "date_naissance" date;--> statement-breakpoint
ALTER TABLE "demandes_reservations" ADD COLUMN "lieu_naissance" varchar(120);--> statement-breakpoint
ALTER TABLE "evenements" ADD COLUMN "date_inscription_debut" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "evenements" ADD COLUMN "date_inscription_fin" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "evenements" ADD COLUMN "site_web" text;--> statement-breakpoint
ALTER TABLE "evenements" ADD COLUMN "instagram" text;--> statement-breakpoint
ALTER TABLE "evenements" ADD COLUMN "tiktok" text;--> statement-breakpoint
ALTER TABLE "evenements" ADD COLUMN "facebook" text;--> statement-breakpoint
ALTER TABLE "hebergements" ADD COLUMN "instagram" text;--> statement-breakpoint
ALTER TABLE "hebergements" ADD COLUMN "tiktok" text;--> statement-breakpoint
ALTER TABLE "hebergements" ADD COLUMN "facebook" text;