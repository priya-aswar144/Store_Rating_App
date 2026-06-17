import { useEffect, useState } from 'react';
import api from '../api';

export default function AdminStores() {
  const [list,setList] = useState([]);
  const [q,setQ] = useState({ name:'',address:'',sort:'name',dir:'ASC' });
  const [form,setForm] = useState({ name:'',email:'',address:'',ownerId:'' });
  const [msg,setMsg] = useState('');
  const load = () => api.get('/stores',{ params:q }).then(r=>setList(r.data));
  useEffect(()=>{ load(); },[q]);

  const create = async e => {
    e.preventDefault();
    try {
      const payload = { ...form, ownerId: form.ownerId ? Number(form.ownerId) : undefined };
      await api.post('/stores', payload); setMsg('Created'); load();
    } catch(e){ setMsg(e.response?.data?.message || 'Failed'); }
  };
  const sort = col => setQ({ ...q, sort:col, dir: q.dir==='ASC'?'DESC':'ASC' });

  return (
    <div>
      <h2>Stores</h2>
      <div className="card">
        <h3>Add Store</h3>
        <form onSubmit={create}>
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
          <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/>
          <input placeholder="Owner User ID (optional)" value={form.ownerId} onChange={e=>setForm({...form,ownerId:e.target.value})}/>
          <button>Create</button>
          {msg && <div className="err">{msg}</div>}
        </form>
      </div>
      <div>
        <input placeholder="Filter name" onChange={e=>setQ({...q,name:e.target.value})}/>
        <input placeholder="Filter address" onChange={e=>setQ({...q,address:e.target.value})}/>
      </div>
      <table>
        <thead><tr>
          <th onClick={()=>sort('name')}>Name</th>
          <th onClick={()=>sort('email')}>Email</th>
          <th>Address</th><th>Rating</th>
        </tr></thead>
        <tbody>{list.map(s=>(
          <tr key={s.id}><td>{s.name}</td><td>{s.email}</td><td>{s.address}</td><td>{Number(s.avg).toFixed(2)}</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}
