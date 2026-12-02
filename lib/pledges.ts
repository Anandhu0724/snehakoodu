import { pool } from '@/lib/db'

export type Pledge = {
  id: number
  donor_name: string
  phone: string
  category: string
  description: string
  receiving_point: string
  preference: string
  created_at: string
}

export type PledgeInput = {
  donorName: string
  phone: string
  donorType: string
  category: string
  message: string
  dropOffPlace: string
}

export async function listPledges(limit = 200) {
  const [pledgeResult, countResult] = await Promise.all([
    pool.query<Pledge>(
      `select id, donor_name, phone, category, description, receiving_point, preference, created_at
       from donations
       order by created_at desc
       limit $1`,
      [limit],
    ),
    pool.query<{ total: string }>('select count(*)::text as total from donations'),
  ])

  return {
    pledges: pledgeResult.rows,
    totalCount: Number(countResult.rows[0]?.total ?? 0),
  }
}

export async function createPledge(input: PledgeInput) {
  await pool.query(
    `insert into donations (donor_name, phone, category, description, receiving_point, preference)
     values ($1, $2, $3, $4, $5, $6)`,
    [input.donorName, input.phone, input.category, input.message, input.dropOffPlace, input.donorType],
  )
}
