import { useState, useEffect } from 'react';

/**
 * Debounce a value — useful for search inputs.
 * @param {*} value  – the rapidly changing value
 * @param {number} delay – ms to wait (default 400)
 */
const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
};

export default useDebounce;
