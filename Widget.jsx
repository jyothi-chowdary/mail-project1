import React from 'react'
import useStore from '../store/useStore'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

const COLORS = ['#e63946', '#f4a261', '#ffd166', '#2a9d8f', '#2b6be6']

function Donut({data}){
  return (
    <ResponsiveContainer width="100%" height={110}>
      <PieChart>
        <Pie data={data} dataKey="value" innerRadius={28} outerRadius={48} startAngle={90} endAngle={-270}>
          {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  )
}

function BarMini({data}){
  return (
    <ResponsiveContainer width="100%" height={110}>
      <BarChart data={data} margin={{left:0,right:0,top:0,bottom:0}}>
        <XAxis dataKey="name" hide />
        <YAxis hide />
        <Tooltip />
        <Bar dataKey="value" radius={[6,6,6,6]}>
          {data.map((entry, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export default function Widget({ widget, categoryId, timeframe }){
  const removeWidget = useStore(state => state.removeWidget)
  function handleRemove(){ removeWidget(categoryId, widget.id) }

  // Provide different data depending on timeframe to simulate change
  const tfMultiplier = timeframe === 'Last 2 days' ? 1 : timeframe === 'Last 7 days' ? 3 : 10

  if(widget.name === 'Cloud Accounts'){
    const data = [{name:'Connected', value:2 * tfMultiplier},{name:'Not Connected', value:2 * tfMultiplier}]
    return (
      <div className="widget card-chart">
        <button className="remove" onClick={handleRemove}>×</button>
        <h4>{widget.name}</h4>
        <Donut data={data} />
        <div className="legend"><span className="dot blue"></span> Connected ({data[0].value}) &nbsp;&nbsp; <span className="dot gray"></span> Not Connected ({data[1].value})</div>
      </div>
    )
  }

  if(widget.name === 'Cloud Account Risk Assessment'){
    const data = [
      {name:'Failed', value:1689 * tfMultiplier},
      {name:'Warning', value:681 * tfMultiplier},
      {name:'Not available', value:36 * tfMultiplier},
      {name:'Passed', value:7253 * tfMultiplier}
    ]
    return (
      <div className="widget card-chart">
        <button className="remove" onClick={handleRemove}>×</button>
        <h4>{widget.name}</h4>
        <Donut data={data} />
        <div className="legend small"><span className="dot red"></span> Failed ({data[0].value}) &nbsp;&nbsp; <span className="dot yellow"></span> Warning ({data[1].value}) &nbsp;&nbsp; <span className="dot gray"></span> Not available ({data[2].value}) &nbsp;&nbsp; <span className="dot green"></span> Passed ({data[3].value})</div>
      </div>
    )
  }

  if(widget.name === 'Image Risk Assessment' || widget.name === 'Image Security Issues'){
    const data = [
      {name:'Critical', value:9 * tfMultiplier},
      {name:'High', value:150 * tfMultiplier},
      {name:'Medium', value:60 * tfMultiplier},
      {name:'Low', value:10 * tfMultiplier}
    ]
    return (
      <div className="widget">
        <button className="remove" onClick={handleRemove}>×</button>
        <h4>{widget.name}</h4>
        <BarMini data={data} />
      </div>
    )
  }

  // Generic placeholder
  return (
    <div className={widget.name === 'Add Widget' ? 'widget add-widget-card' : 'widget'}>
      {widget.name !== 'Add Widget' && <button className="remove" onClick={handleRemove}>×</button>}
      <h4>{widget.name}</h4>
      {widget.text ? <p>{widget.text.split('\n').map((line, i) => <span key={i}>{line}<br/></span>)}</p> : widget.name === 'Add Widget' ? <div className="add-btn">+ Add Widget</div> : <p className="muted">No Graph data available!</p>}
    </div>
  )
}