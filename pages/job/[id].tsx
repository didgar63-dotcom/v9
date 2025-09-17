import { useRouter } from 'next/router'
import useSWR from 'swr'
import Head from 'next/head'

const fetcher = (url:string)=> fetch(url).then(r=>r.json())

export default function Job(){
  const router = useRouter()
  const { id } = router.query
  const { data } = useSWR(id ? '/api/job/'+id : null, fetcher)

  return (
    <>
      <Head><title>Job {id} — دیدگر</title></Head>
      <main className="container py-12">
        <div className="card">
          <h2 className="text-xl font-bold mb-2">Job {id}</h2>
          {!data && <div>در حال بارگذاری...</div>}
          {data && (
            <div className="space-y-3">
              <div>وضعیت: <strong>{data.status}</strong></div>
              <div>متادیتا: <pre className="bg-white/60 p-3 rounded text-sm">{JSON.stringify(data.metadata,null,2)}</pre></div>
              <div>نتایج نمونه (summary): <div className="mt-2 p-3 bg-white/60 rounded">{data.report?.summary || 'هنوز گزارشی تولید نشده'}</div></div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
