import { useState } from 'react';
import './AddUserForm.css';

function AddUserForm({ onUserAdded, role }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [position, setPosition] = useState('');
  const [department, setDepartment] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isAdmin = role === 'admin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8000/backend/api.php?route=users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          address: address.trim(),
          position: position.trim(),
          department: department.trim(),
          age: age ? parseInt(age) : null
        }),
        credentials: 'include'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Ошибка добавления');
      }

      setName('');
      setEmail('');
      setPhone('');
      setAddress('');
      setPosition('');
      setDepartment('');
      setAge('');
      onUserAdded();
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-user-form">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="ФИО *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={!isAdmin}
          required
        />
        <input
          type="email"
          placeholder="Email *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={!isAdmin}
          required
        />
        <input
          type="tel"
          placeholder="Телефон *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          disabled={!isAdmin}
          required
        />
        <input
          type="text"
          placeholder="Адрес *"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          disabled={!isAdmin}
          required
        />
        <input
          type="text"
          placeholder="Должность"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          disabled={!isAdmin}
        />
        <input
          type="text"
          placeholder="Отдел"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          disabled={!isAdmin}
        />
        <input
          type="number"
          placeholder="Возраст"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          disabled={!isAdmin}
        />
        <button type="submit" disabled={!isAdmin || loading}>
          {loading ? 'Добавление...' : ' Добавить сотрудника'}
        </button>
        {error && <div className="form-error">{error}</div>}
      </form>
    </div>
  );
}

export default AddUserForm;