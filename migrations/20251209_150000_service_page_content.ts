import { sql, type MigrateDownArgs, type MigrateUpArgs } from "@payloadcms/db-vercel-postgres";

/**
 * Service and geo template fields on Pages.
 * Generated for `payload migrate`. Do not run this from the build.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "service_page_eyebrow" varchar;
    ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "service_page_title" varchar;
    ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "service_page_intro" varchar;
    ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "service_page_expect_heading" varchar;
    ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "service_page_expect_body" varchar;
    ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "service_page_cta_title" varchar;
    ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "service_page_cta_subtitle" varchar;
    ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "service_page_cta_primary_label" varchar;
    ALTER TABLE "pages" ADD COLUMN IF NOT EXISTS "service_page_cta_primary_href" varchar;

    ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_service_page_eyebrow" varchar;
    ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_service_page_title" varchar;
    ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_service_page_intro" varchar;
    ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_service_page_expect_heading" varchar;
    ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_service_page_expect_body" varchar;
    ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_service_page_cta_title" varchar;
    ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_service_page_cta_subtitle" varchar;
    ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_service_page_cta_primary_label" varchar;
    ALTER TABLE "_pages_v" ADD COLUMN IF NOT EXISTS "version_service_page_cta_primary_href" varchar;

    CREATE TABLE IF NOT EXISTS "pages_service_page_highlights" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "item" varchar
    );
    CREATE TABLE IF NOT EXISTS "pages_service_page_gallery" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "src" varchar
    );
    CREATE TABLE IF NOT EXISTS "_pages_v_version_service_page_highlights" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "item" varchar
    );
    CREATE TABLE IF NOT EXISTS "_pages_v_version_service_page_gallery" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "src" varchar
    );

    DO $$ BEGIN
      ALTER TABLE "pages_service_page_highlights"
        ADD CONSTRAINT "pages_service_page_highlights_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN
      ALTER TABLE "pages_service_page_gallery"
        ADD CONSTRAINT "pages_service_page_gallery_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN
      ALTER TABLE "_pages_v_version_service_page_highlights"
        ADD CONSTRAINT "_pages_v_version_service_page_highlights_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN
      ALTER TABLE "_pages_v_version_service_page_gallery"
        ADD CONSTRAINT "_pages_v_version_service_page_gallery_parent_id_fk"
        FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    CREATE INDEX IF NOT EXISTS "pages_service_page_highlights_order_idx" ON "pages_service_page_highlights" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "pages_service_page_highlights_parent_id_idx" ON "pages_service_page_highlights" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "pages_service_page_gallery_order_idx" ON "pages_service_page_gallery" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "pages_service_page_gallery_parent_id_idx" ON "pages_service_page_gallery" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_version_service_page_highlights_order_idx" ON "_pages_v_version_service_page_highlights" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_pages_v_version_service_page_highlights_parent_id_idx" ON "_pages_v_version_service_page_highlights" USING btree ("_parent_id");
    CREATE INDEX IF NOT EXISTS "_pages_v_version_service_page_gallery_order_idx" ON "_pages_v_version_service_page_gallery" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_pages_v_version_service_page_gallery_parent_id_idx" ON "_pages_v_version_service_page_gallery" USING btree ("_parent_id");
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP TABLE IF EXISTS "pages_service_page_highlights" CASCADE;
    DROP TABLE IF EXISTS "pages_service_page_gallery" CASCADE;
    DROP TABLE IF EXISTS "_pages_v_version_service_page_highlights" CASCADE;
    DROP TABLE IF EXISTS "_pages_v_version_service_page_gallery" CASCADE;

    ALTER TABLE "pages" DROP COLUMN IF EXISTS "service_page_eyebrow";
    ALTER TABLE "pages" DROP COLUMN IF EXISTS "service_page_title";
    ALTER TABLE "pages" DROP COLUMN IF EXISTS "service_page_intro";
    ALTER TABLE "pages" DROP COLUMN IF EXISTS "service_page_expect_heading";
    ALTER TABLE "pages" DROP COLUMN IF EXISTS "service_page_expect_body";
    ALTER TABLE "pages" DROP COLUMN IF EXISTS "service_page_cta_title";
    ALTER TABLE "pages" DROP COLUMN IF EXISTS "service_page_cta_subtitle";
    ALTER TABLE "pages" DROP COLUMN IF EXISTS "service_page_cta_primary_label";
    ALTER TABLE "pages" DROP COLUMN IF EXISTS "service_page_cta_primary_href";

    ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_service_page_eyebrow";
    ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_service_page_title";
    ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_service_page_intro";
    ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_service_page_expect_heading";
    ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_service_page_expect_body";
    ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_service_page_cta_title";
    ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_service_page_cta_subtitle";
    ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_service_page_cta_primary_label";
    ALTER TABLE "_pages_v" DROP COLUMN IF EXISTS "version_service_page_cta_primary_href";
  `);
}
