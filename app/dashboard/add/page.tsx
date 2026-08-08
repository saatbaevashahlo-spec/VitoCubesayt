'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import BottomNav from '../../components/BottomNav'

const STORAGE_KEY = 'vtocube_medications'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export default function AddMedication() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    frequency: 'daily',
    times: ['08:00'],
    startDate: new Date().toISOString().split('T')[0],
    notes: ''
  })

  const addTime = () => {
    setFormData({ ...formData, times: [...formData.times, '12:00'] })
  }

  const removeTime = (index: number) => {
    if (formData.times.length <= 1) return
    setFormData({
      ...formData,
      times: formData.times.filter((_, i) => i !== index)
    })
  }

  const updateTime = (index: number, value: string) => {
    const newTimes = [...formData.times]
    newTimes[index] = value
    setFormData({ ...formData, times: newTimes })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    const newMed = {
      id: generateId(),
      name: formData.name.trim(),
      dosage: formData.dosage.trim(),
      frequency: formData.frequency,
      times: formData.times.sort(),
      startDate: formData.startDate,
      notes: formData.notes.trim(),
      active: true,
      createdAt: new Date().toISOString()
    }

    try {
      const existing = localStorage.getItem(STORAGE_KEY)
      const medications = existing ? JSON.parse(existing) : []
      medications.push(newMed)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(medications))
    } catch (err) {
      console.error('Saqlashda xatolik:', err)
    }

    // Small delay for visual feedback
    setTimeout(() => {
      router.push('/dashboard')
    }, 400)
  }

  const frequencyLabels: Record<string, string> = {
    daily: 'Har kuni',
    twice_daily: 'Kuniga 2 marta',
    three_times: 'Kuniga 3 marta',
    custom: 'Boshqa'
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
          <Link href="/dashboard" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--text-secondary)',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontWeight: 500,
            transition: 'color 0.2s'
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            Orqaga
          </Link>
          <Link href="/" className="logo">
            <div className="logo-icon" style={{ width: '36px', height: '36px', borderRadius: '10px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-6 18h9" />
              </svg>
            </div>
            <span className="logo-text" style={{ fontSize: '1.2rem' }}>VitoCube</span>
          </Link>
        </div>
      </nav>

      <div className="page-container" style={{ paddingTop: '48px', paddingBottom: '100px', maxWidth: '640px' }}>
        {/* Header */}
        <div className="animate-fade-in-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '72px',
            height: '72px',
            background: 'var(--gradient-primary)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 8px 30px rgba(6, 182, 212, 0.3)'
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </div>
          <h1 className="section-title">Yangi Dori Qo'shish</h1>
          <p className="section-subtitle">Dori ma'lumotlarini to'ldiring</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass-card-static animate-fade-in-up stagger-1" style={{ padding: '36px', opacity: 0 }}>
          {/* Name */}
          <div style={{ marginBottom: '24px' }}>
            <label className="form-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2">
                <path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-6 18h9" />
              </svg>
              Dori Nomi
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
              placeholder="Masalan: Paracetamol"
              autoFocus
            />
          </div>

          {/* Dosage */}
          <div style={{ marginBottom: '24px' }}>
            <label className="form-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Miqdor (Dozaj)
            </label>
            <input
              type="text"
              required
              value={formData.dosage}
              onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
              className="input-field"
              placeholder="Masalan: 500mg"
            />
          </div>

          {/* Frequency */}
          <div style={{ marginBottom: '24px' }}>
            <label className="form-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald)" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
              Tez-tezlik
            </label>
            <select
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
              className="input-field"
            >
              {Object.entries(frequencyLabels).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>

          {/* Times */}
          <div style={{ marginBottom: '24px' }}>
            <label className="form-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-amber)" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              Ichish Vaqtlari
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {formData.times.map((time, index) => (
                <div key={index} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => updateTime(index, e.target.value)}
                    className="input-field"
                    style={{ flex: 1 }}
                  />
                  {formData.times.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeTime(index)}
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: 'rgba(244, 63, 94, 0.1)',
                        border: '1px solid rgba(244, 63, 94, 0.2)',
                        color: 'var(--accent-rose)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s',
                        flexShrink: 0
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                      </svg>
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addTime}
                style={{
                  padding: '10px 18px',
                  borderRadius: '12px',
                  background: 'rgba(6, 182, 212, 0.08)',
                  border: '1px dashed rgba(6, 182, 212, 0.3)',
                  color: 'var(--accent-cyan)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'all 0.2s',
                  fontFamily: "'Inter', sans-serif"
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Vaqt Qo'shish
              </button>
            </div>
          </div>

          {/* Start Date */}
          <div style={{ marginBottom: '24px' }}>
            <label className="form-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Boshlanish Sanasi
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="input-field"
            />
          </div>

          {/* Notes */}
          <div style={{ marginBottom: '32px' }}>
            <label className="form-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
              Eslatmalar (ixtiyoriy)
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="input-field"
              rows={3}
              placeholder="Masalan: Ovqatdan keyin ichish kerak..."
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={saving || !formData.name.trim() || !formData.dosage.trim()}
            className="btn-primary"
            style={{
              width: '100%',
              justifyContent: 'center',
              padding: '16px',
              fontSize: '1.05rem',
              opacity: saving ? 0.7 : 1,
              cursor: saving ? 'wait' : 'pointer'
            }}
          >
            {saving ? (
              <>
                <div style={{
                  width: '18px',
                  height: '18px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 0.6s linear infinite'
                }}></div>
                Saqlanmoqda...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Saqlash
              </>
            )}
          </button>
        </form>
      </div>

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      <BottomNav />
    </div>
  )
}
