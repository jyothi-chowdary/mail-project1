import React, { useState } from 'react'
import useStore from './store/useStore'
import Category from './components/Category'
import AddWidgetModal from './components/AddWidgetModal'
import initialData from './data/initialData.json'

export default function App(){
  const dashboard = useStore(state => state.dashboard)
  const updateDashboard = useStore(state => state.updateDashboard)
  const resetDashboard = () => updateDashboard(initialData)
  const [search, setSearch] = useState('')
  const [showAddGlobal, setShowAddGlobal] = useState(false)
  const [timeframe, setTimeframe] = useState('Last 2 days')

  const filtered = dashboard.map(cat => ({
    ...cat,
    widgets: cat.widgets.filter(w => (w.name + ' ' + (w.text||'')).toLowerCase().includes(search.toLowerCase()))
  })).filter(cat => cat.widgets.length > 0)

  function handleExport(){
    const data = JSON.stringify(dashboard, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'dashboard-export.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleImport(e){
    const f = e.target.files[0]
    if(!f) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result)
        updateDashboard(parsed)
        alert('Imported dashboard JSON successfully.')
      } catch(err){
        alert('Invalid JSON file.')
      }
    }
    reader.readAsText(f)
  }

  function handleRefresh(){
    // simulate refresh by resetting to current persisted state or reloading initialData
    // We'll simply reapply the current dashboard to trigger updates
    updateDashboard(JSON.parse(JSON.stringify(dashboard)))
  }

  return (
    <div className="app">
      <header>
        <div className="header-left">
          <div className="breadcrumb">Home &nbsp;&gt;&nbsp; <strong>Dashboard V2</strong></div>
        </div>

        <div className="search">
          <input placeholder="Search anything..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <div className="header-actions">
          <button className="btn" onClick={() => setShowAddGlobal(true)}>Add Widget</button>
          <button className="icon-btn" title="Refresh" onClick={handleRefresh}>⟳</button>
          <select value={timeframe} onChange={e => setTimeframe(e.target.value)} className="dropdown-select">
            <option>Last 2 days</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </div>
      </header>

      <main>
        <aside className="sidebar">
          <h2>Manage Categories</h2>
          <p className="muted">Uncheck to remove widget from category</p>
          <div className="category-list">
            {dashboard.map(cat => (
              <div key={cat.id} className="cat-item">
                <strong>{cat.name}</strong>
                <div className="count">({cat.widgets.length})</div>
              </div>
            ))}
          </div>

          <div className="footer-note">Widgets stored locally via Zustand (localStorage).</div>
          <div style={{marginTop:12, display:'flex', gap:8}}>
            <button onClick={handleExport} className="btn-outline">Export</button>
            <label className="btn-outline import">
              Import<input type="file" accept="application/json" onChange={handleImport} />
            </label>
            <button onClick={resetDashboard} className="btn-outline">Reset</button>
          </div>
        </aside>

        <section className="dashboard">
          {(search.trim() ? filtered : dashboard).map(cat => (
            <Category key={cat.id} category={cat} timeframe={timeframe} />
          ))}
        </section>
      </main>

      <footer>Sample implementation — exact UI from provided screenshots.</footer>

      {showAddGlobal && <AddWidgetModal onClose={() => setShowAddGlobal(false)} />}
    </div>
  )
}