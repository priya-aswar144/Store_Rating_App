import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../auth';
import { validateSignup } from '../validate';

export default function Signup() {
  const [f,setF] = useState({ name:'', email:'', address:'', password:'' });
  const [err,setErr] = useState('');
  const nav = useNavigate(); const { login } = useAuth();
  const submit = async e => {
    e.preventDefault();
    const v = validateSignup(f); if (v) return setErr(v);
    try { const { data } = await api.post('/auth/register', f); login(data.token,data.user); nav('/'); }
    catch(e){ setErr(e.response?.data?.message || 'Failed'); }
  };
  return (
    <div className="card">
      <h2>Sign up</h2>
      <form onSubmit={submit}>
        <input placeholder="Name (20-60 chars)" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/>
        <input placeholder="Email" value={f.email} onChange={e=>setF({...f,email:e.target.value})}/>
        <input placeholder="Address" value={f.address} onChange={e=>setF({...f,address:e.target.value})}/>
        <input type="password" placeholder="Password" value={f.password} onChange={e=>setF({...f,password:e.target.value})}/>
        <button>Sign up</button>
        {err && <div className="err">{err}</div>}
      </form>
      <p>Have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
