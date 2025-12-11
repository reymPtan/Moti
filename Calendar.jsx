import React from 'react'

export default function Calendar({state,setState}){
  const days = 30
  const openDay = (d) => {
    const key = new Date().getFullYear() + '-' + String(new Date().getMonth()+1).padStart(2,'0') + '-' + String(d).padStart(2,'0')
    const rec = state.history[key] || {habits:[], mood:null, notes:null}
    alert('Date: ' + key + '\nHabits: ' + (rec.habits.join(',') || 'none') + '\nMood: ' + (rec.mood || '—'))
  }
  const squares = []
  for(let d=1; d<=days; d++){
    squares.push(<div key={d} onClick={()=>openDay(d)} style={{width:36,height:36,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:8,border:'1px solid #f3f4f6',cursor:'pointer'}}>{d}</div>)
  }
  return <div style={{display:'flex',flexWrap:'wrap',gap:6}}>{squares}</div>
}
