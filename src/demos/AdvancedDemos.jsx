// ══════════════════════════════════════
// Advanced useState Demos
// ══════════════════════════════════════

import { useState } from 'react'
import DemoCard    from '../components/DemoCard'
import CodeBlock   from '../components/CodeBlock'

// ── DEMO 9: Shopping Cart ─────────────
const SHOP_ITEMS = [
  { id:1, name:'React Guide',    price:599, emoji:'⚛️' },
  { id:2, name:'Node.js Course', price:499, emoji:'🖥️' },
  { id:3, name:'CSS Mastery',    price:299, emoji:'🎨' },
  { id:4, name:'MySQL Deep Dive',price:449, emoji:'🗄️' },
  { id:5, name:'JS Patterns',    price:699, emoji:'📦' },
]

function ShoppingCart() {
  const [cart, setCart] = useState([])

  function addItem(item) {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }

  function removeItem(id) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  function updateQty(id, qty) {
    if (qty < 1) { removeItem(id); return }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }

  const total    = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const itemCount = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <DemoCard
      title="Demo 9 — Shopping Cart (Complex Array State)"
      note="Add, remove, update quantity. Cart state manages quantity per item."
    >
      <div style={styles.shopGrid}>

        <div>
          <h4 style={styles.shopSectionTitle}>Products</h4>
          <div style={styles.productList}>
            {SHOP_ITEMS.map(item => {
              const inCart = cart.find(i => i.id === item.id)
              return (
                <div key={item.id} style={styles.productItem}>
                  <span style={{ fontSize:'20px' }}>{item.emoji}</span>
                  <div style={{ flex:1 }}>
                    <p style={styles.productName}>{item.name}</p>
                    <p style={styles.productPrice}>₹{item.price}</p>
                  </div>
                  <button
                    style={{ ...styles.addBtn, background: inCart ? '#E1F5EE' : '#1D9E75', color: inCart ? '#1D9E75' : '#fff' }}
                    onClick={() => addItem(item)}
                  >
                    {inCart ? `+1 (${inCart.qty})` : 'Add'}
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <h4 style={styles.shopSectionTitle}>
            Cart {itemCount > 0 && <span style={styles.cartBadge}>{itemCount}</span>}
          </h4>
          {cart.length === 0 ? (
            <div style={styles.emptyCart}>🛒 Empty</div>
          ) : (
            <>
              <div style={styles.cartList}>
                {cart.map(item => (
                  <div key={item.id} style={styles.cartItem}>
                    <span style={{ fontSize:'16px' }}>{item.emoji}</span>
                    <div style={{ flex:1 }}>
                      <p style={styles.cartItemName}>{item.name}</p>
                      <p style={styles.cartItemPrice}>₹{(item.price * item.qty).toLocaleString()}</p>
                    </div>
                    <div style={styles.qtyControls}>
                      <button style={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                      <span style={styles.qtyNum}>{item.qty}</span>
                      <button style={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                    <button style={styles.removeBtn} onClick={() => removeItem(item.id)}>✕</button>
                  </div>
                ))}
              </div>
              <div style={styles.cartTotal}>
                <span style={{ fontWeight:'700' }}>Total</span>
                <span style={{ fontSize:'18px', fontWeight:'800', color:'#1D9E75' }}>₹{total.toLocaleString()}</span>
              </div>
              <button style={styles.checkoutBtn} onClick={() => { alert(`Order placed! Total: ₹${total}`); setCart([]) }}>
                Checkout →
              </button>
            </>
          )}
        </div>

      </div>
    </DemoCard>
  )
}

// ── DEMO 10: Multi-step Form ──────────
function MultiStepForm() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState({
    name:'', email:'', phone:'',
    role:'', experience:'', skills:'',
    salary:'', location:'', remote:'no',
  })

  function update(field, value) {
    setData(prev => ({ ...prev, [field]: value }))
  }

  const steps = [
    {
      title: 'Personal Info',
      fields: [
        { key:'name',  label:'Full Name',    type:'text',  ph:'Josheel Bharat'   },
        { key:'email', label:'Email',         type:'email', ph:'josheel@gmail.com'},
        { key:'phone', label:'Phone',         type:'tel',   ph:'+91 98765 43210'  },
      ]
    },
    {
      title: 'Professional',
      fields: [
        { key:'role',       label:'Target Role',  type:'text',   ph:'Full Stack Developer' },
        { key:'experience', label:'Experience',   type:'text',   ph:'Fresher / 1 year'     },
        { key:'skills',     label:'Top Skills',   type:'text',   ph:'React, Node, MySQL'   },
      ]
    },
    {
      title: 'Preferences',
      fields: [
        { key:'salary',   label:'Expected Salary', type:'text', ph:'₹4-6 LPA'    },
        { key:'location', label:'Preferred City',  type:'text', ph:'Bangalore'   },
      ]
    },
  ]

  const currentStep = steps[step - 1]

  if (step > 3) {
    return (
      <DemoCard title="Demo 10 — Multi-step Form">
        <div style={{ textAlign:'center', padding:'20px' }}>
          <div style={{ fontSize:'40px', marginBottom:'12px' }}>🎉</div>
          <h4 style={{ fontSize:'18px', fontWeight:'700', marginBottom:'12px' }}>Profile Complete!</h4>
          <pre style={{ background:'#1E1E2E', color:'#A6E3A1', padding:'16px', borderRadius:'8px', fontSize:'11px', textAlign:'left', marginBottom:'16px' }}>
            {JSON.stringify(data, null, 2)}
          </pre>
          <button style={styles.checkoutBtn} onClick={() => { setStep(1); setData({ name:'',email:'',phone:'',role:'',experience:'',skills:'',salary:'',location:'',remote:'no' }) }}>
            Start Over
          </button>
        </div>
      </DemoCard>
    )
  }

  return (
    <DemoCard
      title="Demo 10 — Multi-step Form"
      note="step state controls which fields show. All form data lives in one object state."
    >
      {/* Progress */}
      <div style={styles.stepProgress}>
        {steps.map((s, i) => (
          <div key={i} style={styles.stepItem}>
            <div style={{
              ...styles.stepCircle,
              background: i + 1 <= step ? '#1D9E75' : '#E5E7EB',
              color:       i + 1 <= step ? '#fff'    : '#6B7280',
            }}>
              {i + 1 < step ? '✓' : i + 1}
            </div>
            <span style={{ ...styles.stepLabel, color: i + 1 === step ? '#1D9E75' : '#6B7280' }}>
              {s.title}
            </span>
            {i < steps.length - 1 && (
              <div style={{ ...styles.stepLine, background: i + 1 < step ? '#1D9E75' : '#E5E7EB' }} />
            )}
          </div>
        ))}
      </div>

      <h4 style={{ fontSize:'16px', fontWeight:'700', marginBottom:'16px' }}>
        Step {step} — {currentStep.title}
      </h4>

      <div style={{ display:'flex', flexDirection:'column', gap:'14px', marginBottom:'20px' }}>
        {currentStep.fields.map(({ key, label, type, ph }) => (
          <div key={key} style={{ display:'flex', flexDirection:'column', gap:'4px' }}>
            <label style={styles.stepFieldLabel}>{label}</label>
            <input
              type={type}
              value={data[key]}
              onChange={e => update(key, e.target.value)}
              placeholder={ph}
              style={styles.stepInput}
            />
          </div>
        ))}
        {step === 3 && (
          <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
            <label style={styles.stepFieldLabel}>Open to Remote:</label>
            {['yes','no','hybrid'].map(opt => (
              <label key={opt} style={{ display:'flex', alignItems:'center', gap:'4px', fontSize:'13px', cursor:'pointer' }}>
                <input type="radio" name="remote" value={opt} checked={data.remote === opt} onChange={e => update('remote', e.target.value)} style={{ accentColor:'#1D9E75' }} />
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </label>
            ))}
          </div>
        )}
      </div>

      <div style={{ display:'flex', gap:'10px', justifyContent:'space-between' }}>
        <button
          style={{ ...styles.checkoutBtn, background:'#F8FAFC', color:'#0D0D0D', border:'1px solid #E5E7EB', visibility: step === 1 ? 'hidden' : 'visible' }}
          onClick={() => setStep(s => s - 1)}
        >
          ← Back
        </button>
        <button style={styles.checkoutBtn} onClick={() => setStep(s => s + 1)}>
          {step === 3 ? 'Submit →' : 'Next →'}
        </button>
      </div>
    </DemoCard>
  )
}

const styles = {
  shopGrid:         { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'24px' },
  shopSectionTitle: { fontSize:'15px', fontWeight:'700', marginBottom:'12px', color:'#0D0D0D' },
  productList:      { display:'flex', flexDirection:'column', gap:'8px' },
  productItem:      { display:'flex', alignItems:'center', gap:'10px', padding:'10px 14px', background:'#F8FAFC', borderRadius:'10px', border:'1px solid #E5E7EB' },
  productName:      { fontSize:'13px', fontWeight:'600' },
  productPrice:     { fontSize:'12px', color:'#1D9E75', fontWeight:'700' },
  addBtn:           { padding:'6px 12px', border:'none', borderRadius:'6px', fontSize:'12px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit', whiteSpace:'nowrap' },
  cartBadge:        { background:'#A32D2D', color:'#fff', fontSize:'11px', fontWeight:'800', padding:'2px 7px', borderRadius:'50px', marginLeft:'6px' },
  emptyCart:        { padding:'32px', textAlign:'center', color:'#6B7280', background:'#F8FAFC', borderRadius:'10px' },
  cartList:         { display:'flex', flexDirection:'column', gap:'8px', marginBottom:'12px' },
  cartItem:         { display:'flex', alignItems:'center', gap:'8px', padding:'10px', background:'#F8FAFC', borderRadius:'8px', border:'1px solid #E5E7EB' },
  cartItemName:     { fontSize:'12px', fontWeight:'600' },
  cartItemPrice:    { fontSize:'12px', color:'#1D9E75', fontWeight:'700' },
  qtyControls:      { display:'flex', alignItems:'center', gap:'4px' },
  qtyBtn:           { width:'22px', height:'22px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'4px', fontSize:'14px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', justifyContent:'center' },
  qtyNum:           { fontSize:'13px', fontWeight:'700', minWidth:'20px', textAlign:'center', fontFamily:'Fira Code, monospace' },
  removeBtn:        { background:'#FCEBEB', border:'none', color:'#A32D2D', width:'22px', height:'22px', borderRadius:'50%', fontSize:'11px', cursor:'pointer', fontFamily:'inherit' },
  cartTotal:        { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 0', borderTop:'1px solid #E5E7EB', marginBottom:'10px' },
  checkoutBtn:      { width:'100%', padding:'11px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit' },
  stepProgress:     { display:'flex', alignItems:'center', marginBottom:'24px' },
  stepItem:         { display:'flex', alignItems:'center', gap:'6px', flex:1 },
  stepCircle:       { width:'28px', height:'28px', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'12px', fontWeight:'800', flexShrink:0, transition:'all 0.3s' },
  stepLabel:        { fontSize:'12px', fontWeight:'600', transition:'color 0.3s', whiteSpace:'nowrap' },
  stepLine:         { flex:1, height:'2px', transition:'background 0.3s' },
  stepFieldLabel:   { fontSize:'13px', fontWeight:'600', color:'#0D0D0D' },
  stepInput:        { padding:'10px 14px', border:'2px solid #E5E7EB', borderRadius:'8px', fontFamily:'inherit', fontSize:'14px', outline:'none' },
}

export { ShoppingCart, MultiStepForm }