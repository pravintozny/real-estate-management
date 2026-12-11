import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBroker, normalizeBroker, filterBrokers } from '../src/broker-management/validation.js';

const valid = { name: ' Jane ', email: 'Jane@Example.com', phone: '+1 555 123 4567', licenseNumber: 'L-1', status: 'active', commissionRate: '2.5' };

test('accepts valid broker', () => assert.deepEqual(validateBroker(valid), {}));

test('rejects invalid fields', () => {
  const errs = validateBroker({ name: '', email: 'x', phone: 'abc', licenseNumber: '', status: 'bad', commissionRate: '101' });
  assert.deepEqual(Object.keys(errs).sort(), ['commissionRate', 'email', 'licenseNumber', 'name', 'phone', 'status']);
});

test('normalizes input', () => {
  const b = normalizeBroker(valid);
  assert.equal(b.name, 'Jane');
  assert.equal(b.email, 'jane@example.com');
  assert.equal(b.commissionRate, 2.5);
});

test('filters by search and status', () => {
  const list = [
    { name: 'Jane', email: 'j@x.com', licenseNumber: 'A1', status: 'active' },
    { name: 'Bob', email: 'b@x.com', licenseNumber: 'B2', status: 'inactive' },
  ];
  assert.equal(filterBrokers(list, { search: 'jan' }).length, 1);
  assert.equal(filterBrokers(list, { status: 'inactive' })[0].name, 'Bob');
});
