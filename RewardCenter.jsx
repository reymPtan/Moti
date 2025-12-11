import React from 'react'
import { saveState } from '../services/storage'

const demoCatalog = [
  {id:'theme_galaxy', title:'Galaxy Theme', desc:'Cosmic UI', cost:100},
  {id:'small_box', title:'Small Box', desc:'Random small reward', cost:0}
]

export default function RewardCenter({state,setState}){
  const claim = async (r) => {
    if(r.cost && state.xp < r.cost){ alert('Not enough XP') ; return }
    const newState = {...state}
    if(r.cost) newState.xp -= r.cost
    newState.rewards.inventory.push({id:r.id, meta:r})
    newState.rewards.claimed.push({id:r.id, date:new Date().toISOString()})
    setState(newState)
    await saveState(newState)
    alert('Claimed: ' + r.title)
  }
  return <div>
    <div style={{display:'flex',flexDirection:'column',gap:8}}>
      {demoCatalog.map(r=> (
        <div key={r.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:8,borderRadius:8,background:'#f8fafc'}}>
          <div><strong>{r.title}</strong><div style={{fontSize:12,color:'#6B7280'}}>{r.desc}</div></div>
          <div><button onClick={()=>claim(r)} style={{background:'#7C3AED',color:'#fff',border:'none',padding:'8px 10px',borderRadius:8}}>Claim{r.cost?(' - '+r.cost+' XP'):''}</button></div>
        </div>
      ))}
    </div>
    <div style={{marginTop:12}}>
      <h4>Inventory</h4>
      {state.rewards.inventory.length===0 ? <div className="small" style={{color:'#6B7280'}}>Empty</div> : state.rewards.inventory.map(it=> <div key={it.id} style={{padding:6,background:'#fff',border:'1px solid #f3f4f6',borderRadius:6,marginBottom:6}}>{it.meta.title}</div>)}
    </div>
  </div>
}
