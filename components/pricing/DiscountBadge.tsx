import { Badge } from '@/components/ui/badge';
import type { PriceCalculation } from '@/types';

interface DiscountBadgeProps {
  pricing: PriceCalculation;
  size?: 'sm' | 'md' | 'lg';
}

export function DiscountBadge({ pricing, size = 'sm' }: DiscountBadgeProps) {
  if (pricing.discountPercentage <= 0) return null;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  return (
    <Badge variant="destructive" className={sizeClasses[size]}>
      -{pricing.discountPercentage}%
    </Badge>
  );
}

export function FreeShippingBadge() {
  return (
    <Badge className="bg-green-500 hover:bg-green-600">
      Gratis Ongkir
    </Badge>
  );
}
