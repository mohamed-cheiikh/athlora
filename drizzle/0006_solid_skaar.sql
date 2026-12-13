ALTER TABLE "activites" ALTER COLUMN "titre_fr" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "activites" ALTER COLUMN "description_fr" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "activites" ALTER COLUMN "lieu_fr" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "evenements" ALTER COLUMN "titre_fr" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "evenements" ALTER COLUMN "description_fr" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "evenements" ALTER COLUMN "lieu_fr" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "hebergements" ALTER COLUMN "nom_fr" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "hebergements" ALTER COLUMN "description_fr" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "hebergements" ALTER COLUMN "lieu_fr" DROP NOT NULL;