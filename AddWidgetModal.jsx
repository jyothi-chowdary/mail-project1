import React, { useState } from 'react'
import useStore from '../store/useStore'

const TABS = ['CSPM','CWPP','Image','Ticket']

const TEMPLATE_WIDGETS = {
  CSPM: [
    { id: 'tmpl-c1', name: 'Cloud Accounts', text: 'Connected accounts, totals and statuses.' },
    { id: 'tmpl-c2', name: 'Cloud Account Risk Assessment', text: 'Risk distribution: Failed/Warning/Passed.' }
  ],
  CWPP: [
    { id: 'tmpl-w1', name: 'Top 5 Namespace Specific Alerts', text: 'Top namespace alerts placeholder.' },
    { id: 'tmpl-w2', name: 'Workload Alerts', text: 'Workload alerts placeholder.' }
  ],
  Image: [
    { id: 'tmpl-r1', name: 'Image Risk Assessment', text: 'Image vulnerabilities by severity.' },
    { id: 'tmpl-r2', name: 'Image Security Issues', text: 'Image security issues placeholder.' }
  ],
  Ticket: [
    { id: 'tmpl-t1', name: 'Ticket Summary', text: 'Ticket information placeholder.' }
  ]
}

export default function AddWidgetModal({ categoryId, onClose }){
  const addWidget = useStore(state => state.addWidget)
  const [tab, setTab] = useState('CSPM')
  const [checked, setChecked] = useState({})

  function toggle(id){ setChecked(prev => ({...prev, [id]: !prev[id]})) }

  function handleConfirm(){
    const items = TEMPLATE_WIDGETS[tab].filter(t => checked[t.id])
    if(items.length === 0){
      // if categoryId and no selection, open simple add? just close
      onClose && onClose()
      return
    }
    if(categoryId){
      items.forEach(it => addWidget(categoryId, { id: Date.now().toString()+Math.random().toString(36).slice(2,6), name: it.name, text: it.text }))
    } else {
      // add to first category by default if no category specified
      const state = useStore.getState()
      const first = state.dashboard[0]
      if(first){
        items.forEach(it => addWidget(first.id, { id: Date.now().toString()+Math.random().toString(36).slice(2,6), name: it.name, text: it.text }))
      }
    }
    onClose && onClose()
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-large">
        <div className="modal-header">
          <div className="modal-title">Add Widget</div>
          <button className="close" onClick={onClose}>×</button>
        </div>
        <div className="modal-tabs">
          {TABS.map(t => <button key={t} className={t===tab?'active':''} onClick={() => setTab(t)}>{t}</button>)}
        </div>
        <div className="modal-body">
          <p>Personalise your dashboard by adding the following widget</p>
          <div className="widget-list">
            {TEMPLATE_WIDGETS[tab].map(t => (
              <label key={t.id} className="widget-row">
                <input type="checkbox" checked={!!checked[t.id]} onChange={() => toggle(t.id)} />
                <span className="widget-name">{t.name}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn" onClick={handleConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  )
}