// ══════════════════════════════════════
// Counter Demos — useState fundamentals
// ══════════════════════════════════════

import { useState } from 'react'
import DemoCard    from '../components/DemoCard'
import CodeBlock   from '../components/CodeBlock'

// ── DEMO 1: Basic Counter ─────────────
function BasicCounter() {
  const [count, setCount] = useState(0)

  return (
    <DemoCard
      title="Demo 1 — Basic Counter"
      note="The simplest possible useState. count starts at 0, setCount updates it, React re-renders."
    >
      <CodeBlock code={`const [count, setCount] = useState(0)

// Increment
setCount(count + 1)

// Decrement
setCount(count - 1)

// Reset
setCount(0)`} />

      <div style={styles.counterBox}>
        <button style={styles.btn} onClick={() => setCount(c => c - 1)}>−</button>
        <div style={styles.countDisplay}>
          <span style={{
            ...styles.countNum,
            color: count > 0 ? '#1D9E75' : count < 0 ? '#A32D2D' : '#0D0D0D'
          }}>{count}</span>
          <span style={styles.countLabel}>current count</span>
        </div>
        <button style={styles.btn} onClick={() => setCount(c => c + 1)}>+</button>
      </div>
      <div style={styles.btnRow}>
        <button style={styles.btnSm} onClick={() => setCount(0)}>Reset</button>
        <button style={styles.btnSm} onClick={() => setCount(10)}>Set to 10</button>
        <button style={styles.btnSm} onClick={() => setCount(c => c * 2)}>Double</button>
        <button style={{...styles.btnSm, background:'#A32D2D'}} onClick={() => setCount(c => c - 10)}>−10</button>
      </div>
    </DemoCard>
  )
}

// ── DEMO 2: Functional Updates ────────
function FunctionalUpdates() {
  const [count, setCount] = useState(0)
  const [log,   setLog  ] = useState([])

  function addEntry(action, value) {
    setLog(prev => [
      { action, value, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 4)
    ])
  }

  function wrongWay() {
    // ❌ WRONG — all 3 use same stale count value
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
    addEntry('❌ Wrong way (×3)', count + 1)
  }

  function rightWay() {
    // ✅ RIGHT — each uses latest prev value
    setCount(prev => prev + 1)
    setCount(prev => prev + 1)
    setCount(prev => prev + 1)
    addEntry('✅ Right way (×3)', '(prev => prev+1) ×3')
  }

  return (
    <DemoCard
      title="Demo 2 — Functional Updates (Important!)"
      note="When new state depends on old state, always use the functional form: setState(prev => prev + 1)"
    >
      <CodeBlock code={`// ❌ WRONG — stale closure, all use same count
setCount(count + 1)
setCount(count + 1)
setCount(count + 1)
// Only increments by 1, not 3!

// ✅ RIGHT — each gets latest prev value
setCount(prev => prev + 1)
setCount(prev => prev + 1)
setCount(prev => prev + 1)
// Correctly increments by 3`} />

      <div style={styles.counterBox}>
        <span style={styles.countNum}>{count}</span>
      </div>
      <div style={styles.btnRow}>
        <button style={{...styles.btnSm, background:'#A32D2D'}} onClick={wrongWay}>
          ❌ Wrong Way (+3)
        </button>
        <button style={styles.btnSm} onClick={rightWay}>
          ✅ Right Way (+3)
        </button>
        <button style={{...styles.btnSm, background:'#6B7280'}} onClick={() => { setCount(0); setLog([]) }}>
          Reset
        </button>
      </div>
      {log.length > 0 && (
        <div style={styles.logBox}>
          {log.map((entry, i) => (
            <div key={i} style={styles.logEntry}>
              <span>{entry.action}</span>
              <span style={styles.logTime}>{entry.time}</span>
            </div>
          ))}
        </div>
      )}
    </DemoCard>
  )
}

// ── DEMO 3: Step Counter ──────────────
function StepCounter() {
  const [count, setCount] = useState(0)
  const [step,  setStep ] = useState(1)
  const [history, setHistory] = useState([0])

  function increment() {
    const next = count + step
    setCount(next)
    setHistory(h => [...h.slice(-9), next])
  }
  function decrement() {
    const next = count - step
    setCount(next)
    setHistory(h => [...h.slice(-9), next])
  }

  return (
    <DemoCard
      title="Demo 3 — Step Counter with History"
      note="Multiple state variables working together. History tracks last 10 values."
    >
      <div style={styles.stepControls}>
        <label style={styles.stepLabel}>Step size:</label>
        {[1, 5, 10, 25, 100].map(s => (
          <button
            key={s}
            style={{ ...styles.stepBtn, ...(step === s ? styles.stepBtnActive : {}) }}
            onClick={() => setStep(s)}
          >
            {s}
          </button>
        ))}
      </div>
      <div style={styles.counterBox}>
        <button style={styles.btn} onClick={decrement}>−{step}</button>
        <div style={styles.countDisplay}>
          <span style={styles.countNum}>{count}</span>
          <span style={styles.countLabel}>step: {step}</span>
        </div>
        <button style={styles.btn} onClick={increment}>+{step}</button>
      </div>
      <div style={styles.historyRow}>
        <span style={{ fontSize: '12px', color: '#6B7280' }}>History:</span>
        {history.map((val, i) => (
          <span key={i} style={{
            ...styles.historyItem,
            ...(i === history.length - 1 ? styles.historyItemCurrent : {})
          }}>{val}</span>
        ))}
      </div>
    </DemoCard>
  )
}

const styles = {
  counterBox:   { display:'flex', alignItems:'center', justifyContent:'center', gap:'24px', padding:'24px', background:'#F8FAFC', borderRadius:'12px', margin:'12px 0' },
  countDisplay: { textAlign:'center' },
  countNum:     { display:'block', fontSize:'52px', fontWeight:'800', fontFamily:'Fira Code, monospace', lineHeight:1 },
  countLabel:   { display:'block', fontSize:'12px', color:'#6B7280', marginTop:'4px' },
  btn:          { width:'44px', height:'44px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'10px', fontSize:'22px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit' },
  btnRow:       { display:'flex', gap:'8px', flexWrap:'wrap', margin:'8px 0' },
  btnSm:        { padding:'7px 16px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'8px', fontSize:'12px', fontWeight:'600', cursor:'pointer', fontFamily:'inherit' },
  logBox:       { marginTop:'12px', display:'flex', flexDirection:'column', gap:'4px' },
  logEntry:     { display:'flex', justifyContent:'space-between', padding:'6px 12px', background:'#F8FAFC', borderRadius:'6px', fontSize:'13px' },
  logTime:      { color:'#6B7280', fontSize:'11px', fontFamily:'Fira Code, monospace' },
  stepControls: { display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px', flexWrap:'wrap' },
  stepLabel:    { fontSize:'13px', fontWeight:'600', color:'#6B7280' },
  stepBtn:      { padding:'6px 14px', background:'#F8FAFC', border:'1px solid #E5E7EB', borderRadius:'6px', fontSize:'13px', fontWeight:'600', cursor:'pointer', fontFamily:'inherit', color:'#6B7280' },
  stepBtnActive:{ background:'#1D9E75', color:'#fff', borderColor:'#1D9E75' },
  historyRow:   { display:'flex', gap:'6px', alignItems:'center', flexWrap:'wrap', marginTop:'8px' },
  historyItem:  { padding:'3px 10px', background:'#F8FAFC', border:'1px solid #E5E7EB', borderRadius:'50px', fontSize:'12px', fontFamily:'Fira Code, monospace' },
  historyItemCurrent: { background:'#1D9E75', color:'#fff', borderColor:'#1D9E75' },
}

export { BasicCounter, FunctionalUpdates, StepCounter }