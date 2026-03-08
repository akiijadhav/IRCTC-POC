'use client'

export default function Home() {
  function openChat() {
    window.dispatchEvent(new CustomEvent('open-chat'))
  }

  return (
    <main className="min-h-screen" style={{ background: '#09090b', color: '#fafafa' }}>

      {/* Very subtle background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div style={{
          position: 'absolute', top: '-30%', left: '50%', transform: 'translateX(-50%)',
          width: '900px', height: '600px',
          background: 'radial-gradient(ellipse, rgba(245,158,11,0.07) 0%, transparent 65%)',
        }} />
      </div>

      {/* Nav */}
      <nav style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        className="relative z-10 flex items-center justify-between px-8 py-4 max-w-5xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-xl">🚆</span>
          <span className="font-semibold text-sm tracking-tight">IRCTC Assistant</span>
        </div>
        <div className="flex items-center gap-6">
          <span style={{ color: '#52525b', fontSize: 13 }}>Indian Railways · POC</span>
          <button
            onClick={openChat}
            style={{
              background: '#f59e0b', color: '#000', fontSize: 13, fontWeight: 600,
              padding: '6px 16px', borderRadius: 8, border: 'none', cursor: 'pointer',
            }}
          >
            Try demo
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-5xl mx-auto px-8 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Tag */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 14px', borderRadius: 100, marginBottom: 28,
            border: '1px solid rgba(245,158,11,0.3)',
            background: 'rgba(245,158,11,0.08)', color: '#f59e0b', fontSize: 12, fontWeight: 500,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />
            AI-powered train booking
          </div>

          <h1 style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 20 }}>
            Book train tickets<br />
            <span style={{ color: '#f59e0b' }}>in seconds.</span>
          </h1>

          <p style={{ color: '#71717a', fontSize: 17, lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
            Fill a simple form, let AI do the rest — validates your route, finds trains,
            collects passenger details, and confirms your booking in one conversation.
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={openChat}
              style={{
                background: '#f59e0b', color: '#000', fontWeight: 700, fontSize: 15,
                padding: '13px 28px', borderRadius: 10, border: 'none', cursor: 'pointer',
                transition: 'opacity 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Open booking assistant →
            </button>
            <span style={{ color: '#3f3f46', fontSize: 13 }}>No login · Free demo</span>
          </div>
        </div>

        {/* Mockups — 3 steps */}
        <div style={{
          marginTop: 64,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 20,
          alignItems: 'start',
        }}>
          {/* Step 1 — Search form in chat */}
          <div style={{
            background: '#111113', borderRadius: 16,
            border: '1px solid rgba(255,255,255,0.08)',
            overflow: 'hidden',
            boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
          }}>
            {/* Window chrome */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {['#ef4444','#f59e0b','#22c55e'].map(c => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.7 }} />
                ))}
              </div>
              <span style={{ fontSize: 12, color: '#52525b', marginLeft: 6 }}>🚆 IRCTC Assistant</span>
            </div>
            {/* Chat content */}
            <div style={{ padding: '16px 16px 20px' }}>
              {/* AI greeting */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(245,158,11,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
                }}>🤖</div>
                <div style={{
                  background: 'rgba(255,255,255,0.06)', borderRadius: '12px 12px 12px 3px',
                  padding: '9px 13px', fontSize: 12.5, color: '#d4d4d8', lineHeight: 1.5,
                }}>
                  Hi! I&apos;m IRCTC Assistant.<br />Where would you like to travel?
                </div>
              </div>

              {/* Search form card */}
              <div style={{
                background: '#fff', borderRadius: 10, padding: '14px 14px 10px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
              }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 10px' }}>
                  {[
                    { label: 'From', placeholder: 'Mumbai CST' },
                    { label: 'To', placeholder: 'New Delhi' },
                    { label: 'Date', placeholder: '14 Mar 2025' },
                    { label: 'Passengers', placeholder: '2' },
                  ].map(f => (
                    <div key={f.label}>
                      <div style={{ fontSize: 10, fontWeight: 600, color: '#71717a', marginBottom: 3 }}>{f.label}</div>
                      <div style={{
                        border: '1px solid #e4e4e7', borderRadius: 6,
                        padding: '5px 8px', fontSize: 11.5, color: '#3f3f46',
                        background: '#fafafa',
                      }}>{f.placeholder}</div>
                    </div>
                  ))}
                </div>
                <div style={{
                  marginTop: 10, background: '#18181b', color: '#fff',
                  borderRadius: 7, padding: '7px', textAlign: 'center',
                  fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>
                  Search Trains
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 — Train results + ticket */}
          <div style={{
            background: '#111113', borderRadius: 16,
            border: '1px solid rgba(255,255,255,0.08)',
            overflow: 'hidden',
            boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {['#ef4444','#f59e0b','#22c55e'].map(c => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.7 }} />
                ))}
              </div>
              <span style={{ fontSize: 12, color: '#52525b', marginLeft: 6 }}>🚆 IRCTC Assistant · Select a Train</span>
            </div>

            {/* Mini train card */}
            <div style={{ padding: 14 }}>
              <div style={{
                background: 'rgba(255,255,255,0.04)', borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden', marginBottom: 10,
              }}>
                {/* Train header */}
                <div style={{
                  padding: '10px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#f4f4f5' }}>Rajdhani Express</div>
                    <div style={{ fontSize: 10, color: '#52525b', marginTop: 2 }}>#12951 · Mon Wed Fri Sat</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5 }}>
                    <span style={{ color: '#d4d4d8' }}>16:55</span>
                    <span style={{ color: '#52525b' }}>─── 16h ───</span>
                    <span style={{ color: '#d4d4d8' }}>08:35</span>
                  </div>
                </div>
                {/* Classes */}
                {[
                  { cls: '3A', fare: '1,615', avail: 'AVAILABLE 42', color: '#16a34a' },
                  { cls: '2A', fare: '2,320', avail: 'AVAILABLE 18', color: '#16a34a' },
                  { cls: '1A', fare: '3,875', avail: 'RAC 4', color: '#ca8a04' },
                ].map(r => (
                  <div key={r.cls} style={{
                    display: 'flex', alignItems: 'center', padding: '7px 12px',
                    borderBottom: '1px solid rgba(255,255,255,0.04)', gap: 10,
                  }}>
                    <span style={{ fontSize: 11, color: '#a1a1aa', width: 24 }}>{r.cls}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#f4f4f5', flex: 1 }}>₹{r.fare}</span>
                    <span style={{ fontSize: 10, color: r.color }}>{r.avail}</span>
                    <div style={{
                      fontSize: 10, fontWeight: 600, padding: '3px 9px',
                      background: 'rgba(255,255,255,0.08)', borderRadius: 5, color: '#d4d4d8',
                    }}>Select</div>
                  </div>
                ))}
              </div>
              <div style={{ textAlign: 'center', fontSize: 11, color: '#3f3f46' }}>+ 3 more trains</div>
            </div>
          </div>

          {/* Step 3 — Booked ticket */}
          <div style={{
            background: '#111113', borderRadius: 16,
            border: '1px solid rgba(255,255,255,0.08)',
            overflow: 'hidden',
            boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
          }}>
            {/* Window chrome */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {['#ef4444','#f59e0b','#22c55e'].map(c => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.7 }} />
                ))}
              </div>
              <span style={{ fontSize: 12, color: '#52525b', marginLeft: 6 }}>🚆 IRCTC Assistant · Confirmed</span>
            </div>

            <div style={{ padding: '14px 14px 16px' }}>
              {/* AI confirmation message */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(34,197,94,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
                }}>🤖</div>
                <div style={{
                  background: 'rgba(34,197,94,0.1)', borderRadius: '12px 12px 12px 3px',
                  padding: '9px 13px', fontSize: 12, color: '#86efac', lineHeight: 1.5,
                  border: '1px solid rgba(34,197,94,0.2)',
                }}>
                  Booking confirmed! Here&apos;s your e-ticket. Have a great journey!
                </div>
              </div>

              {/* Ticket card */}
              <div style={{
                background: '#fff', borderRadius: 10, overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
                position: 'relative',
              }}>
                {/* MOCK watermark */}
                <div style={{
                  position: 'absolute', inset: 0, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  pointerEvents: 'none', zIndex: 0,
                }}>
                  <span style={{
                    color: 'rgba(0,0,0,0.04)', fontWeight: 900, fontSize: 36,
                    letterSpacing: '0.2em', transform: 'rotate(-35deg)',
                  }}>MOCK</span>
                </div>

                <div style={{ position: 'relative', zIndex: 1, padding: '12px 14px' }}>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 16 }}>🚂</span>
                      <div>
                        <div style={{ fontSize: 9, fontWeight: 700, color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Indian Railways</div>
                        <div style={{ fontSize: 10, color: '#16a34a', fontWeight: 600 }}>Booking Confirmed</div>
                      </div>
                    </div>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', border: '1.5px solid #e4e4e7', background: '#f9fafb' }} />
                  </div>

                  {/* Dashed divider */}
                  <div style={{ borderTop: '1.5px dashed #e4e4e7', margin: '8px -2px', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: -8, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, borderRadius: '50%', background: '#111113' }} />
                    <div style={{ position: 'absolute', right: -8, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, borderRadius: '50%', background: '#111113' }} />
                  </div>

                  {/* Route */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '10px 0 4px' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 13, fontWeight: 900, color: '#18181b', letterSpacing: '-0.02em' }}>CSMT</div>
                      <div style={{ fontSize: 10, color: '#a1a1aa' }}>16:55</div>
                    </div>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                      <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <div style={{ flex: 1, borderTop: '1px solid #d4d4d8' }} />
                        <span style={{ fontSize: 9, color: '#a1a1aa' }}>▶</span>
                      </div>
                      <div style={{ fontSize: 9, color: '#a1a1aa' }}>16h 40m</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 13, fontWeight: 900, color: '#18181b', letterSpacing: '-0.02em' }}>NDLS</div>
                      <div style={{ fontSize: 10, color: '#a1a1aa' }}>08:35</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center', fontSize: 10, color: '#a1a1aa', marginBottom: 8 }}>14 Mar 2025</div>

                  {/* Dashed divider */}
                  <div style={{ borderTop: '1.5px dashed #e4e4e7', margin: '0 -2px 8px', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: -8, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, borderRadius: '50%', background: '#111113' }} />
                    <div style={{ position: 'absolute', right: -8, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, borderRadius: '50%', background: '#111113' }} />
                  </div>

                  {/* Train · Class · PNR */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 8 }}>
                    {[
                      { label: 'Train', val: 'Rajdhani Exp', sub: '#12951' },
                      { label: 'Class', val: '3A', sub: 'AC 3 Tier' },
                      { label: 'PNR', val: '4821063957', sub: null, mono: true },
                    ].map(item => (
                      <div key={item.label}>
                        <div style={{ fontSize: 8, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>{item.label}</div>
                        <div style={{ fontSize: item.mono ? 10 : 11, fontWeight: item.mono ? 700 : 600, color: '#18181b', fontFamily: item.mono ? 'monospace' : 'inherit', letterSpacing: item.mono ? '0.05em' : undefined }}>{item.val}</div>
                        {item.sub && <div style={{ fontSize: 9, color: '#a1a1aa' }}>{item.sub}</div>}
                      </div>
                    ))}
                  </div>

                  {/* Dashed divider */}
                  <div style={{ borderTop: '1.5px dashed #e4e4e7', margin: '0 -2px 8px', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: -8, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, borderRadius: '50%', background: '#111113' }} />
                    <div style={{ position: 'absolute', right: -8, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, borderRadius: '50%', background: '#111113' }} />
                  </div>

                  {/* Passengers */}
                  <div style={{ marginBottom: 8 }}>
                    <div style={{ fontSize: 8, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Passengers</div>
                    {[
                      { name: 'RAHUL SHARMA', age: 28, gender: 'Male', coach: 'B2', seat: 34 },
                      { name: 'PRIYA SHARMA', age: 25, gender: 'Female', coach: 'B2', seat: 35 },
                    ].map((p, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                        <div>
                          <div style={{ fontSize: 10, fontWeight: 600, color: '#18181b', letterSpacing: '0.03em' }}>{p.name}</div>
                          <div style={{ fontSize: 9, color: '#a1a1aa' }}>Age {p.age} · {p.gender}</div>
                        </div>
                        <div style={{ textAlign: 'right', fontFamily: 'monospace', fontSize: 9, color: '#71717a' }}>
                          <div>Coach {p.coach}</div>
                          <div>Seat {p.seat}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dashed divider */}
                  <div style={{ borderTop: '1.5px dashed #e4e4e7', margin: '0 -2px 8px', position: 'relative' }}>
                    <div style={{ position: 'absolute', left: -8, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, borderRadius: '50%', background: '#111113' }} />
                    <div style={{ position: 'absolute', right: -8, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, borderRadius: '50%', background: '#111113' }} />
                  </div>

                  {/* Total */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: 9, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total Fare</div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: '#18181b' }}>₹3,230</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features */}
      <section style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        className="relative z-10 max-w-5xl mx-auto px-8 py-20">
        <div style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>
            Features
          </p>
          <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Built to get out of your way
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { icon: '📋', title: 'Guided search form', desc: 'Clean form for origin, destination, date, and passengers — no ambiguity, instant results.' },
            { icon: '🔍', title: 'AI route validation', desc: 'Claude verifies both stations are real Indian Railways stops before searching — no dead ends.' },
            { icon: '📅', title: 'Day-of-week awareness', desc: "Trains not running on your travel date are greyed out and blocked. No more invalid bookings." },
            { icon: '🚄', title: 'Live availability', desc: 'Color-coded AVAILABLE / RAC / WL status per class, so you can decide at a glance.' },
            { icon: '👥', title: 'Multi-passenger chat', desc: 'The assistant collects each traveller\'s name, age, and berth preference naturally.' },
            { icon: '🎟️', title: 'Instant e-ticket', desc: 'PNR and full ticket details appear right in the chat the moment booking is confirmed.' },
          ].map(f => (
            <div key={f.title} style={{
              padding: '22px 22px 20px',
              background: '#111113',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 14,
            }}>
              <div style={{ fontSize: 22, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 7, color: '#f4f4f5' }}>{f.title}</div>
              <div style={{ fontSize: 13, color: '#71717a', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        className="relative z-10 max-w-5xl mx-auto px-8 py-20">
        <div style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>
            How it works
          </p>
          <h2 style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Four steps to your ticket
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}>
          {[
            { n: 1, title: 'Fill the form', desc: 'Enter origin, destination, date, and number of passengers.' },
            { n: 2, title: 'Pick a train', desc: 'Browse trains and tap a class to select your preferred option.' },
            { n: 3, title: 'Add travellers', desc: 'The assistant guides you through each passenger\'s details.' },
            { n: 4, title: 'Get your PNR', desc: 'Booking confirmed — your ticket appears instantly in the chat.' },
          ].map((step, i) => (
            <div key={step.n} style={{
              padding: '0 24px 0 0',
              borderRight: i < 3 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              paddingLeft: i > 0 ? 24 : 0,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%', marginBottom: 16,
                background: 'rgba(245,158,11,0.12)',
                border: '1px solid rgba(245,158,11,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 700, color: '#f59e0b',
              }}>
                {step.n}
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: '#f4f4f5' }}>{step.title}</div>
              <div style={{ fontSize: 13, color: '#71717a', lineHeight: 1.6 }}>{step.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech */}
      <section style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        className="relative z-10 max-w-5xl mx-auto px-8 py-10">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span style={{ fontSize: 12, color: '#3f3f46', marginRight: 8 }}>Built with</span>
          {['Claude Sonnet 4.6', 'LangGraph', 'Next.js 15', 'Upstash Redis', 'Tailwind v4', 'shadcn/ui'].map(t => (
            <span key={t} style={{
              fontSize: 12, padding: '4px 12px', borderRadius: 100,
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#a1a1aa', background: 'rgba(255,255,255,0.03)',
            }}>{t}</span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        className="relative z-10 max-w-5xl mx-auto px-8 py-20 text-center">
        <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 14 }}>
          Ready to book?
        </h2>
        <p style={{ color: '#71717a', fontSize: 16, marginBottom: 32 }}>
          Open the assistant and start your journey.
        </p>
        <button
          onClick={openChat}
          style={{
            background: '#f59e0b', color: '#000', fontWeight: 700, fontSize: 15,
            padding: '14px 32px', borderRadius: 10, border: 'none', cursor: 'pointer',
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.88')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          🚆 Start booking
        </button>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.07)', textAlign: 'center', padding: '24px 32px' }}>
        <span style={{ fontSize: 12, color: '#3f3f46' }}>
          IRCTC Assistant POC · Demonstration only · Not affiliated with IRCTC
        </span>
      </footer>

    </main>
  )
}
