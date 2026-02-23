import type { Restaurant } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { MapPin, Star, Clock } from 'lucide-react'; // Iconos que instalamos al inicio

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-bold">{restaurant.name}</CardTitle>
          <Badge variant={restaurant.isOpenNow ? "default" : "secondary"}>
            {restaurant.isOpenNow ? 'Abierto' : 'Cerrado'}
          </Badge>
        </div>
        <div className="flex gap-2 text-sm text-muted-foreground mt-1">
          <span className="font-medium text-primary">{restaurant.category}</span>
          <span>•</span>
          <span>{restaurant.priceRange}</span>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="font-medium text-foreground">{restaurant.rating}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>A {restaurant.distance} km de ti</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{restaurant.timezone}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {restaurant.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}