function DemoCard({ title, note, children }) {
  return (
    <div style={{
      background:   '#fff',
      border:       '1px solid #E5E7EB',
      borderRadius: '14px',
      padding:      '24px',
      boxShadow:    '0 2px 12px rgba(0,0,0,0.06)',
      marginBottom: '20px',
    }}>
      {title && (
        <h3 style={{
          fontSize:     '16px',
          fontWeight:   '700',
          color:        '#0D0D0D',
          marginBottom: '6px',
        }}>{title}</h3>
      )}
      {note && (
        <p style={{
          fontSize:     '13px',
          color:        '#6B7280',
          marginBottom: '16px',
          lineHeight:   '1.6',
        }}>{note}</p>
      )}
      {children}
    </div>
  )
}

export default DemoCard