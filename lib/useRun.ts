import { useState } from 'react';

/** Runs a store action and keeps the error message (if any) so a screen can show it. */
export function useRun() {
  const [error, setError] = useState('');
  const run = async (p: Promise<string | null>) => {
    setError('');
    const e = await p;
    if (e) setError(e);
  };
  return { error, run };
}
