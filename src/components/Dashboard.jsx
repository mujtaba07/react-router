import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import './Dashboard.css';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { userContext } from '../App'
const Dashboard = () => {

  let usercontextData = useContext(userContext);
  console.log("usercontextData in dashboard:", usercontextData);

  let navigate = useNavigate();


  return (
    <div className="dashboard">
      
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">{usercontextData.appName}</h2>
        <nav>
          <ul>
            <li><Link to="/" onClick={()=> navigate('/')}>🏠 Home</Link></li>
            <li><Link to="/dashboard/profile" onClick={()=> navigate('/dashboard/profile')}>👤 Profile</Link></li>
            <li><Link to="/dashboard/setting" onClick={()=> navigate('/dashboard/setting')}>⚙️ Settings</Link></li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main">
        <header className="header">
          <h1>Dashboard</h1>
          <div className="user-info">
            {/* <img 
              src="https://via.placeholder.com/40" 
              alt="User avatar" 
              className="avatar"
            /> */}
            <span className="username">{usercontextData.name}</span>
          </div>
        </header>

        <section className="content">
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;