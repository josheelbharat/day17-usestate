// ══════════════════════════════════════
// State Demos — objects, arrays, booleans
// ══════════════════════════════════════

import { useState } from 'react'
import DemoCard    from '../components/DemoCard'
import CodeBlock   from '../components/CodeBlock'

// ── DEMO 4: Boolean State ─────────────
function BooleanState() {
  const [isOn,      setIsOn     ] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isDark,    setIsDark   ] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  function simulateLoad() {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <DemoCard
      title="Demo 4 — Boolean State"
      note="Toggle, show/hide, dark mode, loading — all boolean state patterns."
    >
      <CodeBlock code={`const [isOn, setIsOn] = useState(false)

// Toggle pattern
setIsOn(prev => !prev)

// Set directly
setIsOn(true)
setIsOn(false)`} />

      <div style={styles.boolGrid}>

        <div style={styles.boolItem}>
          <span style={styles.boolLabel}>Toggle Switch</span>
          <div
            style={{ ...styles.toggle, background: isOn ? '#1D9E75' : '#E5E7EB' }}
            onClick={() => setIsOn(p => !p)}
          >
            <div style={{ ...styles.toggleKnob, transform: isOn ? 'translateX(24px)' : 'translateX(0)' }} />
          </div>
          <span style={{ fontSize:'13px', color: isOn ? '#1D9E75' : '#6B7280', fontWeight:'600' }}>
            {isOn ? 'ON' : 'OFF'}
          </span>
        </div>

        <div style={styles.boolItem}>
          <span style={styles.boolLabel}>Show / Hide</span>
          <button style={styles.boolBtn} onClick={() => setIsVisible(p => !p)}>
            {isVisible ? '👁 Hide' : '👁‍🗨 Show'}
          </button>
          {isVisible && (
            <div style={styles.visibleBox}>I am visible!</div>
          )}
        </div>

        <div style={styles.boolItem}>
          <span style={styles.boolLabel}>Dark Mode</span>
          <button
            style={{ ...styles.boolBtn, background: isDark ?  color: isDark ? '#0D0D0D' : '#fff' }}
            onClick={() => setIsDark(p => !p)}
          >
            {isDark ? '☀️ Light' : '🌙 Dark'}
          </button>
          <div style={{
            ...styles.modeBox,
            background: isDark ? '#1A1A2E' : '#F8FAFC',
            color:      isDark ? '#fff' : '#0D0D0D',
            border:     `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#E5E7EB'}`,
          }}>
            {isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </div>
        </div>

        <div style={styles.boolItem}>
          <span style={styles.boolLabel}>Loading State</span>
          <button style={styles.boolBtn} onClick={simulateLoad} disabled={isLoading}>
            {isLoading ? '⏳ Loading...' : '🚀 Fetch Data'}
          </button>
          {isLoading && (
            <div style={styles.spinner} />
          )}
        </div>

      </div>
    </DemoCard>
  )
}

// ── DEMO 5: Object State ──────────────
function ObjectState() {
  const [user, setUser] = useState({
    name:     'Josheel Bharat',
    role:     'Full Stack Developer',
    cgpa:     6.93,
    location: 'Tezpur',
    active:   true,
  })

  function updateField(field, value) {
    // ✅ ALWAYS spread to preserve other fields
    setUser(prev => ({ ...prev, [field]: value }))
  }

  return (
    <DemoCard
      title="Demo 5 — Object State (Immutable Updates)"
      note="NEVER mutate state directly. Always spread the old object and override only what changed."
    >
      <CodeBlock code={`const [user, setUser] = useState({ name:'Josheel', cgpa:6.93 })

// ❌ WRONG — direct mutation, React won't re-render
user.name = 'New Name'
setUser(user) // React sees same reference!

// ✅ RIGHT — spread creates new object
setUser(prev => ({ ...prev, name: 'New Name' }))

// ✅ Update one field dynamically
setUser(prev => ({ ...prev, [field]: value }))`} />

      <div style={styles.userCard}>
        <div style={styles.userAvatar}>
          {user.name.split(' ').map(w => w[0]).join('')}
        </div>
        <div style={{ flex:1 }}>
          <h4 style={{ fontSize:'17px', fontWeight:'700' }}>{user.name}</h4>
          <p  style={{ fontSize:'13px', color:'#6B7280' }}>{user.role}</p>
          <p  style={{ fontSize:'13px', color:'#6B7280' }}>📍 {user.location} · CGPA: {user.cgpa}</p>
          <span style={{
            fontSize:'11px', fontWeight:'700', padding:'2px 8px', borderRadius:'50px',
            background: user.active ? '#E1F5EE' : '#FCEBEB',
            color:      user.active ? '#1D9E75' : '#A32D2D',
          }}>
            {user.active ? '🟢 Active' : '🔴 Inactive'}
          </span>
        </div>
      </div>

      <div style={styles.fieldGrid}>
        {[
          { field:'name',     label:'Name',     type:'text',   val:user.name     },
          { field:'role',     label:'Role',     type:'text',   val:user.role     },
          { field:'cgpa',     label:'CGPA',     type:'number', val:user.cgpa     },
          { field:'location', label:'Location', type:'text',   val:user.location },
        ].map(({ field, label, type, val }) => (
          <div key={field} style={styles.fieldItem}>
            <label style={styles.fieldLabel}>{label}</label>
            <input
              type={type}
              value={val}
              step={type === 'number' ? '0.01' : undefined}
              onChange={e => updateField(field, type === 'number' ? parseFloat(e.target.value) : e.target.value)}
              style={styles.fieldInput}
            />
          </div>
        ))}
      </div>
      <button
        style={{ ...styles.boolBtn, marginTop:'8px' }}
        onClick={() => updateField('active', !user.active)}
      >
        Toggle Active: {user.active ? 'ON' : 'OFF'}
      </button>
    </DemoCard>
  )
}

// ── DEMO 6: Array State ───────────────
function ArrayState() {
  const [tasks, setTasks] = useState([
    { id:1, text:'Learn useState',   done:true  },
    { id:2, text:'Build Todo App',   done:false },
    { id:3, text:'Push to GitHub',   done:false },
  ])
  const [input, setInput] = useState('')
  const [nextId, setNextId] = useState(4)

  function addTask() {
    if (!input.trim()) return
    setTasks(prev => [...prev, { id:nextId, text:input.trim(), done:false }])
    setNextId(n => n + 1)
    setInput('')
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <DemoCard
      title="Demo 6 — Array State (Immutable Operations)"
      note="Never use push/splice/sort on state arrays. Always return a NEW array."
    >
      <CodeBlock code={`const [tasks, setTasks] = useState([...])

// ❌ WRONG — mutates original array
tasks.push(newTask)
setTasks(tasks) // same reference, no re-render!

// ✅ ADD — spread creates new array
setTasks(prev => [...prev, newTask])

// ✅ TOGGLE — map returns new array
setTasks(prev => prev.map(t =>
  t.id === id ? { ...t, done: !t.done } : t
))

// ✅ DELETE — filter returns new array
setTasks(prev => prev.filter(t => t.id !== id))`} />

      <div style={styles.todoInput}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
          placeholder="Add a task..."
          style={styles.todoInputField}
        />
        <button style={styles.boolBtn} onClick={addTask}>Add</button>
      </div>

      <div style={styles.taskList}>
        {tasks.map(task => (
          <div key={task.id} style={styles.taskItem}>
            <button style={styles.checkBtn} onClick={() => toggleTask(task.id)}>
              {task.done ? '✅' : '⬜'}
            </button>
            <span style={{
              flex:1, fontSize:'14px',
              textDecoration: task.done ? 'line-through' : 'none',
              color: task.done ? '#9CA3AF' : '#0D0D0D',
            }}>
              {task.text}
            </span>
            <button style={styles.delBtn} onClick={() => deleteTask(task.id)}>✕</button>
          </div>
        ))}
      </div>

      <div style={styles.taskStats}>
        <span>{tasks.filter(t => t.done).length} done</span>
        <span>{tasks.filter(t => !t.done).length} remaining</span>
        <span>{tasks.length} total</span>
      </div>
    </DemoCard>
  )
}

const styles = {
  boolGrid:  { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px', marginTop:'12px' },
  boolItem:  { display:'flex', flexDirection:'column', gap:'8px', padding:'16px', background:'#F8FAFC', borderRadius:'10px' },
  boolLabel: { fontSize:'13px', fontWeight:'700', color:'#0D0D0D' },
  boolBtn:   { padding:'8px 16px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'8px', fontSize:'13px', fontWeight:'600', cursor:'pointer', fontFamily:'inherit', width:'fit-content' },
  toggle:    { width:'48px', height:'24px', borderRadius:'50px', cursor:'pointer', position:'relative', transition:'background 0.3s', flexShrink:0 },
  toggleKnob:{ position:'absolute', top:'3px', left:'3px', width:'18px', height:'18px', background:'#fff', borderRadius:'50%', transition:'transform 0.3s', boxShadow:'0 1px 4px rgba(0,0,0,0.2)' },
  visibleBox:{ padding:'8px 12px', background:'#E1F5EE', color:'#1D9E75', borderRadius:'8px', fontSize:'13px', fontWeight:'600' },
  modeBox:   { padding:'8px 12px', borderRadius:'8px', fontSize:'13px', fontWeight:'600', transition:'all 0.3s' },
  spinner:   { width:'24px', height:'24px', border:'3px solid #E5E7EB', borderTopColor:'#1D9E75', borderRadius:'50%', animation:'spin 0.8s linear infinite' },
  userCard:  { display:'flex', gap:'16px', alignItems:'center', padding:'16px', background:'#F8FAFC', borderRadius:'12px', marginBottom:'16px' },
  userAvatar:{ width:'56px', height:'56px', background:'linear-gradient(135deg,#1D9E75,#0F6E56)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px', fontWeight:'800', color:'#fff', flexShrink:0 },
  fieldGrid: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' },
  fieldItem: { display:'flex', flexDirection:'column', gap:'4px' },
  fieldLabel:{ fontSize:'12px', fontWeight:'600', color:'#6B7280' },
  fieldInput:{ padding:'8px 12px', border:'2px solid #E5E7EB', borderRadius:'8px', fontFamily:'inherit', fontSize:'13px', outline:'none' },
  todoInput: { display:'flex', gap:'8px', marginBottom:'12px' },
  todoInputField:{ flex:1, padding:'10px 14px', border:'2px solid #E5E7EB', borderRadius:'8px', fontFamily:'inherit', fontSize:'14px', outline:'none' },
  taskList:  { display:'flex', flexDirection:'column', gap:'6px', marginBottom:'12px' },
  taskItem:  { display:'flex', alignItems:'center', gap:'10px', padding:'10px 14px', background:'#F8FAFC', borderRadius:'8px', border:'1px solid #E5E7EB' },
  checkBtn:  { background:'none', border:'none', fontSize:'18px', cursor:'pointer', padding:0 },
  delBtn:    { background:'#FCEBEB', border:'none', color:'#A32D2D', width:'24px', height:'24px', borderRadius:'50%', fontSize:'11px', cursor:'pointer', fontFamily:'inherit' },
  taskStats: { display:'flex', gap:'16px', fontSize:'12px', color:'#6B7280', fontWeight:'600', paddingTop:'8px', borderTop:'1px solid #E5E7EB' },
}

export { BooleanState, ObjectState, ArrayState }