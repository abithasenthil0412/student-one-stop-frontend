import { Languages, Mic, Plus, Send, Square, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PageHeader } from '../../components/common/PageHeader'

type ChatMessage = { id: number; role: 'assistant' | 'user'; text: string }

const questions = [
  'Which career suits my science subjects?',
  'How should I compare colleges?',
  'What skills should I improve for technology careers?',
  'What should I prepare before applications?',
]

const responses = [
  'A good place to start is to match your favourite subjects with jobs that use those subjects. Review one or two career options, then compare the skills and course requirements.',
  'Compare colleges by course fit, location, fee range, eligibility and facilities. A demo comparison can help you prepare better questions for each college.',
  'For technology careers, build a strong base in problem-solving, basic programming, communication and teamwork. Start with one small project and practise consistently.',
  'Keep your marksheets, ID proof, course choices and application dates in a folder. Check eligibility and deadlines directly with each college before submitting.',
]

export default function AICounsellor() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: 'assistant', text: 'Hello! I can help you think about courses, careers and college choices. What would you like to discuss?' },
  ])
  const [input, setInput] = useState('')
  const [recording, setRecording] = useState(false)
  const [typing, setTyping] = useState(false)
  const [language, setLanguage] = useState('English')
  const [history] = useState(['Today: College planning', 'Yesterday: Course options'])
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  const sendMessage = (text: string) => {
    const clean = text.trim()
    if (!clean || typing) return
    setMessages((current) => [...current, { id: Date.now(), role: 'user', text: clean }])
    setInput('')
    setTyping(true)
    window.setTimeout(() => {
      const response = responses[Math.abs(clean.length) % responses.length]
      setMessages((current) => [...current, { id: Date.now() + 1, role: 'assistant', text: response }])
      setTyping(false)
    }, 900)
  }

  const newChat = () => {
    setMessages([{ id: Date.now(), role: 'assistant', text: 'New chat started. How can I help with your education plan?' }])
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Ask for Career Help"
        description="A demo counsellor for course, career and college questions."
        action={
          <button type="button" onClick={newChat} className="inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-4 py-2.5 text-sm font-semibold text-white">
            <Plus size={16} /> New chat
          </button>
        }
      />
      <div className="grid min-h-[620px] overflow-hidden rounded-lg border border-[var(--app-border)] bg-[var(--app-card)] lg:grid-cols-[220px_1fr]">
        <aside className="border-b border-[var(--app-border)] p-4 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Chat history</p>
            <button type="button" aria-label="Clear conversation" onClick={() => setMessages([])} className="rounded-lg p-2 text-[var(--app-muted)] hover:bg-[var(--app-hover)]"><Trash2 size={16} /></button>
          </div>
          <div className="mt-4 space-y-2">
            {history.map((item) => <button type="button" key={item} onClick={newChat} className="w-full rounded-lg border border-[var(--app-border)] px-3 py-2.5 text-left text-xs text-[var(--app-muted)] hover:text-[var(--app-text)]">{item}</button>)}
          </div>
        </aside>
        <div className="flex min-h-0 flex-col">
          <div className="flex items-center justify-between border-b border-[var(--app-border)] px-4 py-3">
            <p className="text-sm font-semibold">Career help</p>
            <label className="flex items-center gap-2 text-sm text-[var(--app-muted)]">
              <Languages size={16} />
              <select value={language} onChange={(event) => setLanguage(event.target.value)} className="rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-2.5 py-1.5 text-xs text-[var(--app-text)]">
                <option>English</option><option>Tamil</option>
              </select>
            </label>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-6">
            {messages.map((message) => (
              <div key={message.id} className={`message-enter max-w-[82%] rounded-lg px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'ml-auto bg-[#246B54] text-white' : 'bg-[#DCEAE2] text-[#25332D]'}`}>{message.text}</div>
            ))}
            {typing && <div className="flex w-fit items-center gap-1.5 rounded-xl bg-[var(--app-sidebar)] px-4 py-3"><span className="size-1.5 animate-pulse rounded-full bg-[var(--app-accent)]" /><span className="size-1.5 animate-pulse rounded-full bg-[var(--app-accent)] [animation-delay:150ms]" /><span className="size-1.5 animate-pulse rounded-full bg-[var(--app-accent)] [animation-delay:300ms]" /></div>}
            <div ref={endRef} />
          </div>
          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {questions.map((question) => <button type="button" key={question} onClick={() => sendMessage(question)} className="premium-button rounded-lg border border-[var(--app-border)] px-3 py-2 text-xs text-[var(--app-muted)] hover:border-[#397A60] hover:text-[#246B54]">{question}</button>)}
            </div>
          )}
          <div className="border-t border-[var(--app-border)] p-3 sm:p-4">
            {recording ? (
              <div className="flex items-center justify-between rounded-lg border border-[var(--app-accent)]/30 bg-[var(--app-sidebar)] px-4 py-3">
                <div className="flex items-center gap-3"><span className="size-2 rounded-full bg-rose-500" /><div className="flex h-5 items-end gap-1">{[8, 14, 10, 18, 12, 16, 7, 13].map((height, index) => <span key={index} className="recording-bar w-1 rounded-full bg-[var(--app-accent)]" style={{ height, animationDelay: `${index * 80}ms` }} />)}</div><span className="text-sm">Recording demo</span></div>
                <button type="button" onClick={() => setRecording(false)} className="premium-button inline-flex items-center gap-2 rounded-lg bg-[#246B54] px-3 py-2 text-sm text-white"><Square size={14} /> Stop</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button type="button" onClick={() => setRecording(true)} aria-label="Start voice demo" className="premium-button grid size-11 shrink-0 place-items-center rounded-lg border border-[var(--app-border)] text-[var(--app-muted)] hover:border-[#397A60] hover:text-[#246B54]"><Mic size={18} /></button>
                <input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') sendMessage(input) }} placeholder={language === 'English' ? 'Type your question...' : 'தங்களின் கேள்வியை எழுதுங்கள்...'} className="focus-green min-w-0 flex-1 rounded-lg border border-[var(--app-border)] bg-[var(--app-input)] px-3 text-sm outline-none focus:border-[#397A60]" />
                <button type="button" onClick={() => sendMessage(input)} disabled={!input.trim() || typing} aria-label="Send message" className="premium-button grid size-11 shrink-0 place-items-center rounded-lg bg-[#246B54] text-white disabled:opacity-40"><Send size={18} /></button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
