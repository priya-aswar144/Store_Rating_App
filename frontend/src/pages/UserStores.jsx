import { useEffect, useState } from 'react';
import api from '../api';

export default function UserStores() {
  const [list,setList] = useState([]);
  const [q,setQ] = useState({ name:'',address:'' });
  const load = () => api.get('/stores',{ params:q }).then(r=>setList(r.data));
  useEffect(()=>{ load(); },[q]);

  const rate = async (storeId, rating) => {
    await api.post('/ratings', { storeId, rating });
    load();
  };

  return (
    <div>
      <h2>Stores</h2>
      <input placeholder="Search name" onChange={e=>setQ({...q,name:e.target.value})}/>
      <input placeholder="Search address" onChange={e=>setQ({...q,address:e.target.value})}/>
      <table>
        <thead><tr><th>Name</th><th>Address</th><th>Overall</th><th>My Rating</th><th>Rate</th></tr></thead>
        <tbody>{list.map(s=>(
          <tr key={s.id}>
            <td>{s.name}</td><td>{s.address}</td>
            <td>{Number(s.avg).toFixed(2)}</td>
            <td>{s.myRating ?? '-'}</td>
            <td>
              {[1,2,3,4,5].map(n=>(
                <button key={n} onClick={()=>rate(s.id,n)} style={{padding:'4px 8px',margin:2}}>{n}</button>
              ))}
            </td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
