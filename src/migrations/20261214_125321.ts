import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Safe localization migration for the existing ProFix database.
 * It creates locale tables and copies the current English values without
 * dropping or rebuilding any existing collection, version, or settings table.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`CREATE TYPE "public"."_locales" AS ENUM ('en', 'fr');
CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM ('en', 'fr');
CREATE TYPE "public"."enum__services_v_published_locale" AS ENUM ('en', 'fr');
CREATE TYPE "public"."enum__projects_v_published_locale" AS ENUM ('en', 'fr');
CREATE TYPE "public"."enum__products_v_published_locale" AS ENUM ('en', 'fr');
CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM ('en', 'fr');
CREATE TYPE "public"."enum__testimonials_v_published_locale" AS ENUM ('en', 'fr');
ALTER TABLE "public"."_pages_v" ADD COLUMN "snapshot" boolean, ADD COLUMN "published_locale" "public"."enum__pages_v_published_locale";
ALTER TABLE "public"."_services_v" ADD COLUMN "snapshot" boolean, ADD COLUMN "published_locale" "public"."enum__services_v_published_locale";
ALTER TABLE "public"."_projects_v" ADD COLUMN "snapshot" boolean, ADD COLUMN "published_locale" "public"."enum__projects_v_published_locale";
ALTER TABLE "public"."_products_v" ADD COLUMN "snapshot" boolean, ADD COLUMN "published_locale" "public"."enum__products_v_published_locale";
ALTER TABLE "public"."_posts_v" ADD COLUMN "snapshot" boolean, ADD COLUMN "published_locale" "public"."enum__posts_v_published_locale";
ALTER TABLE "public"."_testimonials_v" ADD COLUMN "snapshot" boolean, ADD COLUMN "published_locale" "public"."enum__testimonials_v_published_locale";
CREATE TABLE "pages_locales" (title varchar, hero_heading varchar, hero_subheading varchar, story_heading varchar, story_text varchar, content jsonb, meta_title varchar, meta_description varchar, meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "pages_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE CASCADE);
CREATE TABLE "_pages_v_locales" (version_title varchar, version_hero_heading varchar, version_hero_subheading varchar, version_story_heading varchar, version_story_text varchar, version_content jsonb, version_meta_title varchar, version_meta_description varchar, version_meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "_pages_v_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE CASCADE);
CREATE TABLE "services_offerings_locales" (label varchar, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" varchar NOT NULL, CONSTRAINT "services_offerings_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_offerings"("id") ON DELETE CASCADE);
CREATE TABLE "services_faqs_locales" (question varchar, answer varchar, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" varchar NOT NULL, CONSTRAINT "services_faqs_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_faqs"("id") ON DELETE CASCADE);
CREATE TABLE "services_locales" (title varchar, summary varchar, description jsonb, meta_title varchar, meta_description varchar, meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "services_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE CASCADE);
CREATE TABLE "_services_v_version_offerings_locales" (label varchar, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "_services_v_version_offerings_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_offerings"("id") ON DELETE CASCADE);
CREATE TABLE "_services_v_version_faqs_locales" (question varchar, answer varchar, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "_services_v_version_faqs_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v_version_faqs"("id") ON DELETE CASCADE);
CREATE TABLE "_services_v_locales" (version_title varchar, version_summary varchar, version_description jsonb, version_meta_title varchar, version_meta_description varchar, version_meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "_services_v_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE CASCADE);
CREATE TABLE "projects_locales" (title varchar, client varchar, location varchar, summary varchar, details jsonb, meta_title varchar, meta_description varchar, meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "projects_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE CASCADE);
CREATE TABLE "_projects_v_locales" (version_title varchar, version_client varchar, version_location varchar, version_summary varchar, version_details jsonb, version_meta_title varchar, version_meta_description varchar, version_meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "_projects_v_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE CASCADE);
CREATE TABLE "products_specifications_locales" (label varchar, value varchar, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" varchar NOT NULL, CONSTRAINT "products_specifications_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_specifications"("id") ON DELETE CASCADE);
CREATE TABLE "products_locales" (name varchar, brand varchar, short_description varchar, description jsonb, meta_title varchar, meta_description varchar, meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "products_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE CASCADE);
CREATE TABLE "_products_v_version_specifications_locales" (label varchar, value varchar, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "_products_v_version_specifications_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v_version_specifications"("id") ON DELETE CASCADE);
CREATE TABLE "_products_v_locales" (version_name varchar, version_brand varchar, version_short_description varchar, version_description jsonb, version_meta_title varchar, version_meta_description varchar, version_meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "_products_v_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE CASCADE);
CREATE TABLE "posts_locales" (title varchar, excerpt varchar, body jsonb, meta_title varchar, meta_description varchar, meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "posts_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE CASCADE);
CREATE TABLE "_posts_v_locales" (version_title varchar, version_excerpt varchar, version_body jsonb, version_meta_title varchar, version_meta_description varchar, version_meta_image_id integer, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "_posts_v_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE CASCADE);
CREATE TABLE "testimonials_locales" (author_role varchar, quote varchar, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "testimonials_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."testimonials"("id") ON DELETE CASCADE);
CREATE TABLE "_testimonials_v_locales" (version_author_role varchar, version_quote varchar, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "_testimonials_v_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_testimonials_v"("id") ON DELETE CASCADE);
CREATE TABLE "site_settings_locations_locales" (name varchar NOT NULL, address varchar NOT NULL, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" varchar NOT NULL, CONSTRAINT "site_settings_locations_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_locations"("id") ON DELETE CASCADE);
CREATE TABLE "site_settings_locales" (company_name varchar NOT NULL DEFAULT 'ProFix Tech', tagline varchar DEFAULT 'Fix. Build. Connect.', contact_opening_hours varchar, "id" serial PRIMARY KEY NOT NULL, "_locale" "public"."_locales" NOT NULL, "_parent_id" integer NOT NULL, CONSTRAINT "site_settings_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE CASCADE);
CREATE UNIQUE INDEX "pages_locales_locale_parent_unique" ON "public"."pages_locales" ("_locale", "_parent_id");
CREATE INDEX "pages_locales_parent_idx" ON "public"."pages_locales" ("_parent_id");
CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_unique" ON "public"."_pages_v_locales" ("_locale", "_parent_id");
CREATE INDEX "_pages_v_locales_parent_idx" ON "public"."_pages_v_locales" ("_parent_id");
CREATE UNIQUE INDEX "services_offerings_locales_locale_parent_unique" ON "public"."services_offerings_locales" ("_locale", "_parent_id");
CREATE INDEX "services_offerings_locales_parent_idx" ON "public"."services_offerings_locales" ("_parent_id");
CREATE UNIQUE INDEX "services_faqs_locales_locale_parent_unique" ON "public"."services_faqs_locales" ("_locale", "_parent_id");
CREATE INDEX "services_faqs_locales_parent_idx" ON "public"."services_faqs_locales" ("_parent_id");
CREATE UNIQUE INDEX "services_locales_locale_parent_unique" ON "public"."services_locales" ("_locale", "_parent_id");
CREATE INDEX "services_locales_parent_idx" ON "public"."services_locales" ("_parent_id");
CREATE UNIQUE INDEX "_services_v_version_offerings_locales_locale_parent_unique" ON "public"."_services_v_version_offerings_locales" ("_locale", "_parent_id");
CREATE INDEX "_services_v_version_offerings_locales_parent_idx" ON "public"."_services_v_version_offerings_locales" ("_parent_id");
CREATE UNIQUE INDEX "_services_v_version_faqs_locales_locale_parent_unique" ON "public"."_services_v_version_faqs_locales" ("_locale", "_parent_id");
CREATE INDEX "_services_v_version_faqs_locales_parent_idx" ON "public"."_services_v_version_faqs_locales" ("_parent_id");
CREATE UNIQUE INDEX "_services_v_locales_locale_parent_unique" ON "public"."_services_v_locales" ("_locale", "_parent_id");
CREATE INDEX "_services_v_locales_parent_idx" ON "public"."_services_v_locales" ("_parent_id");
CREATE UNIQUE INDEX "projects_locales_locale_parent_unique" ON "public"."projects_locales" ("_locale", "_parent_id");
CREATE INDEX "projects_locales_parent_idx" ON "public"."projects_locales" ("_parent_id");
CREATE UNIQUE INDEX "_projects_v_locales_locale_parent_unique" ON "public"."_projects_v_locales" ("_locale", "_parent_id");
CREATE INDEX "_projects_v_locales_parent_idx" ON "public"."_projects_v_locales" ("_parent_id");
CREATE UNIQUE INDEX "products_specifications_locales_locale_parent_unique" ON "public"."products_specifications_locales" ("_locale", "_parent_id");
CREATE INDEX "products_specifications_locales_parent_idx" ON "public"."products_specifications_locales" ("_parent_id");
CREATE UNIQUE INDEX "products_locales_locale_parent_unique" ON "public"."products_locales" ("_locale", "_parent_id");
CREATE INDEX "products_locales_parent_idx" ON "public"."products_locales" ("_parent_id");
CREATE UNIQUE INDEX "_products_v_version_specifications_locales_locale_parent_unique" ON "public"."_products_v_version_specifications_locales" ("_locale", "_parent_id");
CREATE INDEX "_products_v_version_specifications_locales_parent_idx" ON "public"."_products_v_version_specifications_locales" ("_parent_id");
CREATE UNIQUE INDEX "_products_v_locales_locale_parent_unique" ON "public"."_products_v_locales" ("_locale", "_parent_id");
CREATE INDEX "_products_v_locales_parent_idx" ON "public"."_products_v_locales" ("_parent_id");
CREATE UNIQUE INDEX "posts_locales_locale_parent_unique" ON "public"."posts_locales" ("_locale", "_parent_id");
CREATE INDEX "posts_locales_parent_idx" ON "public"."posts_locales" ("_parent_id");
CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_unique" ON "public"."_posts_v_locales" ("_locale", "_parent_id");
CREATE INDEX "_posts_v_locales_parent_idx" ON "public"."_posts_v_locales" ("_parent_id");
CREATE UNIQUE INDEX "testimonials_locales_locale_parent_unique" ON "public"."testimonials_locales" ("_locale", "_parent_id");
CREATE INDEX "testimonials_locales_parent_idx" ON "public"."testimonials_locales" ("_parent_id");
CREATE UNIQUE INDEX "_testimonials_v_locales_locale_parent_unique" ON "public"."_testimonials_v_locales" ("_locale", "_parent_id");
CREATE INDEX "_testimonials_v_locales_parent_idx" ON "public"."_testimonials_v_locales" ("_parent_id");
CREATE UNIQUE INDEX "site_settings_locations_locales_locale_parent_unique" ON "public"."site_settings_locations_locales" ("_locale", "_parent_id");
CREATE INDEX "site_settings_locations_locales_parent_idx" ON "public"."site_settings_locations_locales" ("_parent_id");
CREATE UNIQUE INDEX "site_settings_locales_locale_parent_unique" ON "public"."site_settings_locales" ("_locale", "_parent_id");
CREATE INDEX "site_settings_locales_parent_idx" ON "public"."site_settings_locales" ("_parent_id");

CREATE INDEX "pages_meta_meta_image_idx_locales_idx" ON "public"."pages_locales" ("meta_image_id", "_locale");
CREATE INDEX "_pages_v_version_meta_version_meta_image_idx_locales_idx" ON "public"."_pages_v_locales" ("version_meta_image_id", "_locale");
CREATE INDEX "services_meta_meta_image_idx_locales_idx" ON "public"."services_locales" ("meta_image_id", "_locale");
CREATE INDEX "_services_v_version_meta_version_meta_image_idx_locales_idx" ON "public"."_services_v_locales" ("version_meta_image_id", "_locale");
CREATE INDEX "projects_meta_meta_image_idx_locales_idx" ON "public"."projects_locales" ("meta_image_id", "_locale");
CREATE INDEX "_projects_v_version_meta_version_meta_image_idx_locales_idx" ON "public"."_projects_v_locales" ("version_meta_image_id", "_locale");
CREATE INDEX "products_meta_meta_image_idx_locales_idx" ON "public"."products_locales" ("meta_image_id", "_locale");
CREATE INDEX "_products_v_version_meta_version_meta_image_idx_locales_idx" ON "public"."_products_v_locales" ("version_meta_image_id", "_locale");
CREATE INDEX "posts_meta_meta_image_idx_locales_idx" ON "public"."posts_locales" ("meta_image_id", "_locale");
CREATE INDEX "_posts_v_version_meta_version_meta_image_idx_locales_idx" ON "public"."_posts_v_locales" ("version_meta_image_id", "_locale");

INSERT INTO services_locales (title, summary, description, meta_title, meta_description, meta_image_id, _locale, _parent_id)
SELECT title, summary, description, meta_title, meta_description, meta_image_id, 'en', id FROM services;
INSERT INTO services_offerings_locales (label, _locale, _parent_id)
SELECT label, 'en', id FROM services_offerings;
INSERT INTO services_faqs_locales (question, answer, _locale, _parent_id)
SELECT question, answer, 'en', id FROM services_faqs;
INSERT INTO _services_v_locales (version_title, version_summary, version_description, version_meta_title, version_meta_description, version_meta_image_id, _locale, _parent_id)
SELECT version_title, version_summary, version_description, version_meta_title, version_meta_description, version_meta_image_id, 'en', id FROM _services_v;
INSERT INTO _services_v_version_offerings_locales (label, _locale, _parent_id)
SELECT label, 'en', id FROM _services_v_version_offerings;
INSERT INTO _services_v_version_faqs_locales (question, answer, _locale, _parent_id)
SELECT question, answer, 'en', id FROM _services_v_version_faqs;
INSERT INTO site_settings_locales (company_name, tagline, contact_opening_hours, _locale, _parent_id)
SELECT company_name, tagline, contact_opening_hours, 'en', id FROM site_settings;
INSERT INTO pages_locales (title, hero_heading, hero_subheading, story_heading, story_text, content, meta_title, meta_description, meta_image_id, _locale, _parent_id)
SELECT title, hero_heading, hero_subheading, story_heading, story_text, content, meta_title, meta_description, meta_image_id, 'en', id FROM pages;
INSERT INTO _pages_v_locales (version_title, version_hero_heading, version_hero_subheading, version_story_heading, version_story_text, version_content, version_meta_title, version_meta_description, version_meta_image_id, _locale, _parent_id)
SELECT version_title, version_hero_heading, version_hero_subheading, version_story_heading, version_story_text, version_content, version_meta_title, version_meta_description, version_meta_image_id, 'en', id FROM _pages_v;
INSERT INTO projects_locales (title, client, location, summary, details, meta_title, meta_description, meta_image_id, _locale, _parent_id)
SELECT title, client, location, summary, details, meta_title, meta_description, meta_image_id, 'en', id FROM projects;
INSERT INTO _projects_v_locales (version_title, version_client, version_location, version_summary, version_details, version_meta_title, version_meta_description, version_meta_image_id, _locale, _parent_id)
SELECT version_title, version_client, version_location, version_summary, version_details, version_meta_title, version_meta_description, version_meta_image_id, 'en', id FROM _projects_v;
INSERT INTO products_locales (name, brand, short_description, description, meta_title, meta_description, meta_image_id, _locale, _parent_id)
SELECT name, brand, short_description, description, meta_title, meta_description, meta_image_id, 'en', id FROM products;
INSERT INTO products_specifications_locales (label, value, _locale, _parent_id)
SELECT label, value, 'en', id FROM products_specifications;
INSERT INTO _products_v_locales (version_name, version_brand, version_short_description, version_description, version_meta_title, version_meta_description, version_meta_image_id, _locale, _parent_id)
SELECT version_name, version_brand, version_short_description, version_description, version_meta_title, version_meta_description, version_meta_image_id, 'en', id FROM _products_v;
INSERT INTO _products_v_version_specifications_locales (label, value, _locale, _parent_id)
SELECT label, value, 'en', id FROM _products_v_version_specifications;
INSERT INTO posts_locales (title, excerpt, body, meta_title, meta_description, meta_image_id, _locale, _parent_id)
SELECT title, excerpt, body, meta_title, meta_description, meta_image_id, 'en', id FROM posts;
INSERT INTO _posts_v_locales (version_title, version_excerpt, version_body, version_meta_title, version_meta_description, version_meta_image_id, _locale, _parent_id)
SELECT version_title, version_excerpt, version_body, version_meta_title, version_meta_description, version_meta_image_id, 'en', id FROM _posts_v;
INSERT INTO testimonials_locales (author_role, quote, _locale, _parent_id)
SELECT author_role, quote, 'en', id FROM testimonials;
INSERT INTO _testimonials_v_locales (version_author_role, version_quote, _locale, _parent_id)
SELECT version_author_role, version_quote, 'en', id FROM _testimonials_v;
UPDATE _pages_v SET published_locale = 'en' WHERE published_locale IS NULL;
UPDATE _services_v SET published_locale = 'en' WHERE published_locale IS NULL;
UPDATE _projects_v SET published_locale = 'en' WHERE published_locale IS NULL;
UPDATE _products_v SET published_locale = 'en' WHERE published_locale IS NULL;
UPDATE _posts_v SET published_locale = 'en' WHERE published_locale IS NULL;
UPDATE _testimonials_v SET published_locale = 'en' WHERE published_locale IS NULL;
ALTER TABLE pages_locales ADD CONSTRAINT pages_locales_meta_image_fk FOREIGN KEY (meta_image_id) REFERENCES media(id) ON DELETE SET NULL;
ALTER TABLE _pages_v_locales ADD CONSTRAINT pages_v_locales_meta_image_fk FOREIGN KEY (version_meta_image_id) REFERENCES media(id) ON DELETE SET NULL;
ALTER TABLE services_locales ADD CONSTRAINT services_locales_meta_image_fk FOREIGN KEY (meta_image_id) REFERENCES media(id) ON DELETE SET NULL;
ALTER TABLE _services_v_locales ADD CONSTRAINT services_v_locales_meta_image_fk FOREIGN KEY (version_meta_image_id) REFERENCES media(id) ON DELETE SET NULL;
ALTER TABLE projects_locales ADD CONSTRAINT projects_locales_meta_image_fk FOREIGN KEY (meta_image_id) REFERENCES media(id) ON DELETE SET NULL;
ALTER TABLE _projects_v_locales ADD CONSTRAINT projects_v_locales_meta_image_fk FOREIGN KEY (version_meta_image_id) REFERENCES media(id) ON DELETE SET NULL;
ALTER TABLE products_locales ADD CONSTRAINT products_locales_meta_image_fk FOREIGN KEY (meta_image_id) REFERENCES media(id) ON DELETE SET NULL;
ALTER TABLE _products_v_locales ADD CONSTRAINT products_v_locales_meta_image_fk FOREIGN KEY (version_meta_image_id) REFERENCES media(id) ON DELETE SET NULL;
ALTER TABLE posts_locales ADD CONSTRAINT posts_locales_meta_image_fk FOREIGN KEY (meta_image_id) REFERENCES media(id) ON DELETE SET NULL;
ALTER TABLE _posts_v_locales ADD CONSTRAINT posts_v_locales_meta_image_fk FOREIGN KEY (version_meta_image_id) REFERENCES media(id) ON DELETE SET NULL;

INSERT INTO site_settings_locations_locales (name, address, _locale, _parent_id)
SELECT name, address, 'en', id FROM site_settings_locations;
`)
}

/** Removes only the localization structures introduced by this migration. */
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DROP TABLE "site_settings_locales" CASCADE;
DROP TABLE "site_settings_locations_locales" CASCADE;
DROP TABLE "_testimonials_v_locales" CASCADE;
DROP TABLE "testimonials_locales" CASCADE;
DROP TABLE "_posts_v_locales" CASCADE;
DROP TABLE "posts_locales" CASCADE;
DROP TABLE "_products_v_locales" CASCADE;
DROP TABLE "_products_v_version_specifications_locales" CASCADE;
DROP TABLE "products_locales" CASCADE;
DROP TABLE "products_specifications_locales" CASCADE;
DROP TABLE "_projects_v_locales" CASCADE;
DROP TABLE "projects_locales" CASCADE;
DROP TABLE "_services_v_locales" CASCADE;
DROP TABLE "_services_v_version_faqs_locales" CASCADE;
DROP TABLE "_services_v_version_offerings_locales" CASCADE;
DROP TABLE "services_locales" CASCADE;
DROP TABLE "services_faqs_locales" CASCADE;
DROP TABLE "services_offerings_locales" CASCADE;
DROP TABLE "_pages_v_locales" CASCADE;
DROP TABLE "pages_locales" CASCADE;
ALTER TABLE "_pages_v" DROP COLUMN "published_locale", DROP COLUMN "snapshot";
ALTER TABLE "_services_v" DROP COLUMN "published_locale", DROP COLUMN "snapshot";
ALTER TABLE "_projects_v" DROP COLUMN "published_locale", DROP COLUMN "snapshot";
ALTER TABLE "_products_v" DROP COLUMN "published_locale", DROP COLUMN "snapshot";
ALTER TABLE "_posts_v" DROP COLUMN "published_locale", DROP COLUMN "snapshot";
ALTER TABLE "_testimonials_v" DROP COLUMN "published_locale", DROP COLUMN "snapshot";
DROP TYPE "public"."enum__pages_v_published_locale";
DROP TYPE "public"."enum__services_v_published_locale";
DROP TYPE "public"."enum__projects_v_published_locale";
DROP TYPE "public"."enum__products_v_published_locale";
DROP TYPE "public"."enum__posts_v_published_locale";
DROP TYPE "public"."enum__testimonials_v_published_locale";
DROP TYPE "public"."_locales";`)
}
