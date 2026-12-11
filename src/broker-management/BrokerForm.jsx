import React, { useState } from 'react';
import { BROKER_STATUSES } from './validation.js';

const EMPTY = { name: '', email: '', phone: '', licenseNumber: '', status: 'active', commissionRate: '' };

export function BrokerForm({ broker, onSubmit, onCancel }) {
  const [values, setValues] = useState(broker ?? EMPTY);
  const [errors, setErrors] = useState({});

  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = onSubmit(values);
    setErrors(errs);
    if (!Object.keys(errs).length) setValues(EMPTY);
  };

  const field = (name, label, props = {}) => (
    <label>
      {label}
      <input name={name} value={values[name]} onChange={change} aria-invalid={!!errors[name]} {...props} />
      {errors[name] && <span role="alert" className="broker-error">{errors[name]}</span>}
    </label>
  );

  return (
    <form className="broker-form" onSubmit={submit} noValidate>
      <h2>{broker ? 'Edit broker' : 'Add broker'}</h2>
      {field('name', 'Name')}
      {field('email', 'Email', { type: 'email' })}
      {field('phone', 'Phone', { type: 'tel' })}
      {field('licenseNumber', 'License number')}
      {field('commissionRate', 'Commission rate (%)', { type: 'number', min: 0, max: 100, step: '0.1' })}
      <label>
        Status
        <select name="status" value={values.status} onChange={change}>
          {BROKER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>
      <div>
        <button type="submit">{broker ? 'Save changes' : 'Add broker'}</button>
        {broker && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
