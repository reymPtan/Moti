import React, { useEffect, useState } from 'react'
import { loadState, saveState, pushAction, getQueue } from './services/storage'
import Calendar from './components/Calendar'
import Habits from './components/Habits'
import RewardCenter from './components/RewardCenter'

export default function App(){
  const [state, setState] = useState(null)
  useEffect(()=>{
    (async ()=>{
      const s = await loadState()
      if(s){ setState(s) }
      else {
        // initial seed state
        const seed = {
          user: { id: 'local-user', name: 'You', prefs: { tone: 'hybrid' } },
          habits: [
            {id:1,name:'Study',emoji:'✏',xp:10,streak:2,priority:0.8},
            {id:2,name:'Drink water',emoji:'💧',xp:5,streak:1,priority:0.6},
            {id:3,name:'Read',emoji:'📕',xp:6,streak:0,priority:0.5}
          ],
          history: {},
          rewards: { inventory: [], available: [], claimed: [] },
          xp: 120, level:1, mood: null, reflections: []
        }
        setState(seed)
        await saveState(seed)
      }
    })()
  },[])

  useEffect(()=>{ if(state) saveState(state) },[state])

  if(!state) return <div style={{padding:20}}>Loading...</div>

  return (
    <div style={{fontFamily:'Inter, Arial, sans-serif',padding:14,background:'#FEFCE8',minHeight:'100vh'}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <h1 style={{margin:0}}>MOTI — Starter App</h1>
          <div style={{color:'#6B7280'}}>Offline-first PWA • Hybrid smart demo</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontWeight:700}}>Hello, {state.user.name}</div>
          <div style={{fontSize:12,color:'#6B7280'}}>XP: {state.xp} • Level {state.level}</div>
        </div>
      </header>

      <main style={{display:'grid',gridTemplateColumns:'320px 1fr 320px',gap:12,marginTop:12}}>
        <aside style={{background:'#fff',padding:12,borderRadius:12}}>
          <h3>Calendar</h3>
          <Calendar state={state} setState={setState} />
        </aside>
        <section style={{background:'#fff',padding:12,borderRadius:12}}>
          <h3>Today's Checklist</h3>
          <Habits state={state} setState={setState} />
        </section>
        <aside style={{background:'#fff',padding:12,borderRadius:12}}>
          <h3>Rewards</h3>
          <RewardCenter state={state} setState={setState} />
        </aside>
      </main>
    </div>
  )
}
