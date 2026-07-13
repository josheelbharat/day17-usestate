function Section({ tag, title, sub, children, dark = false }) {
  return (
    <section style={{
      padding:    '60px',
      background: dark ? '#1A1A2E' : '#F8FAFC',
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {tag && (
          <p style={{
            fontSize:      '12px',
            fontWeight:    '700',
            color:         '#1D9E75',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginBottom:  '6px',
          }}>{tag}</p>
        )}
        <h2 style={{
          fontSize:     '26px',
          fontWeight:   '800',
          color:        dark ? '#fff' : '#0D0D0D',
          marginBottom: sub ? '8px' : '28px',
        }}>{title}</h2>
        {sub && (
          <p style={{
            fontSize:     '14px',
            color:        dark ? 'rgba(255,255,255,0.5)' : '#6B7280',
            marginBottom: '28px',
          }}>{sub}</p>
        )}
        {children}
      </div>
    </section>
  )
}

export default Section