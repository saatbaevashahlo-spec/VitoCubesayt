'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import BottomNav from '../../components/BottomNav'

type Medication = {
  id: string
  name: string
  dosage: string
  times: string[]
  active: boolean
}

type MedicationLog = {
  id: string
  medicationId: string
  time: string
  date: string
  status: 'pending' | 'taken' | 'missed'
  takenAt?: string
}

type ScheduleEntry = {
  time: string
  medName: string
  dosage: string
  status: 'completed' | 'upcoming' | 'missed'
  logId?: string
}

const STORAGE_KEY = 'vtocube_medications'
const LOG_KEY = 'vtocube_logs'

export default function Schedule() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [schedule, setSchedule] = useState<ScheduleEntry[]>([])
  const [medications, setMedications] = useState<Medication[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    try {
      const savedMeds = localStorage.getItem(STORAGE_KEY)
      const savedLogs = localStorage.getItem(LOG_KEY)
      const meds: Medication[] = savedMeds ? JSON.parse(savedMeds) : []
      const logs: MedicationLog[] = savedLogs ? JSON.parse(savedLogs) : []

      setMedications(meds)

      const now = new Date()
      const currentTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      const isToday = selectedDate === now.toISOString().split('T')[0]

      const entries: ScheduleEntry[] = []

      meds.filter(m => m.active).forEach(med => {
        med.times.forEach(time => {
          const log = logs.find(
            l => l.medicationId === med.id && l.time === time && l.date === selectedDate
          )

          let status: 'completed' | 'upcoming' | 'missed' = 'upcoming'
          if (log) {
            if (log.status === 'taken') status = 'completed'
            else if (log.status === 'missed') status = 'missed'
            else if (isToday && time < currentTimeStr) status = 'missed'
            else status = 'upcoming'
          } else if (isToday && time < currentTimeStr) {
            status = 'missed'
          } else if (!isToday && selectedDate < now.toISOString().split('T')[0]) {
            status = 'missed'
          }

          entries.push({
            time,
            medName: med.name,
            dosage: med.dosage,
            status,
            logId: log?.id
          })
        })
      })

      entries.sort((a, b) => a.time.localeCompare(b.time))
      setSchedule(entries)
    } catch {}
  }, [mounted, selectedDate])

  if (!mounted) return null

  const completedCount = schedule.filter(s => s.status === 'completed').length
  const upcomingCount = schedule.filter(s => s.status === 'upcoming').length
  const missedCount = schedule.filter(s => s.status === 'missed').length
  const successRate = schedule.length > 0
    ? Math.round((completedCount / schedule.length) * 100)
    : 0

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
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
          <Link href="/" className="logo">
            <div className="logo-icon" style={{ width: '36px', height: '36px', borderRadius: '10px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-6 18h9" />
              </svg>
            </div>
            <span className="logo-text" style={{ fontSize: '1.2rem' }}>VitoCube</span>
          </Link>
        </div>
      </nav>

      <div className="page-container" style={{ paddingTop: '48px', paddingBottom: '100px', maxWidth: '800px' }}>
        {/* Header */}
        <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '72px', height: '72px',
            background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-cyan))',
            borderRadius: '20px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 8px 30px rgba(139, 92, 246, 0.3)'
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <h1 className="section-title">Kunlik Jadval</h1>
          <p className="section-subtitle">Dorilar ichish tartibi</p>
        </div>

        {/* Date Selector */}
        <div className="glass-card-static animate-fade-in-up stagger-1" style={{ padding: '20px 24px', marginBottom: '24px', opacity: 0 }}>
          <label className="form-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Sana tanlang
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="input-field"
          />
        </div>

        {/* Stats */}
        {schedule.length > 0 && (
          <div className="animate-fade-in-up stagger-2" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '12px',
            marginBottom: '32px',
            opacity: 0
          }}>
            <MiniStat label="Bajarildi" value={completedCount} color="var(--accent-emerald)" />
            <MiniStat label="Kutilmoqda" value={upcomingCount} color="var(--accent-cyan)" />
            <MiniStat label="O'tkazildi" value={missedCount} color="var(--accent-rose)" />
            <MiniStat label="Natija" value={`${successRate}%`} color="var(--accent-purple)" />
          </div>
        )}

        {/* Timeline */}
        {schedule.length > 0 ? (
          <div className="animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
            {schedule.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className={`timeline-dot ${item.status}`}>
                  {item.status === 'completed' && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  )}
                  {item.status === 'upcoming' && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><circle cx="12" cy="12" r="4"/></svg>
                  )}
                  {item.status === 'missed' && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  )}
                </div>

                <div className="glass-card-static" style={{
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  borderLeft: `3px solid ${
                    item.status === 'completed' ? 'var(--accent-emerald)' :
                    item.status === 'upcoming' ? 'var(--accent-cyan)' : 'var(--accent-rose)'
                  }`
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                      fontFamily: "'Inter', monospace",
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      color: item.status === 'completed' ? 'var(--accent-emerald)' :
                             item.status === 'upcoming' ? 'var(--accent-cyan)' : 'var(--accent-rose)',
                      minWidth: '52px'
                    }}>
                      {item.time}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)' }}>
                        {item.medName}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {item.dosage}
                      </div>
                    </div>
                  </div>

                  <div className={`status-badge ${item.status === 'completed' ? 'taken' : item.status === 'missed' ? 'missed' : 'pending'}`}>
                    {item.status === 'completed' && '✓ Bajarildi'}
                    {item.status === 'upcoming' && '◷ Kelayotgan'}
                    {item.status === 'missed' && '✕ O\'tkazildi'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card-static animate-fade-in-up">
            <div className="empty-state">
              <div className="empty-state-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="1.5">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <div className="empty-state-title">
                {medications.length === 0
                  ? 'Hali dori qo\'shilmagan'
                  : 'Bu sana uchun jadval yo\'q'
                }
              </div>
              <p className="empty-state-text">
                {medications.length === 0
                  ? 'Avval dorilaringizni qo\'shing, keyin jadval avtomatik yaratiladi.'
                  : 'Tanlangan sanada hech qanday dori jadvali mavjud emas.'
                }
              </p>
              {medications.length === 0 && (
                <Link href="/dashboard/add" className="btn-primary" style={{ marginTop: '24px', display: 'inline-flex' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  Dori Qo'shish
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  )
}

function MiniStat({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <div className="glass-card-static" style={{ padding: '16px 20px', textAlign: 'center' }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 800, color, marginBottom: '4px' }}>{value}</div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{label}</div>
    </div>
  )
}
