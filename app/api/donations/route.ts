import { NextResponse } from 'next/server'
import { desc, sql } from 'drizzle-orm'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const result = await db.execute(sql`
      SELECT id, donor_name, phone, category, description, preference, receiving_point, created_at
      FROM donations
      ORDER BY created_at DESC
      LIMIT 200
    `)
    return NextResponse.json({ donations: result.rows })
  } catch {
    return NextResponse.json({ error: 'Unable to load pledges.' }, { status: 500 })
  }
}
