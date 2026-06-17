import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../auth';

export default function Login() {
  const [f,setF] = useState({ email:'', password:'' });
  const [err,setErr] = useState('');
  const nav = useNavigate(); const { login } = useAuth();
  const submit = async e => {
    e.preventDefault();
    try { const { data } = await api.post('/auth/login', f); login(data.token, data.user); nav('/'); }
    catch(e){ setErr(e.response?.data?.message || 'Login failed'); }
  };
  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Email" value={f.email} onChange={e=>setF({...f,email:e.target.value})}/>
        <input type="password" placeholder="Password" value={f.password} onChange={e=>setF({...f,password:e.target.value})}/>
        <button>Login</button>
        {err && <div className="err">{err}</div>}
      </form>
      <p>No account? <Link to="/signup">Sign up</Link></p>
    </div>
  );
}
