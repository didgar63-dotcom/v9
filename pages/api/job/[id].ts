import type { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  const { id } = req.query
  const job = { job_id: id, status: 'done', metadata: { course_name: 'نمونه' }, report: { summary: 'گزارش نمونه' } }
  res.status(200).json(job)
}
