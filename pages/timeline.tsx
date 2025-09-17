import Head from 'next/head'

export default function Timeline(){
  const segments = [
    {start:0, end:12, text:'مقدمه و خوش‌آمدگویی', confidence:0.98},
    {start:12, end:45, text:'تعاریف پایه و فرمول اول', confidence:0.85},
    {start:45, end:90, text:'مثال عملی و حل مسئله', confidence:0.62},
  ]
  return (
    <>
      <Head><title>Timeline — دیدگر</title></Head>
      <main className="container py-12">
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Timeline — پیش‌نمایش</h2>
          <p className="text-sm text-slate-600 mb-4">نمونهٔ همگام‌سازی و هایلایت نواحی با confidence پایین.</p>
          <div className="space-y-3">
            {segments.map((s,idx)=> (
              <div key={idx} className="p-3 rounded border flex items-center justify-between">
                <div>
                  <div className="font-medium">{s.text}</div>
                  <div className="text-xs text-slate-500">از {s.start}s تا {s.end}s</div>
                </div>
                <div>
                  <div className={`px-3 py-1 rounded-full text-sm ${s.confidence < 0.7 ? 'bg-yellow-200 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{Math.round(s.confidence*100)}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
