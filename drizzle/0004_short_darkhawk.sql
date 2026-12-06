ALTER TABLE "activites" ADD COLUMN "tags" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "evenements" ADD COLUMN "tags" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "hebergements" ADD COLUMN "tags" jsonb DEFAULT '[]'::jsonb NOT NULL;