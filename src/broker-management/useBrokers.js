import { useCallback, useEffect, useState } from 'react';
import { normalizeBroker, validateBroker } from './validation.js';

const KEY = 'brokers';

function load() {
  try {
    return JSON.parse(window.localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

/** Broker state with localStorage persistence. save() returns an errors object ({} on success). */
export function useBrokers() {
  const [brokers, setBrokers] = useState(load);

  useEffect(() => {
    window.localStorage.setItem(KEY, JSON.stringify(brokers));
  }, [brokers]);

  const save = useCallback((input, id = null) => {
    const errors = validateBroker(input);
    if (Object.keys(errors).length) return errors;
    const data = normalizeBroker(input);
    setBrokers((list) =>
      id == null
        ? [...list, { ...data, id: list.reduce((m, b) => Math.max(m, b.id), 0) + 1 }]
        : list.map((b) => (b.id === id ? { ...b, ...data } : b))
    );
    return {};
  }, []);

  const remove = useCallback((id) => setBrokers((list) => list.filter((b) => b.id !== id)), []);

  return { brokers, save, remove };
}
