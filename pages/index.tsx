import Head from 'next/head'
import Link from 'next/link'

export default function Home(){
  return (
    <>
      <Head>
        <title>دیدگر — تحلیل ویدئوهای آموزشی (MVP)</title>
      </Head>

      <main className="container py-16">
        <section className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="kicker">نسخهٔ MVP</div>
            <h1 className="text-4xl font-extrabold mb-4">پلتفرم مولتی‌مدال<br/>تحلیل و اعتبارسنجی ویدئوهای آموزشی</h1>
            <p className="mb-6 text-slate-700">خلاصه‌ای از قابلیت‌ها: استخراج متن و فرمول، تشخیص نقاط ضعف، تولید گزارش قابل استناد و مسیر تصحیح انسانی.</p>
            <div className="flex gap-3">
              <Link href="/upload"><a className="btn btn-primary">شروع آپلود</a></Link>
              <Link href="/report"><a className="btn btn-ghost">مشاهده نمونه گزارش</a></Link>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-3">ویژگی‌های کلیدی</h3>
            <ul className="space-y-2 text-slate-700">
              <li>پایپ‌لاین صوتی و تصویری مولتی‌مدال</li>
              <li>Timeline همگام با transcript و فرمول‌ها</li>
              <li>پنل تصحیح سریع برای اساتید و بازبین‌ها</li>
              <li>گزارش‌های PDF قابل استناد با audit id</li>
            </ul>
          </div>
        </section>

        <section className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="card">
            <h4 className="font-semibold mb-2">داشبورد</h4>
            <p className="text-sm text-slate-600">مقایسه دوره‌ها، ترند دقت ASR و نرخ نیاز به بازبینی انسانی.</p>
          </div>
          <div className="card">
            <h4 className="font-semibold mb-2">Timeline</h4>
            <p className="text-sm text-slate-600">همگام‌سازی ویدئو با transcript و هایلایت نقاط با confidence پایین.</p>
          </div>
          <div className="card">
            <h4 className="font-semibold mb-2">امنیت</h4>
            <p className="text-sm text-slate-600">Consent، حذف داده و audit trail از روز اول.</p>
          </div>
        </section>
      </main>
    </>
  )
}
