import Head from 'next/head'
import { useState } from 'react'
import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function Upload(){
  const [file, setFile] = useState<File | null>(null)
  const [course, setCourse] = useState('')
  const [instructor, setInstructor] = useState('')
  const [consent, setConsent] = useState(true)
  const [message, setMessage] = useState('')

  async function submit(e:any){
    e.preventDefault()
    if(!file){ setMessage('لطفاً یک فایل انتخاب کنید'); return }
    const form = new FormData()
    form.append('video', file)
    form.append('course_name', course)
    form.append('instructor', instructor)
    form.append('consent', String(consent))

    setMessage('در حال آپلود...')
    const res = await fetch('/api/upload', { method: 'POST', body: form })
    const data = await res.json()
    if(res.ok){
      setMessage('آپلود موفق — Job created: ' + data.job_id)
    } else {
      setMessage('خطا: ' + (data.error || 'نامشخص'))
    }
  }

  return (
    <>
      <Head><title>آپلود ویدئو — دیدگر</title></Head>
      <main className="container py-12">
        <div className="card">
          <h2 className="text-2xl font-bold mb-2">آپلود ویدئو</h2>
          <p className="text-sm text-slate-600 mb-4">فایل و متادیتای دوره را وارد کنید. در صورت تیک زدن گزینهٔ استفاده برای آموزش، ویدئو به‌صورت ناشناس برای بهبود مدل استفاده می‌شود.</p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">فایل ویدئو</label>
              <input type="file" accept="video/*" onChange={e=> setFile(e.target.files?.[0] ?? null)} className="block w-full text-sm"/>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">نام دوره</label>
                <input required value={course} onChange={e=>setCourse(e.target.value)} className="w-full rounded px-3 py-2 border"/>
              </div>
              <div>
                <label className="block text-sm mb-1">مدرس</label>
                <input required value={instructor} onChange={e=>setInstructor(e.target.value)} className="w-full rounded px-3 py-2 border"/>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input id="consent" type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} />
              <label htmlFor="consent" className="text-sm">اجازه استفاده ناشناس برای بهبود مدل (اختیاری)</label>
            </div>

            <div className="flex items-center gap-3">
              <button className="btn btn-primary" type="submit">آپلود و ایجاد Job</button>
              <div className="text-sm text-slate-600">{message}</div>
            </div>
          </form>
        </div>
      </main>
    </>
  )
}
