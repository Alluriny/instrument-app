import { useState, useEffect } from 'react';
import UsersList from './components/UsersList';
import AddUserForm from './components/AddUserForm';
import Login from './components/Login';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [username, setUsername] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('list');
  const [refreshUsers, setRefreshUsers] = useState(0);
  const [lastViewed, setLastViewed] = useState(null);

  // Проверка сессии при загрузке
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('http://localhost:8000/backend/check-auth.php', {
          credentials: 'include'
        });
        const data = await response.json();
        
        if (data.isAuthenticated) {
          setIsAuthenticated(true);
          setUserRole(data.role);
          setUsername(data.username);
        }
      } catch (err) {
        console.error('Ошибка проверки авторизации:', err);
      } finally {
        setLoading(false);
      }
    };
    
    checkAuth();
  }, []);

  // Загрузка последнего просмотренного из LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('lastViewedEmployee');
    if (saved) {
      setLastViewed(JSON.parse(saved));
    }
  }, []);

  const handleLogin = (authData) => {
    setIsAuthenticated(true);
    setUserRole(authData.role);
    setUsername(authData.username);
  };

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:8000/backend/logout.php', {
        method: 'POST',
        credentials: 'include'
      });
      setIsAuthenticated(false);
      setUserRole(null);
      setUsername(null);
    } catch (err) {
      setIsAuthenticated(false);
      setUserRole(null);
      setUsername(null);
    }
  };

  const handleUserAdded = () => {
    setRefreshUsers(prev => prev + 1);
    setActiveTab('list');
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Загрузка...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      <div className="header">
        <div className="user-info">
          <span> {username}</span>
          <span className={`role-badge ${userRole}`}>
            {userRole === 'admin' ? ' Администратор' : ' Гость'}
          </span>
          <button className="logout-btn" onClick={handleLogout}>
             Выйти
          </button>
        </div>
      </div>

      {/* Блок последнего просмотренного сотрудника */}
      {lastViewed && (
        <div className="last-viewed">
           Последний просмотренный сотрудник: <strong>{lastViewed.name}</strong>
          <span style={{ fontSize: '12px', color: '#666', marginLeft: '10px' }}>
            ({lastViewed.time})
          </span>
          <button 
            onClick={() => {
              localStorage.removeItem('lastViewedEmployee');
              setLastViewed(null);
            }}
            style={{
              marginLeft: '15px',
              padding: '2px 10px',
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '15px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            ✖
          </button>
        </div>
      )}

      <div className="nav-buttons">
        <button 
          className={activeTab === 'list' ? 'active' : ''} 
          onClick={() => setActiveTab('list')}
        >
           Все сотрудники
        </button>
        <button 
          className={activeTab === 'add' ? 'active' : ''} 
          onClick={() => setActiveTab('add')}
          disabled={userRole !== 'admin'}
          style={userRole !== 'admin' ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
        >
           Добавить сотрудника
          {userRole !== 'admin' && <span style={{ fontSize: '10px', display: 'block' }}>(только админ)</span>}
        </button>
      </div>

      {activeTab === 'list' ? (
        <UsersList refreshTrigger={refreshUsers} userRole={userRole} />
      ) : (
        <AddUserForm onUserAdded={handleUserAdded} role={userRole} />
      )}
    </div>
  );
}

export default App;