import React from 'react'
import { saveState, pushAction } from '../services/storage'

export default function Habits({state,setState}){
  const toggle = async (id) => {
    // update local state: mark today's done in history
    const key = new Date().getFullYear() + '-' + String(new Date().getMonth()+1).padStart(2,'0') + '-' + String(new Date().getDate()).padStart(2,'0')
    const history = {...state.history}
    if(!history[key]) history[key] = {habits:[],mood:null,notes:null}
    const idx = history[key].habits.indexOf(id)
    const habit = state.habits.find(h=>h.id===id)
    if(idx===-1){ history[key].habits.push(id); state.xp += habit.xp; habit.streak = (habit.streak||0)+1 }
    else { history[key].habits.splice(idx,1); state.xp = Math.max(0, state.xp - habit.xp); habit.streak = Math.max(0, (habit.streak||0)-1) }
    const newState = {...state, history, habits:state.habits.map(h=> h.id===id ? habit : h), xp:state.xp}
    setState(newState)
    await saveState(newState)
    await pushAction({type:'toggle_habit', habitId:id, date:key})
  }
  return <div>
    {state.habits.map(h=> (
      <div key={h.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:10,borderRadius:8,marginBottom:8,background:'#f8fafc'}}>
        <div><strong>{h.emoji} {h.name}</strong><div style={{fontSize:12,color:'#6B7280'}}>Streak: {h.streak}</div></div>
        <div><button className="btn" onClick={()=>toggle(h.id)} style={{background:'#7C3AED',color:'#fff',border:'none',padding:'8px 10px',borderRadius:8}}>Toggle</button></div>
      </div>
    ))}
  </div>
}
