import { Container } from '@/components'
import type { Language } from '@/lib/content'

interface PageProps {
  params: Promise<{ lang: Language }>
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'zh' }]
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params
  return {
    title: lang === 'zh' ? '萨克斯指法表' : 'Saxophone Fingering Chart',
    description: lang === 'zh'
      ? '中音萨克斯完整指法表：从低音Bb到高音F#，所有常规指法一览。'
      : 'Complete alto saxophone fingering chart: all standard fingerings from low Bb to high F#.',
  }
}

const FINGERINGS = [
  { note: 'B♭ (low)', left: 'Bis', right: '1-2-3', octave: false },
  { note: 'B', left: 'T-1', right: '1-2-3', octave: false },
  { note: 'C', left: 'T-1-2', right: '1-2-3', octave: false },
  { note: 'C♯/D♭', left: 'T-1-2-3', right: '1-2-3', octave: false },
  { note: 'D', left: 'T-1-2-3', right: '1-2', octave: false },
  { note: 'E♭', left: 'T-1-2-3', right: '1', octave: false },
  { note: 'E', left: 'T-1-2-3', right: '', octave: false },
  { note: 'F', left: 'T-1-2', right: '1', octave: false },
  { note: 'F♯/G♭', left: 'T-1', right: '2-3', octave: false },
  { note: 'G', left: 'T-1', right: '1-2-3', octave: false },
  { note: 'A♭', left: 'T-1', right: '1-2', octave: false },
  { note: 'A', left: 'T-1', right: '1', octave: false },
  { note: 'B♭', left: 'T', right: '1-2-3', octave: false },
  { note: 'B', left: 'T', right: '1-2', octave: false },
  { note: 'C (middle)', left: 'T', right: '1', octave: false },
  { note: 'C♯', left: 'T', right: '', octave: false },
  { note: 'D', left: '', right: '', octave: false },
  { note: 'D (high)', left: 'T', right: '', octave: true },
  { note: 'E', left: 'T', right: '1-2-3', octave: true },
  { note: 'F', left: 'T', right: '1-2', octave: true },
  { note: 'F♯', left: 'T', right: '1', octave: true },
  { note: 'G', left: 'T', right: '', octave: true },
]

export default async function FingeringChartPage({ params }: PageProps) {
  const { lang } = await params
  const isZh = lang === 'zh'

  return (
    <Container size="page" className="py-16">
      <p className="label-md text-primary mb-3">
        {isZh ? '指法参考' : 'Reference'}
      </p>
      <h1 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-4">
        {isZh ? '萨克斯指法表' : 'Saxophone Fingering Chart'}
      </h1>
      <p className="text-lg text-text-secondary mb-12 max-w-2xl">
        {isZh
          ? '中音萨克斯（Alto Saxophone）常用指法。T=八度键拇指，1-2-3=食指中指无名指。'
          : 'Alto saxophone standard fingerings. T = octave thumb key, 1-2-3 = index-middle-ring fingers.'}
      </p>

      <div className="bg-surface-white border border-surface-container overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="text-left px-4 py-3 font-label text-xs uppercase tracking-wider text-text-secondary">
                {isZh ? '音' : 'Note'}
              </th>
              <th className="text-left px-4 py-3 font-label text-xs uppercase tracking-wider text-text-secondary">
                {isZh ? '左手' : 'Left Hand'}
              </th>
              <th className="text-left px-4 py-3 font-label text-xs uppercase tracking-wider text-text-secondary">
                {isZh ? '右手' : 'Right Hand'}
              </th>
              <th className="text-left px-4 py-3 font-label text-xs uppercase tracking-wider text-text-secondary">
                {isZh ? '八度键' : 'Octave'}
              </th>
            </tr>
          </thead>
          <tbody>
            {FINGERINGS.map((f, i) => (
              <tr key={i} className="border-t border-surface-container hover:bg-surface-container-low/50 transition-colors">
                <td className="px-4 py-3 font-semibold text-text-primary">{f.note}</td>
                <td className="px-4 py-3 font-mono text-sm text-text-secondary">{f.left || '—'}</td>
                <td className="px-4 py-3 font-mono text-sm text-text-secondary">{f.right || '—'}</td>
                <td className="px-4 py-3 text-primary">{f.octave ? '✓' : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 p-6 bg-surface-container-low border-l-4 border-primary">
        <h3 className="font-semibold mb-2">{isZh ? '读法说明' : 'How to Read'}</h3>
        <ul className="text-sm text-text-secondary space-y-1">
          <li><strong>T</strong> = {isZh ? '八度键（左手拇指）' : 'Octave key (left thumb)'}</li>
          <li><strong>1, 2, 3</strong> = {isZh ? '食指、中指、无名指' : 'Index, middle, ring finger'}</li>
          <li><strong>Bis</strong> = {isZh ? 'Bis按键（左手食指侧键）' : 'Bis key (left index side key)'}</li>
          <li>{isZh ? '全家族萨克斯指法完全相同' : 'Fingering is identical across all saxophone types'}</li>
        </ul>
      </div>
    </Container>
  )
}
