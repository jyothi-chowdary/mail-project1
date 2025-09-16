import React, { useState } from 'react'
import Widget from './Widget'
import AddWidgetModal from './AddWidgetModal'
import useStore from '../store/useStore'

export default function Category({ category, timeframe }){
  const [showAdd, setShowAdd] = useState(false)
  const removeWidget = useStore(state => state.removeWidget)

  return (
    <div className="category">
      <div className="category-header">
        <h3>{category.name}</h3>
        <div className="cat-actions">
          <button className="small" onClick={() => setShowAdd(true)}>+ Add Widget</button>
        </div>
      </div>

      <div className="widgets-grid two-col">
        {category.widgets.map(w => (
          <Widget key={w.id} widget={w} categoryId={category.id} timeframe={timeframe} />
        ))}
        {category.widgets.length === 0 && <div className="widget empty">No widgets</div>}
      </div>

      {showAdd && <AddWidgetModal categoryId={category.id} onClose={() => setShowAdd(false)} />}
    </div>
  )
}