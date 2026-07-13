// ══════════════════════════════════════
// Form Demos — controlled inputs
// ══════════════════════════════════════

import { useState } from 'react'
import DemoCard    from '../components/DemoCard'
import CodeBlock   from '../components/CodeBlock'

// ── DEMO 7: Controlled Inputs ─────────
function ControlledInputs() {
  const [form, setForm] = useState({
    name:     '',
    email:    '',
    password: '',
    role:     'developer',
    agree:    false,
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors,    setErrors   ] = useState({})

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    // clear error on change
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function validate() {
    const errs = {}
    if (!form.name.trim())                     errs.name     = 'Name is required'
    if (!form.email.includes('@'))             errs.email    = 'Valid email required'
    if (form.password.length < 6)              errs.password = 'Min 6 characters'
    if (!form.agree)                           errs.agree    = 'You must agree'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <DemoCard title="Demo 7 — Controlled Inputs">
        <div style={{ textAlign:'center', padding:'24px' }}>
          <div style={{ fontSize:'40px', marginBottom:'12px' }}>✅</div>
          <h4 style={{ fontSize:'18px', fontWeight:'700', marginBottom:'8px' }}>Form Submitted!</h4>
          <pre style={{ background:'#1E1E2E', color:'#A6E3A1', padding:'16px', borderRadius:'8px', fontSize:'12px', textAlign:'left', marginBottom:'16px' }}>
            {JSON.stringify(form, null, 2)}
          </pre>
          <button
            style={styles.submitBtn}
            onClick={() => { setSubmitted(false); setForm({ name:'', email:'', password:'', role:'developer', agree:false }) }}
          >
            Reset Form
          </button>
        </div>
      </DemoCard>
    )
  }

  return (
    <DemoCard
      title="Demo 7 — Controlled Inputs"
      note="Every input is controlled by state. onChange updates state. Value always reflects state."
    >
      <CodeBlock code={`// One handler for ALL inputs
function handleChange(e) {
  const { name, value, type, checked } = e.target
  setForm(prev => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value
  }))
}`} />

      <form onSubmit={handleSubmit} style={styles.form}>
        {[
          { name:'name',     label:'Full Name',  type:'text',     ph:'Josheel Bharat'        },
          { name:'email',    label:'Email',      type:'email',    ph:'josheel@example.com'   },
          { name:'password', label:'Password',   type:'password', ph:'Min 6 characters'      },
        ].map(({ name, label, type, ph }) => (
          <div key={name} style={styles.formGroup}>
            <label style={styles.formLabel}>{label}</label>
            <input
              type={type}
              name={name}
              value={form[name]}
              onChange={handleChange}
              placeholder={ph}
              style={{
                ...styles.formInput,
                borderColor: errors[name] ? '#A32D2D' : '#E5E7EB'
              }}
            />
            {errors[name] && <span style={styles.errMsg}>{errors[name]}</span>}
          </div>
        ))}

        <div style={styles.formGroup}>
          <label style={styles.formLabel}>Role</label>
          <select name="role" value={form.role} onChange={handleChange} style={styles.formInput}>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Manager</option>
            <option value="student">Student</option>
          </select>
        </div>

        <div style={styles.checkboxGroup}>
          <input
            type="checkbox"
            name="agree"
            id="agree"
            checked={form.agree}
            onChange={handleChange}
            style={{ accentColor:'#1D9E75', width:'16px', height:'16px' }}
          />
          <label htmlFor="agree" style={styles.checkboxLabel}>
            I agree to the terms and conditions
          </label>
        </div>
        {errors.agree && <span style={styles.errMsg}>{errors.agree}</span>}

        <div style={styles.livePreview}>
          <span style={styles.previewLabel}>Live state preview:</span>
          <code style={styles.previewCode}>{JSON.stringify({ ...form, password:'•'.repeat(form.password.length) })}</code>
        </div>

        <button type="submit" style={styles.submitBtn}>Submit Form</button>
      </form>
    </DemoCard>
  )
}

// ── DEMO 8: Search + Filter ───────────
const ALL_ITEMS = [
  { id:1, name:'React.js',     category:'Frontend', level:'Beginner'     },
  { id:2, name:'Node.js',      category:'Backend',  level:'Intermediate' },
  { id:3, name:'MySQL',        category:'Database', level:'Beginner'     },
  { id:4, name:'MongoDB',      category:'Database', level:'Intermediate' },
  { id:5, name:'Express.js',   category:'Backend',  level:'Beginner'     },
  { id:6, name:'TypeScript',   category:'Frontend', level:'Advanced'     },
  { id:7, name:'Tailwind CSS', category:'Frontend', level:'Beginner'     },
  { id:8, name:'PostgreSQL',   category:'Database', level:'Advanced'     },
  { id:9, name:'GraphQL',      category:'Backend',  level:'Advanced'     },
]

function SearchFilter() {
  const [search,   setSearch  ] = useState('')
  const [category, setCategory] = useState('All')
  const [level,    setLevel   ] = useState('All')

  const results = ALL_ITEMS
    .filter(i => i.name.toLowerCase().includes(search.toLowerCase()))
    .filter(i => category === 'All' || i.category === category)
    .filter(i => level    === 'All' || i.level    === level)

  return (
    <DemoCard
      title="Demo 8 — Search & Filter State"
      note="Multiple state variables working together. Derived state (results) computed from state — never stored separately."
    >
      <CodeBlock code={`// Derived state — computed from state, not stored
const results = ALL_ITEMS
  .filter(i => i.name.includes(search))
  .filter(i => category === 'All' || i.category === category)

// Never do this:
// const [results, setResults] = useState([])
// useEffect(() => setResults(filter()), [search])
// Just compute it inline!`} />

      <div style={styles.searchRow}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search skills..."
          style={styles.searchInput}
        />
        <select value={category} onChange={e => setCategory(e.target.value)} style={styles.filterSelect}>
          {['All','Frontend','Backend','Database'].map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={level} onChange={e => setLevel(e.target.value)} style={styles.filterSelect}>
          {['All','Beginner','Intermediate','Advanced'].map(l => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      <p style={{ fontSize:'13px', color:'#6B7280', marginBottom:'10px' }}>
        {results.length} of {ALL_ITEMS.length} results
      </p>

      <div style={styles.resultGrid}>
        {results.length === 0 ? (
          <p style={{ color:'#6B7280', padding:'20px', gridColumn:'1/-1' }}>
            No results. Try different filters.
          </p>
        ) : results.map(item => (
          <div key={item.id} style={styles.resultItem}>
            <span style={styles.resultName}>{item.name}</span>
            <span style={{
              ...styles.resultBadge,
              background: { Frontend:'#E1F5EE', Backend:'#E6F1FB', Database:'#EEEDFE' }[item.category],
              color:       { Frontend:'#1D9E75', Backend:'#185FA5', Database:'#534AB7' }[item.category],
            }}>
              {item.category}
            </span>
            <span style={styles.resultLevel}>{item.level}</span>
          </div>
        ))}
      </div>
    </DemoCard>
  )
}

const styles = {
  form:          { display:'flex', flexDirection:'column', gap:'16px' },
  formGroup:     { display:'flex', flexDirection:'column', gap:'6px' },
  formLabel:     { fontSize:'13px', fontWeight:'600', color:'#0D0D0D' },
  formInput:     { padding:'10px 14px', border:'2px solid #E5E7EB', borderRadius:'8px', fontFamily:'inherit', fontSize:'14px', outline:'none', transition:'border-color 0.2s' },
  errMsg:        { fontSize:'12px', color:'#A32D2D', fontWeight:'600' },
  checkboxGroup: { display:'flex', alignItems:'center', gap:'10px' },
  checkboxLabel: { fontSize:'13px', fontWeight:'500', cursor:'pointer' },
  livePreview:   { background:'#1E1E2E', borderRadius:'8px', padding:'12px', display:'flex', flexDirection:'column', gap:'4px' },
  previewLabel:  { fontSize:'11px', color:'rgba(255,255,255,0.4)', fontFamily:'Fira Code, monospace' },
  previewCode:   { fontSize:'11px', color:'#A6E3A1', fontFamily:'Fira Code, monospace', wordBreak:'break-all' },
  submitBtn:     { padding:'12px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'10px', fontSize:'15px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s' },
  searchRow:     { display:'flex', gap:'10px', marginBottom:'12px', flexWrap:'wrap' },
  searchInput:   { flex:1, minWidth:'160px', padding:'10px 14px', border:'2px solid #E5E7EB', borderRadius:'8px', fontFamily:'inherit', fontSize:'14px', outline:'none' },
  filterSelect:  { padding:'10px 14px', border:'2px solid #E5E7EB', borderRadius:'8px', fontFamily:'inherit', fontSize:'13px', cursor:'pointer', outline:'none' },
  resultGrid:    { display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'8px' },
  resultItem:    { display:'flex', flexDirection:'column', gap:'4px', padding:'10px 14px', background:'#F8FAFC', borderRadius:'8px', border:'1px solid #E5E7EB' },
  resultName:    { fontSize:'13px', fontWeight:'700' },
  resultBadge:   { fontSize:'11px', fontWeight:'700', padding:'2px 8px', borderRadius:'50px', width:'fit-content' },
  resultLevel:   { fontSize:'11px', color:'#6B7280' },
}

export { ControlledInputs, SearchFilter }