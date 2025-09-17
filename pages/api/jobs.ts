import type { NextApiRequest, NextApiResponse } from 'next'

type Job = {
  job_id: string,
  status: string,
  metadata?: any,
  report?: any
}

let jobs: Job[] = []

export function addJob(job: Job){
  jobs.unshift(job)
}

export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method === 'GET'){
    return res.status(200).json({ jobs })
  }
  res.status(405).json({ error: 'Method not allowed' })
}
