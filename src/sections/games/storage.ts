// High scores live in localStorage; every access is guarded (private mode, blocked storage).
export const readBest = (key: string, fallback = 0) => {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : Number(v);
  } catch {
    return fallback;
  }
};

export const saveBest = (key: string, value: number) => {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    /* storage blocked */
  }
};
