import { useState, useEffect, useMemo } from 'react';
import { useProductCache, Product } from './useProductCache';

export interface BusinessAction {
    id: string;
    type: 'stock' | 'credit' | 'dispute' | 'marketing' | 'pricing';
    title: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
    impact: string;
    actionLabel: string;
    route: string;
    params?: any;
}

export interface BusinessIntelligence {
    creditScore: number;
    creditGrade: string;
    financialHealth: 'excellent' | 'good' | 'fair' | 'at_risk';
    lowStockProducts: Product[];
    suggestedActions: BusinessAction[];
    riskIndicators: string[];
    lastUpdate: number;
}

export function useBusinessIntelligence(userRole: 'buyer' | 'seller' | 'both' = 'buyer') {
    const { products } = useProductCache();
    const [walletBalance, setWalletBalance] = useState(2450000); // Should link to wallet hook eventually

    const bi = useMemo((): BusinessIntelligence => {
        // 1. Calculate low stock
        const lowStock = products.filter(p => p.stock <= p.minStock);

        // 2. Mock calculations for AI-driven business status
        const creditScore = Math.min(98, 85 + (walletBalance > 1000000 ? 5 : 0) - (lowStock.length * 2));
        const grade = creditScore > 90 ? 'A+' : creditScore > 80 ? 'A' : 'B';

        const actions: BusinessAction[] = [];
        const isSeller = userRole === 'seller' || userRole === 'both';
        const isBuyer = userRole === 'buyer' || userRole === 'both';

        // --- SELLER ACTIONS ---
        if (isSeller) {
            // 1. Stock warnings
            if (lowStock.length > 0) {
                actions.push({
                    id: 'stock-001',
                    type: 'stock',
                    title: 'Réapprovisionnement critique',
                    description: `Vous avez ${lowStock.length} produits bientôt en rupture de stock.`,
                    priority: 'high',
                    impact: 'Évitez une perte de CA de ~150k F / semaine',
                    actionLabel: 'Commander stock',
                    route: 'add-product'
                });
            }

            // 2. Dynamic Pricing (Seller perspective)
            const pricingSuggestions = products.filter(p => p.trend === 'stable' || p.price > 20000);
            if (pricingSuggestions.length > 0) {
                const topP = pricingSuggestions[0];
                const suggestedPrice = Math.round(topP.price * 0.95);
                actions.push({
                    id: 'pricing-001',
                    type: 'pricing',
                    title: 'Optimisation de prix ✨',
                    description: `Vos concurrents ont baissé le prix de "${topP.name}" de 5%.`,
                    priority: 'high',
                    impact: `Alignez à ${suggestedPrice.toLocaleString()} F pour capturer +15% de ventes`,
                    actionLabel: 'Ajuster le prix',
                    route: 'search',
                    params: { productId: topP.id, suggestedPrice }
                });
            }
        }

        // --- BUYER ACTIONS ---
        if (isBuyer) {
            // Price drop alert for buyer
            const drops = products.filter(p => p.trend === 'down');
            if (drops.length > 0) {
                const deal = drops[0];
                actions.push({
                    id: 'buyer-price-001',
                    type: 'marketing',
                    title: 'Opportunité d\'achat 🛍️',
                    description: `Le prix du "${deal.name}" a chuté de ${Math.abs(deal.change || 0)}%.`,
                    priority: 'high',
                    impact: `Économisez ${(deal.oldPrice! - deal.price).toLocaleString()} F par rapport au prix précédent`,
                    actionLabel: 'Voir le produit',
                    route: 'search',
                    params: { query: deal.name }
                });
            }
        }

        // --- COMMON ACTIONS ---
        if (creditScore > 90) {
            actions.push({
                id: 'credit-001',
                type: 'credit',
                title: 'Augmenter votre capacité',
                description: 'Votre excellent score permet d\'augmenter votre limite d\'avance.',
                priority: 'medium',
                impact: 'Accédez à +500k F de trésorerie',
                actionLabel: 'Voir mon score',
                route: 'credit'
            });
        }

        // Identify risk indicators
        const risks = [];
        if (lowStock.length > 3) risks.push('Rupture de stock imminente sur plusieurs références');
        if (walletBalance < 100000) risks.push('Trésorerie faible pour le cycle suivant');

        return {
            creditScore,
            creditGrade: grade,
            financialHealth: creditScore > 90 ? 'excellent' : 'good',
            lowStockProducts: lowStock,
            suggestedActions: actions,
            riskIndicators: risks,
            lastUpdate: Date.now()
        };
    }, [products, walletBalance]);

    return bi;
}
