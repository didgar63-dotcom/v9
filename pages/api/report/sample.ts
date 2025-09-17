import type { NextApiRequest, NextApiResponse } from 'next'

const sample = {
  job_id: 'job-20250917-0001',
  metadata: { course_name: 'محاسبات دیفرانسیل', instructor: 'Dr. X', language: 'fa', consent: true },
  report: { summary: 'نمونهٔ گزارش: کیفیت تدریس خوب، چند اشتباه در استدلال.', scores: { scientific_accuracy: 0.72, clarity: 0.81 } }
}

export default function handler(req: NextApiRequest, res: NextApiResponse){
  res.setHeader('Content-Disposition','attachment; filename=report-sample.json')
  res.status(200).json(sample)
}
