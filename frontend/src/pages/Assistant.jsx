import { useState } from 'react'
import PageHeader from '../components/PageHeader'

const suggestions = ['Which items are low in stock?', 'How were sales this week?', 'What should I reorder?']

export default function Assistant() {
  const [text, setText] = useState('')
  const [messages, setMessages] = useState([])
  const send = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setMessages([...messages, `You: ${text}`, 'Assistant (demo): AI replies are not connected yet.'])
    setText('')
  }
  return (
    <>
      <PageHeader title="AI Assistant" text="Gemini integration is planned." demo />
      <div className="box min-h-48 space-y-2 break-words">{messages.map((m, i) => <p key={i}>{m}</p>)}</div>
      <div className="my-3 flex flex-wrap gap-2">{suggestions.map((s) => <button key={s} className="box text-sm" onClick={() => setText(s)}>{s}</button>)}</div>
      <form onSubmit={send} className="flex gap-2">
        <input className="field mt-0 min-w-0" aria-label="Message" placeholder="Type a question" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn">Send</button>
      </form>
    </>
  )
}
