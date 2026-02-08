import { useState, useEffect } from 'react';

export interface SyncItem {
  id: string;
  type: 'ORDER' | 'PAYMENT_CONFIRMATION' | 'PAYMENT_RECEIPT';
  data: any;
  timestamp: number;
  status: 'PENDING' | 'SYNCED' | 'FAILED';
}

export function useSyncQueue() {
  const [queue, setQueue] = useState<SyncItem[]>([]);

  useEffect(() => {
    // Load queue from localStorage on mount
    const savedQueue = localStorage.getItem('elna_sync_queue');
    if (savedQueue) {
      try {
        setQueue(JSON.parse(savedQueue));
      } catch (e) {
        console.error('Failed to parse sync queue', e);
      }
    }
  }, []);

  const addToQueue = (item: Omit<SyncItem, 'id' | 'timestamp' | 'status'>) => {
    const newItem: SyncItem = {
      ...item,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
      status: 'PENDING',
    };

    const updatedQueue = [...queue, newItem];
    setQueue(updatedQueue);
    localStorage.setItem('elna_sync_queue', JSON.stringify(updatedQueue));
    return newItem;
  };

  const removeFromQueue = (id: string) => {
    const updatedQueue = queue.filter(item => item.id !== id);
    setQueue(updatedQueue);
    localStorage.setItem('elna_sync_queue', JSON.stringify(updatedQueue));
  };

  const clearQueue = () => {
    setQueue([]);
    localStorage.removeItem('elna_sync_queue');
  };

  return {
    queue,
    addToQueue,
    removeFromQueue,
    clearQueue,
    pendingCount: queue.filter(item => item.status === 'PENDING').length
  };
}
