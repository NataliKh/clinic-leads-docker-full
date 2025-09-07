import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import { auth } from '../auth';
import LeadsTable from '../components/LeadsTable.jsx';
import { useNavigate } from 'react-router-dom';

export default function AdminPage(){
  const nav = useNavigate();
  const token = auth.get();
  const [state, setState] = useState({ items: [], total: 0, page: 1, pages: 1, limit: 10 });
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('createdAt');
  const [order, setOrder] = useState('desc');
  const [q, setQ] = useState('');

  const query = useMemo(()=>({ page, limit: 10, sort, order, q }), [page, sort, order, q]);

  const load = async () => {
    try {
      const res = await api.getLeads(query, token);
      setState(res);
    } catch (e) {
      if (e.message === 'Unauthorized') {
        auth.clear(); nav('/login');
      }
    }
  };

  useEffect(()=>{ load(); /* eslint-disable-next-line */ }, [query.page, query.sort, query.order, query.q]);

  const onSort = (field) => {
    if (field===sort) setOrder(order==='asc'?'desc':'asc');
    else { setSort(field); setOrder('asc'); }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Заявки с формы</h1>
          <button className="btn" onClick={()=>{ auth.clear(); nav('/login'); }}>Выйти</button>
        </div>
        <LeadsTable data={state} page={page} pages={state.pages} onPage={setPage} sort={sort} order={order} onSort={onSort} q={q} onSearch={setQ} />
      </div>
    </div>
  );
}
