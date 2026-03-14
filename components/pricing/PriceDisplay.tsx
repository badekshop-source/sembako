import { formatPrice } from '@/lib/pricing/calculate-price';
import type { PriceCalculation } from '@/types';

interface PriceDisplayProps {
  pricing: PriceCalculation;
  size?: 'sm' | 'md' | 'lg';
  showOriginal?: boolean;
}

export function PriceDisplay({
  pricing,
  size = 'md',
  showOriginal = true,
}: PriceDisplayProps) {
  const sizeClasses = {
    sm: {
      current: 'text-sm font-semibold',
      original: 'text-xs',
    },
    md: {
      current: 'text-lg font-bold',
      original: 'text-sm',
    },
    lg: {
      current: 'text-2xl font-bold',
      original: 'text-base',
    },
  };

  return (
    <div className="flex items-baseline gap-2">
      {showOriginal && pricing.originalPrice > pricing.finalPrice && (
        <span className={`${sizeClasses[size].original} text-muted-foreground line-through`}>
          {formatPrice(pricing.originalPrice)}
        </span>
      )}
      <span className={`${sizeClasses[size].current} text-primary`}>
        {formatPrice(pricing.finalPrice)}
      </span>
    </div>
  );
}
