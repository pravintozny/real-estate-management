export const BROKER_STATUSES = ['active', 'inactive', 'on-leave'];

/** Returns an object of field -> message; empty when input is valid. */
export function validateBroker(input) {
  const errors = {};
  if (!input.name || !String(input.name).trim()) errors.name = 'Name is required';
  if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(input.email).trim()))
    errors.email = 'A valid email is required';
  if (input.phone && !/^[+\d][\d\s().-]{6,}$/.test(String(input.phone).trim()))
    errors.phone = 'Invalid phone number';
  if (!input.licenseNumber || !String(input.licenseNumber).trim())
    errors.licenseNumber = 'License number is required';
  if (!BROKER_STATUSES.includes(input.status)) errors.status = 'Invalid status';
  const rate = Number(input.commissionRate);
  if (input.commissionRate === '' || input.commissionRate == null || !Number.isFinite(rate) || rate < 0 || rate > 100)
    errors.commissionRate = 'Commission must be between 0 and 100';
  return errors;
}

export function normalizeBroker(input) {
  return {
    name: String(input.name).trim(),
    email: String(input.email).trim().toLowerCase(),
    phone: input.phone ? String(input.phone).trim() : '',
    licenseNumber: String(input.licenseNumber).trim(),
    status: input.status,
    commissionRate: Number(input.commissionRate),
  };
}

export function filterBrokers(brokers, { search = '', status = '' } = {}) {
  const q = search.trim().toLowerCase();
  return brokers.filter(
    (b) =>
      (!status || b.status === status) &&
      (!q || [b.name, b.email, b.licenseNumber].some((v) => v.toLowerCase().includes(q)))
  );
}
