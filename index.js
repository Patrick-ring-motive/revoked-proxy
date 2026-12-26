const describeRevoked = (v) => {
  if (typeof v !== 'function') return 'object';
  try {
    new(new Proxy(v, {
      construct: () => ({})
    }))();
    return 'constructor';
  } catch {
    return 'function';
  }
};

const safeString = (v) => {
  try {
    Array.isArray(v); // throws if revoked
  } catch {
    return `[revoked proxy: ${describeRevoked(v)}]`;
  }
  try {
    return String(v);
  } catch {
    return `[unprintable ${typeof v}]`;
  }
};
