import { pool } from '@/lib/db'

export type HelpRequest = { id: number; name: string; need: string; created_at: Date }

export async function createHelpRequest({ name, need }: { name: string; need: string }) {
  await pool.query('insert into help_requests (name, need) values ($1, $2)', [name, need])
}

export async function listHelpRequests(): Promise<HelpRequest[]> {
  const { rows } = await pool.query(
    'select id, name, need, created_at from help_requests order by created_at desc limit 200',
  )
  return rows
}
