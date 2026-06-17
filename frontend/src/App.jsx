import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminStores from './pages/AdminStores';
import UserStores from './pages/UserStores';
import OwnerDashboard from './pages/OwnerDashboard';
import ChangePassword from './pages/ChangePassword';

function Nav() {
  const { user, logout } = useAuth();
  if (!user) return null;
  return (
    <nav>
      <b>Store Ratings</b>
      {user.role==='admin' && <><Link to="/admin">Dashboard</Link><Link to="/admin/users">Users</Link><Link to="/admin/stores">Stores</Link></>}
      {user.role==='user' && <Link to="/stores">Stores</Link>}
      {user.role==='owner' && <Link to="/owner">My Store</Link>}
      <Link to="/password">Change Password</Link>
      <span style={{marginLeft:'auto'}}>{user.name} ({user.role})</span>
      <button onClick={logout}>Logout</button>
    </nav>
  );
}

function Protected({ children, roles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login"/>;
  if (roles && !roles.includes(user.role)) return <Navigate to="/"/>;
  return children;
}

function Home() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login"/>;
  return <Navigate to={user.role==='admin'?'/admin':user.role==='owner'?'/owner':'/stores'}/>;
}

export default function App() {
  return (
    <AuthProvider>
      <Nav/>
      <div className="container">
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/admin" element={<Protected roles={['admin']}><AdminDashboard/></Protected>}/>
        <Route path="/admin/users" element={<Protected roles={['admin']}><AdminUsers/></Protected>}/>
        <Route path="/admin/stores" element={<Protected roles={['admin']}><AdminStores/></Protected>}/>
        <Route path="/stores" element={<Protected roles={['user']}><UserStores/></Protected>}/>
        <Route path="/owner" element={<Protected roles={['owner']}><OwnerDashboard/></Protected>}/>
        <Route path="/password" element={<Protected><ChangePassword/></Protected>}/>
        <Route path="/" element={<Home/>}/>
      </Routes>
      </div>
    </AuthProvider>
  );
}
