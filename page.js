'use client'
import { useEffect, useState } from 'react'

export default function Products() {
  const [q, setQ] = useState('')
  const [color, setColor] = useState('')
  const [style, setStyle] = useState('')
  const [items, setItems] = useState([])

  async function load() {
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (color) params.set('color', color)
    if (style) params.set('style', style)
    const res = await fetch('/api/search?' + params.toString())
    const data = await res.json()
    setItems(data.products || [])
  }

  useEffect(() => { load() }, [])

  return (
    <section>
      <h1>Products</h1>
      <label className="sr-only" htmlFor="q">Search</label>
      <input id="q" placeholder="Try: modern gray sofa under $900" value={q} onChange={e=>setQ(e.target.value)} />
      <div style={{display:'flex', gap:8, margin:'8px 0'}}>
        <input placeholder="Color (e.g. gray)" value={color} onChange={e=>setColor(e.target.value)} />
        <input placeholder="Style (e.g. modern)" value={style} onChange={e=>setStyle(e.target.value)} />
        <button onClick={load}>Search</button>
      </div>
      <div className="grid">
        {items.map(p => (
          <a key={p.id} className="card" href={`/products/${p.slug}`}>
            <img src={p.images?.[0]?.url} alt={p.images?.[0]?.alt || p.title} />
            <h3>{p.title}</h3>
            <p>${(p.priceCents/100).toFixed(2)}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
