'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const UZ_MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr']
const UZ_DAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba']

function formatUzDate(d: Date) {
  return `${UZ_DAYS[d.getDay()]}, ${d.getDate()}-${UZ_MONTHS[d.getMonth()]} ${d.getFullYear()}-yil`
}

export default function Home() {
  const [currentTime, setCurrentTime] = useState<string>('')
  const [currentDate, setCurrentDate] = useState<string>('')
  const [medCount, setMedCount] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const updateClock = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
      setCurrentDate(formatUzDate(now))
    }
    updateClock()
    const timer = setInterval(updateClock, 1000)

    // Load real medication count from localStorage
    try {
      const saved = localStorage.getItem('vtocube_medications')
      if (saved) {
        const meds = JSON.parse(saved)
        setMedCount(meds.length)
      }
    } catch {}

    return () => clearInterval(timer)
  }, [])

  if (!mounted) return null

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Background Orbs */}
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/" className="logo">
            <div className="logo-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-6 18h9" />
              </svg>
            </div>
            <span className="logo-text">VitoCube</span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Link href="/dashboard" className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
              Boshqaruv paneli
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="page-container" style={{ paddingTop: '80px', paddingBottom: '100px' }}>
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          {/* Badge */}
          <div className="animate-fade-in-up" style={{ marginBottom: '32px' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 20px',
              borderRadius: '100px',
              background: 'rgba(6, 182, 212, 0.1)',
              border: '1px solid rgba(6, 182, 212, 0.2)',
              color: 'var(--accent-cyan)',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.02em'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-cyan)', animation: 'pulse-glow 2s infinite' }}></span>
              Zamonaviy Dori Boshqaruv Tizimi
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="animate-fade-in-up stagger-1" style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
            marginBottom: '24px'
          }}>
            <span style={{ color: 'var(--text-primary)' }}>Sog'lig'ingizni </span>
            <br />
            <span style={{
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              nazorat qiling
            </span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up stagger-2" style={{
            fontSize: '1.15rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            maxWidth: '560px',
            margin: '0 auto 48px'
          }}>
            Dorilaringizni o'z vaqtida ichishni boshqaring. Eslatmalar, jadval va AI yordamchi — barchasi bir joyda.
          </p>

          {/* Clock Widget */}
          <div className="animate-fade-in-up stagger-3 glass-card-static animate-border-glow" style={{
            display: 'inline-block',
            padding: '32px 48px',
            marginBottom: '48px',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '8px'
            }}>
              Joriy vaqt
            </div>
            <div style={{
              fontSize: '3rem',
              fontWeight: 800,
              fontFamily: "'Inter', monospace",
              letterSpacing: '-0.02em',
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              lineHeight: 1.2
            }}>
              {currentTime}
            </div>
            <div style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              marginTop: '8px'
            }}>
              {currentDate}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up stagger-4" style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href="/dashboard" className="btn-primary" style={{ padding: '16px 36px', fontSize: '1.05rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1"/>
                <rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/>
                <rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
              Boshlash
            </Link>
            <Link href="/dashboard/ai" className="btn-ghost" style={{ padding: '16px 36px', fontSize: '1.05rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8V4H8"/><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M2 12h20"/>
                <path d="M12 2v20"/>
              </svg>
              AI Yordamchi
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          maxWidth: '1000px',
          margin: '100px auto 0'
        }}>
          <FeatureCard
            icon={
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
            }
            title="Aqlli Eslatmalar"
            description="Har bir doringiz uchun aniq vaqtda eslatmalar. Hech qachon dozangizni o'tkazib yubormang."
            color="cyan"
            delay="stagger-4"
          />
          <FeatureCard
            icon={
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            }
            title="Kunlik Jadval"
            description="Dorilaringizni kunlik jadval ko'rinishida ko'ring. Vaqt bo'yicha tartiblanadi."
            color="purple"
            delay="stagger-5"
          />
          <FeatureCard
            icon={
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            }
            title="AI Maslahat"
            description="Dorilar haqida savollaringiz bormi? AI yordamchi sizga tezkor javob beradi."
            color="emerald"
            delay="stagger-6"
          />
        </div>

        {/* Active Medications Info */}
        {medCount > 0 && (
          <div className="animate-fade-in-up" style={{
            maxWidth: '500px',
            margin: '60px auto 0',
            textAlign: 'center'
          }}>
            <div className="glass-card-static" style={{ padding: '24px 32px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px'
              }}>
                <div style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: 'var(--accent-emerald)',
                  boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)'
                }}></div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Sizda <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>{medCount}</span> ta faol dori mavjud
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
        padding: '32px 24px',
        borderTop: '1px solid var(--border-glass)',
        color: 'var(--text-muted)',
        fontSize: '0.85rem'
      }}>
        © {new Date().getFullYear()} VitoCube. Sog'lig'ingiz — bizning ustuvorligimiz.
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description, color, delay }: {
  icon: React.ReactNode
  title: string
  description: string
  color: string
  delay: string
}) {
  return (
    <div className={`glass-card animate-fade-in-up ${delay}`} style={{
      padding: '32px',
      cursor: 'default',
      opacity: 0
    }}>
      <div className={`icon-box ${color}`} style={{ marginBottom: '20px' }}>
        {icon}
      </div>
      <h3 style={{
        fontSize: '1.2rem',
        fontWeight: 700,
        color: 'var(--text-primary)',
        marginBottom: '10px'
      }}>
        {title}
      </h3>
      <p style={{
        color: 'var(--text-secondary)',
        lineHeight: 1.7,
        fontSize: '0.93rem'
      }}>
        {description}
      </p>
    </div>
  )
}
