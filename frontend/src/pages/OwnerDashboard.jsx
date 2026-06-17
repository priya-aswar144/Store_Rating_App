import { useEffect, useState } from 'react';
import api from '../api';
export default function OwnerDashboard() {
  const [d,setD] = useState(null); const [err,setErr] = useState('');
  useEffect(()=>{
    api.get('/stores/owner/dashboard').then(r=>setD(r.data)).catch(e=>setErr(e.response?.data?.message||'Error'));
  },[]);
  if (err) return <div className="err">{err}</div>;
  if (!d) return <p>Loading...</p>;
  return (
    <div>
      <h2>{d.store.name}</h2>
      <div className="stat"><b>{d.average.toFixed(2)}</b>Average Rating</div>
      <h3>Users who rated</h3>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Rating</th></tr></thead>
        <tbody>{d.raters.map((r,i)=>(
          <tr key={i}><td>{r.name}</td><td>{r.email}</td><td>{r.rating}</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}
