export default function App() {
  const base = import.meta.env.BASE_URL;
  const link = (p: string) => `${base}${p}`;
  const btn: React.CSSProperties = { display:'block', padding:'18px 20px', margin:'12px 0', background:'#ff5a1f', color:'#fff', textDecoration:'none', borderRadius:'12px', fontWeight:700, fontSize:'18px', textAlign:'center' };
  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 20px', fontFamily: 'system-ui, sans-serif', background: '#0f0e0c', color: '#f5efe6', minHeight: '100vh' }}>
      <h1 style={{ fontSize: 36, marginBottom: 8 }}>AGHORA: ASH AND BLOOD</h1>
      <p style={{ opacity: 0.8 }}>Bhairava Full GDD — Heavy Ritual Beat &apos;Em Up — PC / Steam — No Rhythm, No Block, No Shield</p>
      <a style={btn} href={link('gdd.html')}>MAIN GDD — Full Design Doc</a>
      <a style={btn} href={link('story.html')}>FULL STORY — 36 Key Story Beats</a>
      <a style={btn} href={link('animation.html')}>ANIMATION REFERENCE — Combat Moves + Video Refs</a>
      <a style={btn} href={link('todo.html')}>TODO DOC — Assets + Tasks Checklist</a>
      <p style={{ opacity: 0.6, marginTop: 24 }}>These 4 pages live in <code>public/</code> as static HTML. The Vite <code>index.html</code> + <code>src/</code> are untouched, so your existing deploy workflow keeps working.</p>
    </div>
  );
}
