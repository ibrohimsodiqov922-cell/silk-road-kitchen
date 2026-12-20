import { emptyHistory, type History, type Result } from './bookings.ts';

type Storage = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};
type Snapshot = {
  state: 'loading' | 'ready' | 'error';
  history: History;
  saving: boolean;
};

const key = 'silk-road-kitchen/v1';

function decode(raw: string | null): History {
  if (raw === null) return emptyHistory();
  const data = JSON.parse(raw);
  if (data?.version !== 1 || !Array.isArray(data.bookings) || !Array.isArray(data.tickets)) {
    throw new Error('Unexpected history format');
  }
  return data;
}

// The entire app shares one writer. Publish a change only after storage accepts it.
export function createStore(storage: Storage) {
  let snapshot: Snapshot = { state: 'loading', history: emptyHistory(), saving: false };
  const listeners = new Set<() => void>();
  function publish(value: Snapshot) {
    snapshot = value;
    listeners.forEach(listener => listener());
  }

  let reading = false;
  async function load() {
    if (reading || snapshot.state === 'ready') return;
    reading = true;
    publish({ ...snapshot, state: 'loading' });
    try {
      const history = decode(await storage.getItem(key));
      publish({ state: 'ready', history, saving: false });
    } catch {
      publish({ ...snapshot, state: 'error' });
    } finally {
      reading = false;
    }
  }

  async function save(change: (current: History) => Result): Promise<Result> {
    if (snapshot.state !== 'ready' || snapshot.saving) {
      return { kind: 'invalid', message: 'Please wait until your bookings are ready.' };
    }
    const result = change(snapshot.history);
    if (result.kind !== 'saved') return result;
    publish({ ...snapshot, saving: true });
    try {
      await storage.setItem(key, JSON.stringify(result.history));
      publish({ state: 'ready', history: result.history, saving: false });
      return result;
    } catch {
      publish({ ...snapshot, saving: false });
      return { kind: 'invalid', message: 'Could not save this change. Please try again.' };
    }
  }

  return {
    load, save, getSnapshot: () => snapshot,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
}
