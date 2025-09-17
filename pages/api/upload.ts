import type { NextApiRequest, NextApiResponse } from 'next'
import { addJob } from './jobs'

export const config = {
  api: {
    bodyParser: false, // we will stream or ignore for demo
  }
}

function parseForm(req: NextApiRequest){
  // For demo purposes, we won't parse multipart; we'll fake a job creation.
  // In a production app use formidable or multer to handle uploads and then create job.
  return {
    metadata: {
      course_name: req.headers['x-course-name'] || 'نمونه',
      instructor: req.headers['x-instructor'] || 'Unknown',
      consent: req.headers['x-consent'] === 'true'
    }
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  // create a fake job id
  const id = 'job-' + Date.now()
  const { metadata } = parseForm(req)
  const job = { job_id: id, status: 'queued', metadata }
  addJob(job)
  res.status(200).json({ job_id: id, status: 'queued' })
}
