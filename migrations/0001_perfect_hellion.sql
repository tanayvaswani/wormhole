CREATE TABLE "prompt" (
	"cuid" text PRIMARY KEY NOT NULL,
	"content" text NOT NULL,
	"type" text DEFAULT '' NOT NULL,
	"variables" text DEFAULT '[]' NOT NULL,
	"model" text NOT NULL,
	"model_settings" text DEFAULT '{}' NOT NULL,
	"live" boolean DEFAULT false NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"span_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "prompt_registry" (
	"cuid" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"prompt_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
DROP TABLE "todo" CASCADE;--> statement-breakpoint
ALTER TABLE "prompt_registry" ADD CONSTRAINT "prompt_registry_prompt_id_prompt_cuid_fk" FOREIGN KEY ("prompt_id") REFERENCES "public"."prompt"("cuid") ON DELETE no action ON UPDATE no action;