import { useEffect, useState } from 'react';
import api from '../api';
export default function AdminDashboard() {
  const [s,setS] = useState({ users:0, stores:0, ratings:0 });
  useEffect(()=>{ api.get('/users/stats').then(r=>setS(r.data)); },[]);
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="stat"><b>{s.users}</b>Users</div>
      <div className="stat"><b>{s.stores}</b>Stores</div>
      <div className="stat"><b>{s.ratings}</b>Ratings</div>
    </div>
  );
}
