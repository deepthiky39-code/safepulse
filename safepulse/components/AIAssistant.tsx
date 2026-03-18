'use client';
import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Heart, Thermometer, Wind, MapPin, AlertTriangle } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { workers, alerts } from '@/lib/mockData';
import StatusBadge from './StatusBadge';
import type { Worker } from '@/lib/mockData';

// ─── Types ───────────────────────────────────────────────────────────────────
interface TextMessage  { kind: 'text';   role: 'user' | 'ai'; text: string; }
interface CardMessage  { kind: 'card';   role: 'ai';          worker: Worker; }
interface ListMessage  { kind: 'list';   role: 'ai';          workers: Worker[]; title: string; }
type Message = TextMessage | CardMessage | ListMessage;

// ─── Worker card bubble ───────────────────────────────────────────────────────
function WorkerBubble({ worker }: { worker: Worker }) {
  const statusColor = worker.status === 'critical' ? '#ff375f' : worker.status === 'warning' ? '#ffd60a' : '#30d158';
  const workerAlerts = alerts.filter((a) => a.workerId === worker.id && !a.resolved);

  return (
    <div style={{
      background: 'rgba(255,255,255,0.06)',
      border: `1px solid ${statusColor}25`,
      borderRadius: 18,
      padding: '14px',
      maxWidth: '88%',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12,
            background: `${statusColor}18`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, color: statusColor,
          }}>
            {worker.avatar}
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.015em' }}>{worker.name}</p>
            <p style={{ fontSize: 11, color: '#48484a', marginTop: 1 }}>{worker.role}</p>
          </div>
        </div>
        <StatusBadge status={worker.status} size="sm" />
      </div>

      {/* Vitals */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 10 }}>
        {[
          { icon: Heart,       value: `${worker.vitals.heartRate}`,    unit: 'bpm', color: '#ff375f' },
          { icon: Thermometer, value: `${worker.vitals.temperature}`,  unit: '°C',  color: '#ff9f0a' },
          { icon: Wind,        value: `${worker.vitals.gasLevel}`,     unit: 'ppm', color: '#00f5ff' },
        ].map(({ icon: Icon, value, unit, color }) => (
          <div key={unit} style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 10, padding: '8px 6px', textAlign: 'center',
          }}>
            <Icon size={11} style={{ color }} strokeWidth={2.2} />
            <p style={{ fontSize: 14, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.02em', marginTop: 3 }}>{value}</p>
            <p style={{ fontSize: 9, color: '#48484a', fontWeight: 600 }}>{unit}</p>
          </div>
        ))}
      </div>

      {/* Zone */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: workerAlerts.length > 0 ? 8 : 0 }}>
        <MapPin size={11} style={{ color: '#48484a' }} />
        <span style={{ fontSize: 12, color: '#86868b' }}>{worker.zone}</span>
      </div>

      {/* Active alerts */}
      {workerAlerts.length > 0 && (
        <div style={{
          background: 'rgba(255,55,95,0.08)',
          border: '1px solid rgba(255,55,95,0.2)',
          borderRadius: 10, padding: '8px 10px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <AlertTriangle size={11} style={{ color: '#ff375f' }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: '#ff375f', letterSpacing: '0.02em' }}>
              {workerAlerts.length} Active Alert{workerAlerts.length > 1 ? 's' : ''}
            </span>
          </div>
          {workerAlerts.slice(0, 2).map((a) => (
            <p key={a.id} style={{ fontSize: 11, color: '#86868b', lineHeight: 1.4 }}>• {a.message}</p>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Worker list bubble ───────────────────────────────────────────────────────
function WorkerListBubble({ workerList, title }: { workerList: Worker[]; title: string }) {
  return (
    <div style={{ maxWidth: '92%' }}>
      <p style={{ fontSize: 12, color: '#86868b', marginBottom: 8, fontWeight: 500 }}>{title}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {workerList.map((w) => {
          const sc = w.status === 'critical' ? '#ff375f' : w.status === 'warning' ? '#ffd60a' : '#30d158';
          return (
            <div key={w.id} style={{
              background: 'rgba(255,255,255,0.05)',
              border: `1px solid ${sc}20`,
              borderRadius: 12, padding: '10px 12px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 9,
                  background: `${sc}15`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, color: sc,
                }}>
                  {w.avatar}
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.01em' }}>{w.name}</p>
                  <p style={{ fontSize: 10, color: '#48484a' }}>{w.zone}</p>
                </div>
              </div>
              <StatusBadge status={w.status} size="sm" showLabel={false} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── AI Engine ────────────────────────────────────────────────────────────────
function getAIResponse(input: string, role: string): Message {
  const lower = input.toLowerCase();

  // ── Supervisor: worker lookup by name ──
  if (role === 'supervisor') {
    // Check if asking about a specific worker
    const matched = workers.find((w) =>
      lower.includes(w.name.toLowerCase()) ||
      lower.includes(w.name.split(' ')[0].toLowerCase()) ||
      lower.includes(w.name.split(' ')[1].toLowerCase())
    );

    if (matched) {
      return { kind: 'card', role: 'ai', worker: matched };
    }

    // List queries
    if (lower.includes('critical') || lower.includes('danger') || lower.includes('emergency')) {
      const list = workers.filter((w) => w.status === 'critical');
      if (list.length === 0) return { kind: 'text', role: 'ai', text: 'No workers are in critical status right now. All clear!' };
      return { kind: 'list', role: 'ai', workers: list, title: `${list.length} worker(s) in critical status:` };
    }

    if (lower.includes('warning') || lower.includes('elevated')) {
      const list = workers.filter((w) => w.status === 'warning');
      if (list.length === 0) return { kind: 'text', role: 'ai', text: 'No workers are in warning status right now.' };
      return { kind: 'list', role: 'ai', workers: list, title: `${list.length} worker(s) in warning status:` };
    }

    if (lower.includes('all workers') || lower.includes('everyone') || lower.includes('list') || lower.includes('show all') || lower.includes('team')) {
      return { kind: 'list', role: 'ai', workers, title: `All ${workers.length} workers on shift:` };
    }

    if (lower.includes('safe') && (lower.includes('who') || lower.includes('which') || lower.includes('workers'))) {
      const list = workers.filter((w) => w.status === 'safe');
      return { kind: 'list', role: 'ai', workers: list, title: `${list.length} worker(s) with safe status:` };
    }

    if (lower.includes('alert') || lower.includes('alerts')) {
      const activeAlerts = alerts.filter((a) => !a.resolved);
      const critCount = activeAlerts.filter((a) => a.severity === 'critical').length;
      return {
        kind: 'text', role: 'ai',
        text: `There are ${activeAlerts.length} active alerts — ${critCount} critical. The most urgent involves ${activeAlerts[0]?.workerName ?? 'unknown'}: "${activeAlerts[0]?.message ?? ''}"`,
      };
    }

    if (lower.includes('gas') || lower.includes('ppm')) {
      const highest = [...workers].sort((a, b) => b.vitals.gasLevel - a.vitals.gasLevel)[0];
      return {
        kind: 'text', role: 'ai',
        text: `Highest gas level is ${highest.vitals.gasLevel} ppm — ${highest.name} in ${highest.zone}. ${highest.vitals.gasLevel >= 50 ? '⚠️ This is critical! Evacuate immediately.' : highest.vitals.gasLevel >= 25 ? 'This is elevated — monitor closely.' : 'This is within safe range.'}`,
      };
    }

    if (lower.includes('heart') || lower.includes('bpm') || lower.includes('pulse')) {
      const highest = [...workers].sort((a, b) => b.vitals.heartRate - a.vitals.heartRate)[0];
      return {
        kind: 'text', role: 'ai',
        text: `Highest heart rate is ${highest.vitals.heartRate} BPM — ${highest.name} in ${highest.zone}. ${highest.vitals.heartRate >= 120 ? '⚠️ Critical — immediate attention needed.' : highest.vitals.heartRate >= 100 ? 'Elevated — keep monitoring.' : 'Within normal range.'}`,
      };
    }

    if (lower.includes('temperature') || lower.includes('temp') || lower.includes('fever')) {
      const highest = [...workers].sort((a, b) => b.vitals.temperature - a.vitals.temperature)[0];
      return {
        kind: 'text', role: 'ai',
        text: `Highest body temperature is ${highest.vitals.temperature}°C — ${highest.name} in ${highest.zone}. ${highest.vitals.temperature >= 38.5 ? '⚠️ Critical fever — immediate action required.' : highest.vitals.temperature >= 37.5 ? 'Slightly elevated — monitor for heat stress.' : 'Normal range.'}`,
      };
    }

    if (lower.includes('zone') || lower.includes('location') || lower.includes('where')) {
      const zoneMap = workers.reduce<Record<string, string[]>>((acc, w) => {
        const z = w.zone.split(' - ')[0];
        if (!acc[z]) acc[z] = [];
        acc[z].push(w.name);
        return acc;
      }, {});
      const summary = Object.entries(zoneMap).map(([z, names]) => `${z}: ${names.join(', ')}`).join('\n');
      return { kind: 'text', role: 'ai', text: `Worker locations:\n${summary}` };
    }

    // Default supervisor help
    return {
      kind: 'text', role: 'ai',
      text: `I can help you with:\n• Worker details — just say a name (e.g. "Show David Kim")\n• "List all workers"\n• "Who is critical?"\n• "Any warnings?"\n• "Check gas levels"\n• "Highest heart rate"\n• "Active alerts"`,
    };
  }

  // ── Worker safety FAQs ──
  const faqs: { q: string[]; a: string }[] = [
    { q: ['gas', 'ppm', 'toxic'],       a: 'Gas above 25 ppm is a warning. Above 50 ppm is critical — evacuate immediately and alert your supervisor.' },
    { q: ['heart rate', 'bpm', 'pulse'], a: 'Heart rate above 100 BPM is elevated. Above 120 BPM is critical. If you feel chest pain or dizziness, press SOS immediately.' },
    { q: ['temperature', 'temp', 'fever', 'hot'], a: 'Body temp above 37.5°C is a warning. Above 38.5°C is critical. Move to a cool area and notify your supervisor.' },
    { q: ['sos', 'emergency', 'help'],   a: 'Press the red SOS button to instantly alert your supervisor and emergency team with your GPS location.' },
    { q: ['safe', 'status', 'ok'],       a: 'Green = Safe. Yellow = Warning (one or more readings elevated). Red = Critical (immediate action required).' },
    { q: ['zone', 'location', 'map'],    a: 'Your GPS location is tracked in real-time and visible to your supervisor on the live map.' },
    { q: ['heat', 'exhaustion', 'dehydration'], a: 'Signs of heat exhaustion: dizziness, heavy sweating, rapid heartbeat. Drink water, rest in shade, and inform your supervisor.' },
  ];

  for (const faq of faqs) {
    if (faq.q.some((kw) => lower.includes(kw))) {
      return { kind: 'text', role: 'ai', text: faq.a };
    }
  }

  return { kind: 'text', role: 'ai', text: "I'm here to help with safety questions. Ask about gas levels, heart rate, temperature, or what to do in an emergency." };
}

// ─── Suggestions ──────────────────────────────────────────────────────────────
const workerSuggestions   = ['Gas level danger?', 'High heart rate?', 'When to use SOS?', 'Heat exhaustion signs?'];
const supervisorSuggestions = ['Show David Kim', 'Who is critical?', 'List all workers', 'Check gas levels'];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AIAssistant() {
  const role = useAppStore((s) => s.role);
  const [open,     setOpen]     = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      kind: 'text', role: 'ai',
      text: role === 'supervisor'
        ? "Hi! I'm your SafePulse AI. Ask me about any worker by name, check who's critical, or query live vitals across your team."
        : "Hi! I'm your SafePulse AI assistant. Ask me anything about your safety readings or what to do in an emergency.",
    },
  ]);
  const [input,  setInput]  = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { kind: 'text', role: 'user', text: text.trim() }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, getAIResponse(text, role)]);
    }, 700);
  };

  const suggestions = role === 'supervisor' ? supervisorSuggestions : workerSuggestions;

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(true)}
        aria-label="AI Assistant"
        style={{
          position: 'absolute', bottom: 108, left: 20, zIndex: 40,
          width: 52, height: 52, borderRadius: '50%',
          background: 'linear-gradient(135deg, #bf5af2, #9b59b6)',
          border: '1px solid rgba(191,90,242,0.4)',
          boxShadow: '0 0 0 6px rgba(191,90,242,0.1), 0 8px 24px rgba(191,90,242,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
          transition: 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <Sparkles size={20} color="white" />
      </button>

      {/* Chat panel */}
      {open && (
        <div
          className="animate-slide-up"
          style={{
            position: 'absolute', inset: 0, zIndex: 60,
            display: 'flex', flexDirection: 'column',
            background: '#000',
          }}
        >
          {/* Header */}
          <div style={{
            padding: '16px 20px',
            background: 'rgba(18,18,20,0.98)',
            backdropFilter: 'blur(30px)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: 'linear-gradient(135deg, rgba(191,90,242,0.3), rgba(191,90,242,0.1))',
                border: '1px solid rgba(191,90,242,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Bot size={18} style={{ color: '#bf5af2' }} />
              </div>
              <div>
                <p style={{ fontSize: 15, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.02em' }}>SafePulse AI</p>
                <p style={{ fontSize: 11, color: '#30d158', fontWeight: 600 }}>
                  ● {role === 'supervisor' ? 'Data-connected' : 'Online'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#86868b',
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 8px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className="animate-fade-up"
                  style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}
                >
                  {msg.role === 'ai' && (
                    <div style={{
                      width: 28, height: 28, borderRadius: 9, flexShrink: 0,
                      background: 'linear-gradient(135deg, #bf5af2, #9b59b6)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginRight: 8, marginTop: 2,
                    }}>
                      <Bot size={14} color="white" />
                    </div>
                  )}

                  {msg.kind === 'text' && (
                    <div style={{
                      maxWidth: '78%',
                      padding: '11px 14px',
                      borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                      background: msg.role === 'user' ? 'linear-gradient(135deg, #00f5ff, #00c8e8)' : 'rgba(255,255,255,0.07)',
                      border: msg.role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.08)',
                      fontSize: 14, color: msg.role === 'user' ? '#000' : '#e5e5ea',
                      lineHeight: 1.55, letterSpacing: '-0.01em',
                      whiteSpace: 'pre-line',
                    }}>
                      {msg.text}
                    </div>
                  )}

                  {msg.kind === 'card' && <WorkerBubble worker={msg.worker} />}
                  {msg.kind === 'list' && <WorkerListBubble workerList={msg.workers} title={msg.title} />}
                </div>
              ))}

              {typing && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 9,
                    background: 'linear-gradient(135deg, #bf5af2, #9b59b6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Bot size={14} color="white" />
                  </div>
                  <div style={{
                    padding: '12px 16px',
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '18px 18px 18px 4px',
                    display: 'flex', gap: 4, alignItems: 'center',
                  }}>
                    {[0, 1, 2].map((j) => (
                      <span key={j} style={{
                        width: 6, height: 6, borderRadius: '50%',
                        background: '#bf5af2',
                        animation: 'blink 1.2s ease-in-out infinite',
                        animationDelay: `${j * 0.2}s`,
                        display: 'inline-block',
                      }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div style={{ padding: '0 16px 10px' }}>
              <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 2 }}>
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    style={{
                      flexShrink: 0, padding: '8px 14px', borderRadius: 99,
                      background: 'rgba(191,90,242,0.1)',
                      border: '1px solid rgba(191,90,242,0.25)',
                      color: '#bf5af2', fontSize: 12, fontWeight: 600,
                      cursor: 'pointer', whiteSpace: 'nowrap', letterSpacing: '-0.01em',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div style={{
            padding: '12px 16px 16px',
            background: 'rgba(18,18,20,0.98)',
            backdropFilter: 'blur(30px)',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send(input)}
                placeholder={role === 'supervisor' ? 'Ask about a worker or team status...' : 'Ask about your safety readings...'}
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 14, padding: '12px 16px',
                  fontSize: 15, color: '#f5f5f7',
                  outline: 'none', letterSpacing: '-0.01em',
                }}
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim()}
                style={{
                  width: 44, height: 44, borderRadius: 14, flexShrink: 0,
                  background: input.trim() ? 'linear-gradient(135deg, #bf5af2, #9b59b6)' : 'rgba(255,255,255,0.06)',
                  border: 'none', cursor: input.trim() ? 'pointer' : 'not-allowed',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  boxShadow: input.trim() ? '0 4px 16px rgba(191,90,242,0.4)' : 'none',
                }}
              >
                <Send size={16} color={input.trim() ? 'white' : '#48484a'} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
