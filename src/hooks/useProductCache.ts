import { useState, useEffect } from 'react';
import { useOnlineStatus } from './useOnlineStatus';

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  trend?: 'up' | 'down' | 'stable';
  change?: number;
  merchant: string;
  zone: string;
  sector: string;
  category?: string;
}

const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Riz parfumé 50kg', price: 29500, oldPrice: 35000, trend: 'down', change: -15, merchant: 'Mamadou Store', zone: 'Tokoin', sector: 'Alimentation', category: 'Céréales' },
  { id: '2', name: 'Huile végétale 20L', price: 52000, oldPrice: 48000, trend: 'up', change: 8, merchant: 'Fatou SARL', zone: 'Adidogomé', sector: 'Alimentation', category: 'Huiles' },
  { id: '3', name: 'Ciment 50kg', price: 4500, trend: 'stable', change: 0, merchant: 'Koffi Distrib', zone: 'Agoè', sector: 'Construction', category: 'Matériaux' },
  { id: '4', name: 'Farine de Blé 50kg', price: 22000, trend: 'stable', change: 0, merchant: 'Grand Moulin', zone: 'Port', sector: 'Alimentation', category: 'Farines' },
  { id: '5', name: 'Tomate Concentrée (Carton)', price: 18500, oldPrice: 17000, trend: 'up', change: 9, merchant: 'Maman Nafi', zone: 'Grand Marché', sector: 'Alimentation', category: 'Conserves' },
];

export function useProductCache() {
  const isOnline = useOnlineStatus();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const appendEvent = (message: string) => {
    try {
      const list = JSON.parse(localStorage.getItem('elna_events') || '[]');
      list.push({ ts: Date.now(), message });
      localStorage.setItem('elna_events', JSON.stringify(list.slice(-100)));
    } catch {}
  };

  useEffect(() => {
    loadProducts();
  }, [isOnline]);

  // Real-time polling updates when online
  useEffect(() => {
    if (!isOnline) return;

    const pollInterval = setInterval(() => {
      // Silently update data in background
      const freshData = MOCK_PRODUCTS; // In real app, fetch from API
      setProducts(freshData);
      setLastUpdated(Date.now());
      localStorage.setItem('elna_products_cache', JSON.stringify({
        data: freshData,
        timestamp: Date.now()
      }));
      appendEvent('Polling: Produits actualisés');
    }, 30000); // Check every 30 seconds

    return () => clearInterval(pollInterval);
  }, [isOnline]);

  const loadProducts = async () => {
    setLoading(true);
    
    // 1. Try to load from local cache first (instant display)
    const cachedData = localStorage.getItem('elna_products_cache');
    if (cachedData) {
      try {
        const { data, timestamp } = JSON.parse(cachedData);
        setProducts(data);
        setLastUpdated(timestamp);
        appendEvent('Cache produits chargé');
      } catch (e) {
        console.error('Cache parse error', e);
      }
    }

    // 2. If online, fetch fresh data and update cache
    if (isOnline) {
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // In real app: const response = await fetch('/api/products');
        const freshData = MOCK_PRODUCTS;
        
        // Update state
        setProducts(freshData);
        setLastUpdated(Date.now());
        
        // Update cache
        localStorage.setItem('elna_products_cache', JSON.stringify({
          data: freshData,
          timestamp: Date.now()
        }));
        appendEvent('Produits mis à jour (réseau)');
      } catch (err) {
        console.error('Fetch failed, using cache', err);
      }
    } else {
      console.log('Offline mode: Using cached products');
    }
    
    setLoading(false);
  };

  const simulateServerUpdate = async () => {
    if (!isOnline) {
      alert("Impossible de mettre à jour : Pas de connexion Internet !");
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Network delay

    // Simulate new data with price changes
    const updatedProducts = MOCK_PRODUCTS.map(p => ({
      ...p,
      price: p.price + (Math.random() > 0.5 ? 500 : -500),
      trend: Math.random() > 0.5 ? 'up' : 'down' as 'up' | 'down',
      change: Math.floor(Math.random() * 10) - 5
    }));

    setProducts(updatedProducts);
    setLastUpdated(Date.now());
    
    localStorage.setItem('elna_products_cache', JSON.stringify({
      data: updatedProducts,
      timestamp: Date.now()
    }));
    
    setLoading(false);
    alert("Base de données mise à jour ! Les nouveaux prix sont synchronisés.");
  };

  return { 
    products, 
    loading, 
    lastUpdated,
    refresh: loadProducts,
    simulateServerUpdate
  };
}
