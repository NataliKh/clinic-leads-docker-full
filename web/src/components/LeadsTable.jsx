import React from 'react';

export default function LeadsTable({ data, page, pages, onPage, sort, order, onSort, q, onSearch }){
  const Th = ({ field, children }) => (
    <th className="px-3 py-2 border-b cursor-pointer select-none" onClick={()=>onSort(field)}>
      <span className="inline-flex items-center gap-1">{children}{sort===field? (order==='asc'?'▲':'▼'):''}</span>
    </th>
  );

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-4">
        <input className="input" placeholder="Поиск…" value={q} onChange={e=>onSearch(e.target.value)} />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <Th field="createdAt">Дата отправки</Th>
              <Th field="fullName">ФИО</Th>
              <Th field="phone">Телефон</Th>
              <th className="px-3 py-2 border-b">Проблема</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map(row=> (
              <tr key={row._id} className="odd:bg-white even:bg-gray-50">
                <td className="px-3 py-2 border-b whitespace-nowrap">{new Date(row.createdAt).toLocaleString()}</td>
                <td className="px-3 py-2 border-b">{row.fullName}</td>
                <td className="px-3 py-2 border-b whitespace-nowrap">{row.phone}</td>
                <td className="px-3 py-2 border-b">{row.problem}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between mt-4">
        <p>Стр. {page} из {pages} (всего {data.total})</p>
        <div className="flex gap-2">
          <button className="btn" disabled={page<=1} onClick={()=>onPage(page-1)}>Назад</button>
          <button className="btn" disabled={page>=pages} onClick={()=>onPage(page+1)}>Вперед</button>
        </div>
      </div>
    </div>
  );
}
