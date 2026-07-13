// ══════════════════════════════════════
// Day 17 — useState Hook In Depth
// ══════════════════════════════════════

import Section    from './components/Section'
import CodeBlock  from './components/CodeBlock'
import { BasicCounter, FunctionalUpdates, StepCounter } from './demos/CounterDemos'
import { BooleanState, ObjectState, ArrayState }        from './demos/StateDemos'
import { ControlledInputs, SearchFilter }               from './demos/FormDemos'
import { ShoppingCart, MultiStepForm }                  from './demos/AdvancedDemos'

function App() {
  return (
    <div style={{ minHeight:'100vh', background:'#F8FAFC' }}>

      {/* HERO */}
      <header style={{
        background: 'linear-gradient(135deg, #1A1A2E, #0D2818)',
        padding:    '60px 40px',
        textAlign:  'center',
      }}>
        <p style={{ fontSize:'12px', fontWeight:'700', color:'#1D9E75', textTransform:'uppercase', letterSpacing:'2px', marginBottom:'12px' }}>
          Phase 3 · Day 17 · React.js
        </p>
        <h1 style={{ fontSize:'40px', fontWeight:'800', color:'#fff', marginBottom:'12px' }}>
          useState Hook In Depth
        </h1>
        <p style={{ fontSize:'15px', color:'rgba(255,255,255,0.6)', maxWidth:'600px', margin:'0 auto' }}>
          Counters · Booleans · Objects · Arrays · Forms · Shopping Cart · Multi-step Form
        </p>
      </header>

      {/* RULE CARD */}
      <Section tag="The foundation" title="useState — 5 Rules to Never Forget">
        <CodeBlock label="Syntax" code={`// const [state, setter] = useState(initialValue)
const [count,  setCount ] = useState(0)
const [name,   setName  ] = useState('')
const [isOn,   setIsOn  ] = useState(false)
const [user,   setUser  ] = useState({ name:'', age:0 })
const [items,  setItems ] = useState([])`} />

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px', marginTop:'16px' }}>
          {[
            { num:'1', title:'Never mutate state directly', code:"// ❌ state.name = 'new'  ← won't re-render\n// ✅ setState(prev => ({ ...prev, name: 'new' }))" },
            { num:'2', title:'Functional updates for derived state', code:"// ❌ setCount(count + 1)  ← can be stale\n// ✅ setCount(prev => prev + 1)  ← always current" },
            { num:'3', title:'Immutable array operations', code:"// ❌ arr.push(item)  ← mutates!\n// ✅ setArr(prev => [...prev, item])" },
            { num:'4', title:'Spread objects to preserve fields', code:"// ❌ setUser({ name: 'new' })  ← loses other fields!\n// ✅ setUser(prev => ({ ...prev, name: 'new' }))" },
            { num:'5', title:'Derived state — never store what you can compute', code:"// ❌ const [filtered, setFiltered] = useState([])\n// ✅ const filtered = items.filter(i => i.done)" },
          ].map(rule => (
            <div key={rule.num} style={{
              background:   '#fff',
              border:       '1px solid #E5E7EB',
              borderRadius: '12px',
              padding:      '18px',
              borderLeft:   '4px solid #1D9E75',
            }}>
              <p style={{ fontSize:'13px', fontWeight:'700', color:'#0D0D0D', marginBottom:'8px' }}>
                <span style={{ color:'#1D9E75', marginRight:'6px' }}>#{rule.num}</span>
                {rule.title}
              </p>
              <pre style={{ fontFamily:'Fira Code, monospace', fontSize:'11px', color:'#6B7280', lineHeight:'1.6', whiteSpace:'pre-wrap' }}>
                {rule.code}
              </pre>
            </div>
          ))}
        </div>
      </Section>

      {/* COUNTER DEMOS */}
      <Section tag="Numbers" title="Counter Patterns" dark>
        <BasicCounter />
        <FunctionalUpdates />
        <StepCounter />
      </Section>

      {/* STATE TYPE DEMOS */}
      <Section tag="Data types" title="State with Booleans, Objects & Arrays">
        <BooleanState />
        <ObjectState />
        <ArrayState />
      </Section>

      {/* FORM DEMOS */}
      <Section tag="Controlled inputs" title="Forms with useState" dark>
        <ControlledInputs />
        <SearchFilter />
      </Section>

      {/* ADVANCED */}
      <Section tag="Advanced patterns" title="Shopping Cart & Multi-step Form">
        <ShoppingCart />
        <MultiStepForm />
      </Section>

      <footer style={{
        background:  '#1A1A2E',
        color:       'rgba(255,255,255,0.4)',
        textAlign:   'center',
        padding:     '24px',
        fontSize:    '13px',
        marginTop:   '0',
      }}>
        Day 17 — useState In Depth · Josheel Bharat · 40-Day Full Stack Sprint
      </footer>

    </div>
  )
}

export default App