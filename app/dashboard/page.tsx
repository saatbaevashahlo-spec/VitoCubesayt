'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import BottomNav from '../components/BottomNav'

const UZ_MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr']
const UZ_DAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba']

function formatUzDate(d: Date) {
  return `${UZ_DAYS[d.getDay()]}, ${d.getDate()}-${UZ_MONTHS[d.getMonth()]} ${d.getFullYear()}-yil`
}

type Medication = {
  id: string
  name: string
  dosage: string
  frequency: string
  times: string[]
  startDate: string
  notes: string
  active: boolean
  createdAt: string
}

type MedicationLog = {
  id: string
  medicationId: string
  time: string
  date: string
  status: 'pending' | 'taken' | 'missed'
  takenAt?: string
}

const STORAGE_KEY = 'vtocube_medications'
const LOG_KEY = 'vtocube_logs'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

function getTodayStr() {
  return new Date().toISOString().split('T')[0]
}

export default function Dashboard() {
  const [medications, setMedications] = useState<Medication[]>([])
  const [logs, setLogs] = useState<MedicationLog[]>([])
  const [currentTime, setCurrentTime] = useState('')
  const [currentDate, setCurrentDate] = useState('')
  const [mounted, setMounted] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  // Load data from localStorage
  useEffect(() => {
    setMounted(true)
    try {
      const savedMeds = localStorage.getItem(STORAGE_KEY)
      if (savedMeds) setMedications(JSON.parse(savedMeds))
      const savedLogs = localStorage.getItem(LOG_KEY)
      if (savedLogs) setLogs(JSON.parse(savedLogs))
    } catch {}

    const updateClock = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))
      setCurrentDate(formatUzDate(now))
    }
    updateClock()
    const timer = setInterval(updateClock, 1000)
    return () => clearInterval(timer)
  }, [])

  // Generate today's logs for medications that don't have them yet
  useEffect(() => {
    if (!mounted || medications.length === 0) return
    const today = getTodayStr()
    let newLogs = [...logs]
    let changed = false

    medications.forEach(med => {
      if (!med.active) return
      med.times.forEach(time => {
        const exists = newLogs.some(
          l => l.medicationId === med.id && l.time === time && l.date === today
        )
        if (!exists) {
          newLogs.push({
            id: generateId(),
            medicationId: med.id,
            time,
            date: today,
            status: 'pending'
          })
          changed = true
        }
      })
    })

    if (changed) {
      setLogs(newLogs)
      localStorage.setItem(LOG_KEY, JSON.stringify(newLogs))
    }
  }, [mounted, medications])

  const markAsTaken = useCallback((logId: string) => {
    setLogs(prev => {
      const updated = prev.map(l =>
        l.id === logId
          ? { ...l, status: 'taken' as const, takenAt: new Date().toISOString() }
          : l
      )
      localStorage.setItem(LOG_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const deleteMedication = useCallback((medId: string) => {
    setMedications(prev => {
      const updated = prev.filter(m => m.id !== medId)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
    setLogs(prev => {
      const updated = prev.filter(l => l.medicationId !== medId)
      localStorage.setItem(LOG_KEY, JSON.stringify(updated))
      return updated
    })
    setDeleteConfirm(null)
  }, [])

  if (!mounted) return null

  const today = getTodayStr()
  const todayLogs = logs.filter(l => l.date === today)
  const totalToday = todayLogs.length
  const takenToday = todayLogs.filter(l => l.status === 'taken').length
  const pendingToday = todayLogs.filter(l => l.status === 'pending').length

  // Determine current status for each medication
  const getMedStatus = (med: Medication): 'taken' | 'pending' | 'missed' => {
    const medLogs = todayLogs.filter(l => l.medicationId === med.id)
    if (medLogs.length === 0) return 'pending'
    const allTaken = medLogs.every(l => l.status === 'taken')
    if (allTaken) return 'taken'
    const hasMissed = medLogs.some(l => l.status === 'missed')
    if (hasMissed) return 'missed'
    return 'pending'
  }

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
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
            <div className="glass-card-static" style={{ padding: '8px 18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-cyan)', boxShadow: '0 0 8px rgba(6,182,212,0.5)' }}></div>
              <span style={{ fontWeight: 700, fontSize: '0.95rem', fontFamily: "'Inter', monospace" }}>{currentTime}</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '100px' }}>
        {/* Header */}
        <div className="animate-fade-in-up" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '20px',
          marginBottom: '40px'
        }}>
          <div>
            <h1 className="section-title" style={{ fontSize: '2.2rem' }}>Mening Dorilarim</h1>
            <p className="section-subtitle">{currentDate}</p>
          </div>
          <Link href="/dashboard/add" className="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Yangi Dori
          </Link>
        </div>

        {/* Stats Cards */}
        {totalToday > 0 && (
          <div className="animate-fade-in-up stagger-1" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '16px',
            marginBottom: '40px'
          }}>
            <StatCard
              label="Bugungi jami"
              value={totalToday}
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
              color="cyan"
            />
            <StatCard
              label="Bajarildi"
              value={takenToday}
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald)" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>}
              color="emerald"
            />
            <StatCard
              label="Kutilmoqda"
              value={pendingToday}
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-amber)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
              color="amber"
            />
            <StatCard
              label="Faol dorilar"
              value={medications.filter(m => m.active).length}
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2"><path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-6 18h9"/></svg>}
              color="purple"
            />
          </div>
        )}

        {/* Medications Grid */}
        {medications.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '20px',
            marginBottom: '48px'
          }}>
            {medications.filter(m => m.active).map((med, idx) => {
              const status = getMedStatus(med)
              const medLogs = todayLogs.filter(l => l.medicationId === med.id)
              return (
                <div
                  key={med.id}
                  className={`med-card status-${status} animate-fade-in-up`}
                  style={{ animationDelay: `${idx * 0.1}s`, opacity: 0 }}
                >
                  {/* Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div className="icon-box purple">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-6 18h9" />
                        </svg>
                      </div>
                      <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{med.name}</h3>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{med.dosage}</span>
                      </div>
                    </div>
                    <div className={`status-badge ${status}`}>
                      {status === 'taken' && '✓ Ichildi'}
                      {status === 'pending' && '◷ Kutilmoqda'}
                      {status === 'missed' && '✕ O\'tkazildi'}
                    </div>
                  </div>

                  {/* Times with action */}
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>
                      Ichish Vaqtlari
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {medLogs.map(log => (
                        <div key={log.id} style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '10px 14px',
                          borderRadius: '12px',
                          background: log.status === 'taken' ? 'rgba(16,185,129,0.08)' : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${log.status === 'taken' ? 'rgba(16,185,129,0.2)' : 'var(--border-glass)'}`,
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={log.status === 'taken' ? 'var(--accent-emerald)' : 'var(--text-muted)'} strokeWidth="2">
                              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                            </svg>
                            <span style={{ fontWeight: 600, fontSize: '0.95rem', fontFamily: "'Inter', monospace" }}>{log.time}</span>
                          </div>
                          {log.status === 'pending' ? (
                            <button
                              onClick={() => markAsTaken(log.id)}
                              style={{
                                background: 'var(--gradient-success)',
                                color: 'white',
                                border: 'none',
                                padding: '6px 16px',
                                borderRadius: '8px',
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }}
                              onMouseEnter={e => { (e.target as HTMLButtonElement).style.transform = 'scale(1.05)' }}
                              onMouseLeave={e => { (e.target as HTMLButtonElement).style.transform = 'scale(1)' }}
                            >
                              ✓ Ichildi
                            </button>
                          ) : (
                            <span style={{ color: 'var(--accent-emerald)', fontSize: '0.8rem', fontWeight: 600 }}>
                              ✓ Bajarildi
                            </span>
                          )}
                        </div>
                      ))}
                      {medLogs.length === 0 && med.times.map((t, i) => (
                        <div key={i} style={{
                          padding: '10px 14px',
                          borderRadius: '12px',
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid var(--border-glass)',
                          display: 'flex', alignItems: 'center', gap: '10px'
                        }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                          </svg>
                          <span style={{ fontWeight: 600, fontSize: '0.95rem', fontFamily: "'Inter', monospace" }}>{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  {med.notes && (
                    <div style={{
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: 'rgba(139, 92, 246, 0.06)',
                      border: '1px solid rgba(139, 92, 246, 0.12)',
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '12px',
                      lineHeight: 1.5
                    }}>
                      {med.notes}
                    </div>
                  )}

                  {/* Delete */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    {deleteConfirm === med.id ? (
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--accent-rose)' }}>O'chirishni tasdiqlaysizmi?</span>
                        <button onClick={() => deleteMedication(med.id)} className="btn-danger" style={{ padding: '6px 14px', fontSize: '0.78rem' }}>Ha</button>
                        <button onClick={() => setDeleteConfirm(null)} style={{ background: 'none', border: '1px solid var(--border-glass)', color: 'var(--text-muted)', padding: '6px 14px', borderRadius: '10px', fontSize: '0.78rem', cursor: 'pointer' }}>Yo'q</button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirm(med.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-muted)',
                          cursor: 'pointer',
                          padding: '4px',
                          transition: 'color 0.2s',
                          fontSize: '0.8rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                        onMouseEnter={e => { (e.target as HTMLElement).style.color = 'var(--accent-rose)' }}
                        onMouseLeave={e => { (e.target as HTMLElement).style.color = 'var(--text-muted)' }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                        O'chirish
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="glass-card-static animate-fade-in-up" style={{ marginBottom: '48px' }}>
            <div className="empty-state">
              <div className="empty-state-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-6 18h9" />
                </svg>
              </div>
              <div className="empty-state-title">Hali dori qo'shilmagan</div>
              <p className="empty-state-text">
                Birinchi doringizni qo'shing va tizim sizga o'z vaqtida eslatib turadi.
              </p>
              <Link href="/dashboard/add" className="btn-primary" style={{ marginTop: '24px', display: 'inline-flex' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Dori Qo'shish
              </Link>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="animate-fade-in-up stagger-3" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '16px'
        }}>
          <QuickAction
            href="/dashboard/add"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>}
            title="Dori Qo'shish"
            desc="Yangi dori qo'shing"
            color="cyan"
          />
          <QuickAction
            href="/dashboard/schedule"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
            title="Jadval"
            desc="Kunlik rejangiz"
            color="purple"
          />
          <QuickAction
            href="/dashboard/ai"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald)" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>}
            title="AI Yordamchi"
            desc="Savol bering"
            color="emerald"
          />
        </div>
      </div>
      <BottomNav />
    </div>
  )
}

function StatCard({ label, value, icon, color }: { label: string; value: number; icon: React.ReactNode; color: string }) {
  return (
    <div className="glass-card-static" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div className={`icon-box ${color}`} style={{ width: '44px', height: '44px', borderRadius: '12px' }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{value}</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
      </div>
    </div>
  )
}

function QuickAction({ href, icon, title, desc, color }: { href: string; icon: React.ReactNode; title: string; desc: string; color: string }) {
  return (
    <Link href={href} className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none', color: 'inherit' }}>
      <div className={`icon-box ${color}`}>
        {icon}
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>{title}</div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{desc}</div>
      </div>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 'auto' }}>
        <polyline points="9 18 15 12 9 6"/>
      </svg>
    </Link>
  )
}
