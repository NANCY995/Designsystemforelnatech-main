import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="bg-red-500 text-white px-4 py-2 flex items-center justify-center gap-2 text-sm font-medium animate-in slide-in-from-top-full duration-300 fixed top-0 left-0 right-0 z-[100]">
      <WifiOff className="w-4 h-4" />
      <span>Mode hors-ligne : Vous consultez les données en cache</span>
    </div>
  );
}
