import React, { useState } from 'react';
import { api } from '../api';

const phoneMask = (v) => {
  const digits = v.replace(/\D/g, '');
  let out = '+';
  for (let i=0;i<digits.length;i++) out += digits[i];
  return out.slice(0, 16);
};

export default function LeadForm(){
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [problem, setProblem] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!fullName || fullName.trim().length < 3) e.fullName = 'Укажите ФИО (минимум 3 символа)';
    if (!phone || !/^\+?\d[\d\s\-()]{8,}$/.test(phone)) e.phone = 'Введите телефон в формате +7...';
    if (problem.length > 2000) e.problem = 'До 2000 символов';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true); setSuccess(false);
    try {
      await api.createLead({ fullName: fullName.trim(), phone: phone.trim(), problem: problem.trim() });
      setSuccess(true);
      setFullName(''); setPhone(''); setProblem('');
    } catch (err) {
      setErrors({ form: err.message || 'Ошибка отправки' });
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={onSubmit} className="card w-full max-w-xl mx-auto">
      <h1 className="text-3xl font-semibold text-center mb-6">Запись к врачу</h1>

      <label className="label">ФИО</label>
      <input className="input" value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Иванов Иван Иванович"/>
      {errors.fullName && <p className="text-sm text-red-600 mt-1">{errors.fullName}</p>}

      <label className="label mt-4">Номер телефона</label>
      <input className="input" value={phone} onChange={e=>setPhone(phoneMask(e.target.value))} placeholder="+7 900 000-00-00"/>
      {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone}</p>}

      <label className="label mt-4">Опишите вашу проблему (необязательно)</label>
      <textarea className="input min-h-[120px]" value={problem} onChange={e=>setProblem(e.target.value)} />
      {errors.problem && <p className="text-sm text-red-600 mt-1">{errors.problem}</p>}

      {errors.form && <p className="text-sm text-red-600 mt-3">{errors.form}</p>}
      {success && <p className="text-sm text-green-600 mt-3">Заявка отправлена! Мы свяжемся с вами.</p>}

      <button className="btn w-full mt-6" disabled={loading} type="submit">{loading? 'Отправка…' : 'Отправить'}</button>
    </form>
  );
}
