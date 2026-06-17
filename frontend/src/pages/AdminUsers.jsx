import { useEffect, useState } from 'react';
import api from '../api';
import { validateSignup } from '../validate';

export default function AdminUsers() {
  const [list,setList] = useState([]);
  const [q,setQ] = useState({ name:'',email:'',address:'',role:'',sort:'name',dir:'ASC' });
  const [form,setForm] = useState({ name:'',email:'',password:'',address:'',role:'user' });
  const [err,setErr] = useState('');
  const load = () => api.get('/users',{ params:q }).then(r=>setList(r.data));
  useEffect(()=>{ load(); },[q]);

  const create = async e => {
    e.preventDefault();
    const v = validateSignup(form); if (v) return setErr(v);
    try { await api.post('/users', form); setErr('Created'); load(); }
    catch(e){ setErr(e.response?.data?.message || 'Failed'); }
  };
  const sort = (col) => setQ({ ...q, sort:col, dir: q.dir==='ASC'?'DESC':'ASC' });

  return (
    <div>
      <h2>Users</h2>
      <div className="card">
        <h3>Add User</h3>
        <form onSubmit={create}>
          <input placeholder="Name (20-60)" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
          <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/>
          <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
          <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
            <option value="user">User</option><option value="admin">Admin</option><option value="owner">Owner</option>
          </select>
          <button>Create</button>
          {err && <div className="err">{err}</div>}
        </form>
      </div>

      <div>
        <input placeholder="Filter name" onChange={e=>setQ({...q,name:e.target.value})}/>
        <input placeholder="Filter email" onChange={e=>setQ({...q,email:e.target.value})}/>
        <input placeholder="Filter address" onChange={e=>setQ({...q,address:e.target.value})}/>
        <select onChange={e=>setQ({...q,role:e.target.value})}>
          <option value="">All roles</option><option value="admin">Admin</option><option value="user">User</option><option value="owner">Owner</option>
        </select>
      </div>

      <table>
        <thead><tr>
          <th onClick={()=>sort('name')}>Name</th>
          <th onClick={()=>sort('email')}>Email</th>
          <th>Address</th><th onClick={()=>sort('role')}>Role</th>
        </tr></thead>
        <tbody>{list.map(u=>(
          <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.address}</td><td>{u.role}</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}
