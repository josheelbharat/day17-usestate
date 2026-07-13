function CodeBlock({ code, label }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      {label && (
        <p style={{
          fontSize:   '12px',
          fontWeight: '700',
          color:      '#1D9E75',
          marginBottom: '6px',
          fontFamily: 'Fira Code, monospace',
        }}>{label}</p>
      )}
      <pre style={{
        background:   '#1E1E2E',
        borderRadius: '10px',
        padding:      '18px',
        fontFamily:   'Fira Code, monospace',
        fontSize:     '13px',
        color:        '#CDD6F4',
        lineHeight:   '1.75',
        overflowX:    'auto',
        whiteSpace:   'pre',
      }}>{code}</pre>
    </div>
  )
}

export default CodeBlock