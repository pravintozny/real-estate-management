import React, { useMemo, useState } from 'react';
import { BrokerForm } from './BrokerForm.jsx';
import { useBrokers } from './useBrokers.js';
import { BROKER_STATUSES, filterBrokers } from './validation.js';
import './broker-management.css';

/** Real estate broker management: list, search/filter, add, edit, delete. */
export function BrokerManagement() {
  const { brokers, save, remove } = useBrokers();
  const [filters, setFilters] = useState({ search: '', status: '' });
  const [editing, setEditing] = useState(null);

  const visible = useMemo(() => filterBrokers(brokers, filters), [brokers, filters]);
  const setFilter = (e) => setFilters((f) => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <section className="broker-management">
      <h1>Brokers</h1>
      <p>{brokers.length} total · {brokers.filter((b) => b.status === 'active').length} active</p>

      <BrokerForm
        key={editing?.id ?? 'new'}
        broker={editing}
        onSubmit={(values) => {
          const errs = save(values, editing?.id ?? null);
          if (!Object.keys(errs).length) setEditing(null);
          return errs;
        }}
        onCancel={() => setEditing(null)}
      />

      <div className="broker-filters">
        <input name="search" placeholder="Search name, email, license" value={filters.search} onChange={setFilter} />
        <select name="status" value={filters.status} onChange={setFilter} aria-label="Filter by status">
          <option value="">All statuses</option>
          {BROKER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {visible.length === 0 ? (
        <p>No brokers found.</p>
      ) : (
        <table className="broker-table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Phone</th><th>License</th><th>Commission</th><th>Status</th><th /></tr>
          </thead>
          <tbody>
            {visible.map((b) => (
              <tr key={b.id}>
                <td>{b.name}</td>
                <td>{b.email}</td>
                <td>{b.phone}</td>
                <td>{b.licenseNumber}</td>
                <td>{b.commissionRate}%</td>
                <td><span className={`broker-badge broker-${b.status}`}>{b.status}</span></td>
                <td>
                  <button onClick={() => setEditing(b)}>Edit</button>
                  <button onClick={() => window.confirm(`Delete ${b.name}?`) && remove(b.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
