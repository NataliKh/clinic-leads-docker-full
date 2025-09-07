import React, { useState } from 'react';
import { api } from '../api';
import { auth } from '../auth';
import { useNavigate } from 'react-router-dom';

export default function LoginForm(){
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { token } = await api.login(email.trim(), password);
      auth.set(token);
      nav('/admin');
    } catch (err) {
      setError(err.message || 'Ошибка входа');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={onSubmit} className="card w-full max-w-sm mx-auto">
      <h1 className="text-3xl font-semibold text-center mb-6">Логин</h1>

      <label className="label">Электронная почта</label>
      <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="test@example.com"/>

      <label className="label mt-4">Пароль</label>
      <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="********"/>

      {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
      <button className="btn w-full mt-6" disabled={loading} type="submit">{loading? 'Вход…' : 'Войти'}</button>
    </form>
  );
}
