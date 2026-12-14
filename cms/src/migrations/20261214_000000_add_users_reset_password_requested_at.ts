import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

// Payload 3.96 (Update auf Next.js 16) führt das Auth-Feld `resetPasswordRequestedAt` ein.
// Ohne die Spalte schlägt jeder users-Query fehl (Admin-Login 500).
// Guarded, damit sie auf DBs, auf denen Payload das Schema schon gepusht hat, sicher durchläuft.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(
    sql`ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "reset_password_requested_at" timestamp(3) with time zone`,
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`ALTER TABLE "users" DROP COLUMN IF EXISTS "reset_password_requested_at"`)
}
