import Head from 'next/head'
import useSWR from 'swr'
import Link from 'next/link'

const fetcher = (url:string)=> fetch(url).then(r=>r.json())

export default function Processing(){
  const {data,mutate} = useSWR('/api/jobs', fetcher, {refreshInterval:3000})

  return (
    <>
      <Head><title>وضعیت پردازش — دیدگر</title></Head>
      <main className="container py-12">
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">صف پردازش (Jobs)</h2>
          <p className="text-sm text-slate-600 mb-4">در اینجا وضعیت jobها را می‌توانید مشاهده کنید و به صفحهٔ هر job بروید.</p>

          <div className="space-y-3">
            {!data?.jobs?.length && <div className="text-sm text-slate-500">هیچ job فعالی وجود ندارد.</div>}
            {data?.jobs?.map((j:any)=> (
              <div key={j.job_id} className="border rounded p-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{j.metadata?.course_name || 'بدون نام'}</div>
                  <div className="text-xs text-slate-500">Job: {j.job_id} — وضعیت: {j.status}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={'/job/'+j.job_id}><a className="text-sm text-didgar-600">مشاهده</a></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
