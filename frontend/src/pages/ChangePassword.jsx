import { useState } from 'react';
import api from '../api';
import { pwRegex } from '../validate';

export default function ChangePassword() {
  const [pw,setPw] = useState(''); const [msg,setMsg] = useState('');
  const submit = async e => {
    e.preventDefault();
    if (!pwRegex.test(pw)) return setMsg('Password 8-16, 1 uppercase, 1 special');
    try { await api.put('/auth/password', { newPassword: pw }); setMsg('Updated!'); setPw(''); }
    catch{ setMsg('Failed'); }
  };
  return (
    <div className="card"><h2>Change Password</h2>
      <form onSubmit={submit}>
        <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="New password"/>
        <button>Update</button>
        {msg && <div className="err">{msg}</div>}
      </form>
    </div>
  );
}
