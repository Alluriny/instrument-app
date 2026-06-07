import { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new URLSearchParams();
      formData.append('login', login);
      formData.append('password', password);

      console.log('Отправка запроса...');

      const response = await fetch('http://localhost:8000/backend/login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData,
        credentials: 'include'
      });

      console.log('Статус ответа:', response.status);

      // Пытаемся получить JSON
      let data;
      try {
        data = await response.json();
        console.log('Данные ответа:', data);
      } catch (jsonError) {
        console.error('Ошибка парсинга JSON:', jsonError);
        setError('Ошибка сервера');
        setLoading(false);
        return;
      }

      if (response.ok && data.success) {
        console.log('Вход успешен!');
        onLogin({ isAuthenticated: true, role: data.role, username: data.username });
      } else {
        setError(data.error || 'Неверный логин или пароль');
      }
    } catch (err) {
      console.error('Ошибка сети:', err);
      setError('Ошибка соединения с сервером');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1> Авторизация</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Логин"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
            autoFocus
          />
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Вход...' : 'Войти'}
          </button>
          {error && <div className="error">{error}</div>}
        </form>
        <div className="info">
          <strong>Тестовые данные:</strong><br />
           Админ: admin - 123<br />
           Гость: guest - 321
        </div>
      </div>
    </div>
  );
}

export default Login;