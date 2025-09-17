import Head from 'next/head'

const sample = {
  job_id: 'job-20250917-0001',
  metadata: { course_name: 'محاسبات دیفرانسیل', instructor: 'Dr. X', language: 'fa', consent: true },
  report: { summary: 'نمونهٔ گزارش: کیفیت تدریس خوب، چند اشتباه در استدلال.', scores: { scientific_accuracy: 0.72, clarity: 0.81 } }
}

export default function Report(){
  return (
    <>
      <Head><title>Report — دیدگر</title></Head>
      <main className="container py-12">
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">نمونه گزارش</h2>
          <div className="mb-4 text-slate-700">{sample.report.summary}</div>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="p-4 rounded border bg-white/60">
              <div className="text-sm text-slate-500">Scientific accuracy</div>
              <div className="text-lg font-bold">{Math.round(sample.report.scores.scientific_accuracy*100)}%</div>
            </div>
            <div className="p-4 rounded border bg-white/60">
              <div className="text-sm text-slate-500">Clarity</div>
              <div className="text-lg font-bold">{Math.round(sample.report.scores.clarity*100)}%</div>
            </div>
            <div className="p-4 rounded border bg-white/60">
              <div className="text-sm text-slate-500">Audit ID</div>
              <div className="text-lg font-bold">audit-20250917-01</div>
            </div>
          </div>

          <a href="/api/report/sample" className="btn btn-primary">دانلود JSON نمونه</a>
        </div>
      </main>
    </>
  )
}
