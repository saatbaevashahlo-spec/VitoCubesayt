'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import BottomNav from '../../components/BottomNav'

type Message = {
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

// Knowledge base for local AI responses (no fake API calls)
const KNOWLEDGE: Record<string, string> = {
  'aspirin': 'Aspirin (asetilsalitsil kislotasi) — og\'riq qoldiruvchi va yallig\'lanishga qarshi dori. Odatda ovqatdan keyin ichiladi. Oshqozonga ta\'sir qilishi mumkin, shuning uchun bo\'sh qoringa ichish tavsiya etilmaydi.',
  'paracetamol': 'Paracetamol — eng keng tarqalgan og\'riq qoldiruvchi va isitmani tushiruvchi dori. Kattalarga 500mg-1g gacha, kuniga 4 martagacha ichish mumkin. Jigarga zarar bermasligi uchun dozadan oshirmang.',
  'ibuprofen': 'Ibuprofen — yallig\'lanishga qarshi nosteroidal dori. Og\'riq, isitma va yallig\'lanishga qarshi ishlatiladi. Ovqatdan keyin ichish tavsiya etiladi.',
  'vitamin': 'Vitaminlarni muntazam ichish muhim. Vitamin D ni ertalab, Vitamin C ni istalgan vaqtda ichish mumkin. B guruh vitaminlarini ertalab ichish yaxshiroq, chunki energiya beradi.',
  'antibiotik': 'Antibiotiklar faqat shifokor buyurmasi bilan ishlatiladi. Kursni to\'liq tugatish juda muhim — o\'rtada to\'xtatish bakteriyalarning chidamliligini oshirishi mumkin.',
  'dozadan': 'Agar dozani o\'tkazib yuborsangiz, eslab qolganingizda iching. Lekin keyingi doza vaqti yaqin bo\'lsa, o\'tkazib yuborilgan dozani olmang. Hech qachon ikki dozani bir vaqtda ichmang.',
  'saqlash': 'Dorilarni salqin, quruq joyda, bolalardan uzoqda saqlang. Ba\'zi dorilar muzlatgichda saqlanishi kerak — yorliqni o\'qing. Muddati o\'tgan dorilarni ishlatmang.',
  'homilador': 'Homiladorlik davrida har qanday dorini ishlatishdan oldin shifokor bilan maslahatlashing. Ko\'p dorilar homiladorlik davrida xavfli bo\'lishi mumkin.',
  'ta\'sir': 'Nojo\'ya ta\'sirlarni sezsangiz (tosma, nafas qiynalishi, shish) darhol dori ichishni to\'xtating va shifokorga murojaat qiling.',
  'bolalar': 'Bolalar uchun dozaj kattalarnikidan farq qiladi. Bolaga dori berishdan oldin har doim pediatr bilan maslahatlashing va dozajni bolaning vazniga qarab hisoblang.',
}

function getAIResponse(question: string): string {
  const q = question.toLowerCase()

  for (const [key, answer] of Object.entries(KNOWLEDGE)) {
    if (q.includes(key)) return answer
  }

  if (q.includes('qachon') && q.includes('ichish')) {
    return 'Dorilarni ichish vaqti uning turiga bog\'liq. Ko\'p dorilar ovqatdan keyin ichiladi. Aniq ma\'lumot uchun shifokoringiz yoki farmatsevtingiz bilan maslahatlashing. VitoCube sizga belgilangan vaqtlarda eslatma beradi.'
  }

  if (q.includes('nechta') || q.includes('bir vaqtda')) {
    return 'Bir vaqtda bir nechta dori ichish mumkin, lekin ba\'zi dorilar bir-biri bilan o\'zaro ta\'sir qilishi mumkin. Bu haqida shifokoringizga ayting yoki farmatsevtdan so\'rang.'
  }

  if (q.includes('salom') || q.includes('hello') || q.includes('hi')) {
    return 'Salom! Men VitoCube AI yordamchisiman. Dorilar, ularning dozajlari, saqlash usullari va boshqa tibbiy maslahatlar haqida savollaringizga javob bera olaman. Qanday savol bor?'
  }

  if (q.includes('rahmat') || q.includes('raxmat')) {
    return 'Arzimaydi! Sog\'lig\'ingiz uchun g\'amxo\'rlik qilishda har doim yordam berishga tayyorman. Boshqa savol bo\'lsa, bemalol yozing.'
  }

  return `Savolingiz qabul qilindi. Men hozircha cheklangan ma'lumot bazasi bilan ishlayman. Dorilar nomi (masalan: Aspirin, Paracetamol), dozaj, saqlash, nojo'ya ta'sirlar haqida savollar berishingiz mumkin. Tibbiy maslahat uchun shifokoringizga murojaat qiling.`
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Salom! Men VitoCube AI yordamchisiman. Dorilar haqida savollaringizga javob beraman — dozaj, nojo\'ya ta\'sirlar, saqlash usullari va boshqalar. Qanday yordam bera olaman?',
      timestamp: new Date().toISOString()
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const chatRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [messages, loading])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMsg: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString()
    }
    setMessages(prev => [...prev, userMsg])
    const question = input.trim()
    setInput('')
    setLoading(true)

    // Simulate thinking delay (400-900ms)
    await new Promise(r => setTimeout(r, 400 + Math.random() * 500))

    const response = getAIResponse(question)
    const aiMsg: Message = {
      role: 'assistant',
      content: response,
      timestamp: new Date().toISOString()
    }
    setMessages(prev => [...prev, aiMsg])
    setLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const quickQuestions = [
    'Aspirinni qachon ichish kerak?',
    'Dorilarni qanday saqlash kerak?',
    'Dozani o\'tkazib yuborsam nima qilaman?',
    'Antibiotik haqida ma\'lumot bering',
  ]

  return (
    <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/dashboard" style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            color: 'var(--text-secondary)', textDecoration: 'none',
            fontSize: '0.9rem', fontWeight: 500
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Orqaga
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '10px',
              background: 'var(--gradient-success)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>AI Yordamchi</span>
          </div>
        </div>
      </nav>

      <div className="page-container" style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        paddingTop: '24px',
        paddingBottom: '100px',
        maxWidth: '800px'
      }}>
        {/* Chat Area */}
        <div
          ref={chatRef}
          className="glass-card-static animate-fade-in"
          style={{
            flex: 1,
            padding: '24px',
            overflowY: 'auto',
            marginBottom: '16px',
            minHeight: '400px',
            maxHeight: 'calc(100vh - 320px)'
          }}
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                marginBottom: '16px'
              }}
            >
              {msg.role === 'assistant' && (
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '10px',
                  background: 'var(--gradient-success)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginRight: '10px',
                  marginTop: '2px'
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                </div>
              )}
              <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ display: 'flex', marginBottom: '16px' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '10px',
                background: 'var(--gradient-success)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, marginRight: '10px'
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </div>
              <div className="chat-bubble-ai">
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Questions */}
        <div style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '12px'
        }}>
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => setInput(q)}
              style={{
                padding: '8px 14px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-secondary)',
                fontSize: '0.8rem',
                cursor: 'pointer',
                fontFamily: "'Inter', sans-serif",
                transition: 'all 0.2s',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={e => {
                (e.target as HTMLButtonElement).style.background = 'rgba(6, 182, 212, 0.1)'
                ;(e.target as HTMLButtonElement).style.borderColor = 'rgba(6, 182, 212, 0.3)'
                ;(e.target as HTMLButtonElement).style.color = 'var(--accent-cyan)'
              }}
              onMouseLeave={e => {
                (e.target as HTMLButtonElement).style.background = 'rgba(255, 255, 255, 0.04)'
                ;(e.target as HTMLButtonElement).style.borderColor = 'var(--border-glass)'
                ;(e.target as HTMLButtonElement).style.color = 'var(--text-secondary)'
              }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Savolingizni yozing..."
            className="input-field"
            style={{ flex: 1 }}
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="btn-primary"
            style={{
              padding: '14px 20px',
              opacity: (loading || !input.trim()) ? 0.5 : 1,
              cursor: (loading || !input.trim()) ? 'not-allowed' : 'pointer'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
