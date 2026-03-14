import { Badge } from '@/components/ui/badge';
import type { PriceCalculation } from '@/types';

interface PriceBadgeProps {
  pricing: PriceCalculation;
}

export function PriceBadge({ pricing }: PriceBadgeProps) {
  if (pricing.badges.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1">
      {pricing.badges.includes('promo') && (
        <Badge variant="destructive" className="text-xs">
          Promo
        </Badge>
      )}
      {pricing.badges.includes('member') && (
        <Badge className="bg-green-500 hover:bg-green-600 text-xs">
          Member {pricing.discountPercentage}% OFF
        </Badge>
      )}
      {pricing.badges.includes('first_order') && (
        <Badge className="bg-yellow-500 hover:bg-yellow-600 text-xs">
          First Order 5% OFF
        </Badge>
      )}
    </div>
  );
}
