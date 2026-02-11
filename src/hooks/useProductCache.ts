import { useState, useEffect } from 'react';
import { useOnlineStatus } from './useOnlineStatus';
import { supabase } from '../supabase/client';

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
  stock: number;
  minStock: number;
}

const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Riz parfumé 50kg', price: 29500, oldPrice: 35000, trend: 'down', change: -15, merchant: 'Mamadou Store', zone: 'Tokoin', sector: 'Alimentation', category: 'Céréales', stock: 85, minStock: 20 },
  { id: '2', name: 'Huile végétale 20L', price: 52000, oldPrice: 48000, trend: 'up', change: 8, merchant: 'Fatou SARL', zone: 'Adidogomé', sector: 'Alimentation', category: 'Huiles', stock: 12, minStock: 15 },
  { id: '3', name: 'Ciment 50kg', price: 4500, trend: 'stable', change: 0, merchant: 'Koffi Distrib', zone: 'Agoè', sector: 'Construction', category: 'Matériaux', stock: 150, minStock: 50 },
  { id: '4', name: 'Farine de Blé 50kg', price: 22000, trend: 'stable', change: 0, merchant: 'Grand Moulin', zone: 'Port', sector: 'Alimentation', category: 'Farines', stock: 5, minStock: 10 },
  { id: '5', name: 'Tomate Concentrée (Carton)', price: 18500, oldPrice: 17000, trend: 'up', change: 9, merchant: 'Maman Nafi', zone: 'Grand Marché', sector: 'Alimentation', category: 'Conserves', stock: 45, minStock: 15 },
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
    } catch { }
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

    // 2. If online, fetch fresh data from Supabase and update cache
    if (isOnline) {
      try {
        // Fetch from Supabase
        const { data: supabaseData, error } = await supabase
          .from('products')
          .select('*, profiles(business_name, zone)');

        if (error) throw error;

        let freshData: Product[];

        if (supabaseData && supabaseData.length > 0) {
          // Map DB structure to internal Product interface
          freshData = (supabaseData as any[]).map(p => ({
            id: p.id,
            name: p.name,
            price: p.price,
            oldPrice: p.old_price,
            merchant: p.profiles?.business_name || 'Inconnu',
            zone: p.profiles?.zone || 'Togo',
            category: p.category,
            sector: p.profiles?.sector || 'Alimentation',
            stock: p.stock,
            minStock: p.min_order * 10, // Mocking minStock from min_order
            trend: 'stable'
          }));
        } else {
          // Fallback to mock data if DB is empty
          freshData = MOCK_PRODUCTS;
          appendEvent('Supabase vide, utilisation des mocks');
        }

        // Update state
        setProducts(freshData);
        setLastUpdated(Date.now());

        // Update cache
        localStorage.setItem('elna_products_cache', JSON.stringify({
          data: freshData,
          timestamp: Date.now()
        }));
        appendEvent('Produits mis à jour via Supabase');
      } catch (err) {
        console.warn('Supabase fetch failed or not configured, using mock/cache', err);
        // Fallback to mock data if it hasn't been loaded from cache
        if (products.length === 0) setProducts(MOCK_PRODUCTS);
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

    // Simulate new data with price and stock changes
    const updatedProducts = MOCK_PRODUCTS.map(p => ({
      ...p,
      price: p.price + (Math.random() > 0.5 ? 500 : -500),
      trend: Math.random() > 0.5 ? 'up' : 'down' as 'up' | 'down',
      change: Math.floor(Math.random() * 10) - 5,
      stock: Math.max(0, p.stock + Math.floor(Math.random() * 20) - 10)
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
