# Day 17 - useState Hook In Depth

## Syntax
const [state, setState] = useState(initialValue)

## The 5 Golden Rules
1. Never mutate state directly — React won't detect the change
2. Use functional updates when new state depends on old state
3. Immutable array ops — always return new array (spread, map, filter)
4. Spread objects — preserve other fields when updating one
5. Derived state — compute from state inline, never store in useState

## useState with Different Types

### Numbers
const [count, setCount] = useState(0)
setCount(prev => prev + 1)        // functional update
setCount(0)                        // direct value

### Booleans
const [isOn, setIsOn] = useState(false)
setIsOn(prev => !prev)            // toggle
setIsOn(true)                      // direct

### Strings (forms)
const [name, setName] = useState('')
setName(e.target.value)           // from input onChange

### Objects
const [user, setUser] = useState({ name:'', age:0 })
setUser(prev => ({ ...prev, name: 'Josheel' }))  // spread!

### Arrays
const [items, setItems] = useState([])
setItems(prev => [...prev, newItem])              // add
setItems(prev => prev.map(i => i.id===id ? {...i,done:!i.done} : i)) // toggle
setItems(prev => prev.filter(i => i.id !== id))  // delete

## Functional Updates — When to Use
ALWAYS use when new state depends on current state:
setCount(prev => prev + 1)    ✅
setCount(count + 1)           ❌ (stale closure risk)

## One Handler for All Form Inputs
function handleChange(e) {
  const { name, value, type, checked } = e.target
  setForm(prev => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value
  }))
}

## Derived State — Never Store What You Can Compute
// ❌ Wrong — storing derived data
const [filtered, setFiltered] = useState([])
useEffect(() => setFiltered(items.filter(i => i.done)), [items])

// ✅ Right — compute inline
const filtered = items.filter(i => i.done)

## What I built today
- Basic counter (increment, decrement, reset, double)
- Functional updates demo (wrong vs right way)
- Step counter with history (multiple state variables)
- Toggle, show/hide, dark mode, loading (boolean state)
- Object state — edit any field, spread to preserve others
- Array state — add, toggle, delete (immutable operations)
- Controlled form — one handler for all inputs, validation
- Search + filter (derived state pattern)
- Shopping cart — add, remove, update quantity
- Multi-step form — step state controls UI flow