import localforage from 'localforage';

localforage.config({ name: 'moti', storeName: 'moti_store' });
const KEY = 'state_v1';
const QUEUE = 'action_queue';

export async function saveState(state){ await localforage.setItem(KEY, state); }
export async function loadState(){ return (await localforage.getItem(KEY)) || null; }

export async function pushAction(action){
  const q = (await localforage.getItem(QUEUE)) || [];
  q.push({...action, ts: Date.now()});
  await localforage.setItem(QUEUE, q);
}
export async function getQueue(){ return (await localforage.getItem(QUEUE)) || []; }
export async function popQueue(){ const q = (await localforage.getItem(QUEUE)) || []; if(q.length===0) return null; q.shift(); await localforage.setItem(QUEUE,q); }
