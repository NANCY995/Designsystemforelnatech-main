import { useEffect } from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useSyncQueue } from '../hooks/useSyncQueue';
import { CheckCircle, Wifi } from 'lucide-react';

export function SyncManager() {
  const isOnline = useOnlineStatus();
  const { queue, removeFromQueue } = useSyncQueue();

  const appendEvent = (message: string) => {
    try {
      const list = JSON.parse(localStorage.getItem('elna_events') || '[]');
      list.push({ ts: Date.now(), message });
      localStorage.setItem('elna_events', JSON.stringify(list.slice(-100)));
    } catch {}
  };

  useEffect(() => {
    if (isOnline && queue.length > 0) {
      // Process queue items
      const processQueue = async () => {
        console.log('Processing sync queue...', queue);
        appendEvent(`Sync démarrée (${queue.length} élément(s))`);
        
        // Simulate processing delay for each item
        for (const item of queue) {
          if (item.status === 'PENDING') {
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Here we would normally send data to API
            console.log('Synced item:', item);
            appendEvent(`Élément synchronisé: ${item.type}`);
            
            // Remove from queue after success
            removeFromQueue(item.id);
            
            // Show a native notification or just console for now
            // In a real app, we would use a toast notification system
          }
        }
        appendEvent('Sync terminée');
      };

      processQueue();
    }
  }, [isOnline, queue, removeFromQueue]);

  // This component doesn't render anything visible, 
  // or could render a small indicator if syncing
  if (isOnline && queue.length > 0) {
    return (
      <div className="fixed bottom-4 left-4 z-50 bg-blue-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-up">
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
        <div className="text-sm font-medium">
          Synchronisation de {queue.length} élément(s)...
        </div>
      </div>
    );
  }

  return null;
}
