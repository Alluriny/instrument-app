import { useEffect, useState } from 'react';
import './UsersList.css';

function UsersList({ refreshTrigger, userRole }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/backend/api.php?route=users', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Ошибка загрузки');
      const data = await response.json();
      
      if (Array.isArray(data)) {
        setUsers(data);
      } else {
        setUsers([]);
      }
      setError('');
    } catch (err) {
      console.error('Ошибка загрузки:', err);
      setError('Не удалось загрузить список сотрудников');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id, name) => {
    if (!window.confirm(`Вы уверены, что хотите удалить сотрудника "${name}"?`)) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:8000/backend/api.php?route=users/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Ошибка удаления');
      }
      
      loadUsers();
      
    } catch (err) {
      alert('Ошибка удаления: ' + err.message);
    }
  };

  // Открыть карточку сотрудника
  const openUserCard = async (id) => {
    try {
      const response = await fetch(`http://localhost:8000/backend/api.php?route=users/${id}`, {
        credentials: 'include'
      });
      const user = await response.json();
      setSelectedUser(user);
      
      // Сохраняем в LocalStorage
      localStorage.setItem('lastViewedEmployee', JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        time: new Date().toLocaleString()
      }));
      
    } catch (err) {
      alert('Ошибка загрузки карточки');
    }
  };

  // Закрыть карточку
  const closeUserCard = () => {
    setSelectedUser(null);
  };

  useEffect(() => {
    loadUsers();
  }, [refreshTrigger]);

  const isAdmin = userRole === 'admin';

  if (loading) {
    return <div className="loading"> Загрузка </div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!users || !Array.isArray(users) || users.length === 0) {
    return (
      <div className="users-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2> Список сотрудников</h2>
          <button 
            onClick={loadUsers} 
            style={{
              padding: '8px 20px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
             Обновить
          </button>
        </div>
        <div className="empty"> Нет сотрудников.</div>
      </div>
    );
  }

  return (
    <div className="users-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2> Список сотрудников ({users.length})</h2>
        <button 
          onClick={loadUsers} 
          style={{
            padding: '8px 20px',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
           Обновить
        </button>
      </div>
      
      <ul className="users-list">
        {users.map((user) => (
          <li 
            key={user.id} 
            className="user-item"
            onClick={() => openUserCard(user.id)}
            style={{ cursor: 'pointer' }}
          >
            <div className="user-header">
              <strong>{user.name}</strong>
              {isAdmin && (
                <button 
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteUser(user.id, user.name);
                  }}
                >
                   Удалить
                </button>
              )}
            </div>
            <div className="user-info">
              <span> {user.email}</span>
              <span> {user.phone}</span>
              <span> {user.position || 'Не указана'}</span>
              <span> {user.department || 'Не указан'}</span>
            </div>
          </li>
        ))}
      </ul>

      {selectedUser && (
        <div className="modal-overlay" onClick={closeUserCard}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeUserCard}>✖</button>
            <h2> Карточка сотрудника</h2>
            <div className="user-card">
              <p><strong>ФИО:</strong> {selectedUser.name}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Телефон:</strong> {selectedUser.phone}</p>
              <p><strong>Адрес:</strong> {selectedUser.address}</p>
              <p><strong>Должность:</strong> {selectedUser.position || 'Не указана'}</p>
              <p><strong>Отдел:</strong> {selectedUser.department || 'Не указан'}</p>
              <p><strong>Возраст:</strong> {selectedUser.age ? selectedUser.age + ' лет' : 'Не указан'}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsersList;