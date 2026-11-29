import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tent, Route, UtensilsCrossed } from 'lucide-react';

type EcosystemBrand = {
  name: string;
  description: string;
};

type EcosystemDictionary = {
  status: string;
  natureStayRed: EcosystemBrand;
  routesRed: EcosystemBrand;
  foodsRed: EcosystemBrand;
};

export type EcosystemBrandKey = 'natureStayRed' | 'routesRed' | 'foodsRed';

const BRAND_ICONS = {
  natureStayRed: Tent,
  routesRed: Route,
  foodsRed: UtensilsCrossed,
} as const;

const DEFAULT_BRANDS: EcosystemBrandKey[] = ['natureStayRed', 'routesRed', 'foodsRed'];

export function EcosystemSection({
  ecosystem,
  brands = DEFAULT_BRANDS,
}: {
  ecosystem: EcosystemDictionary;
  brands?: EcosystemBrandKey[];
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {brands.map((key) => {
        const brand = ecosystem[key];
        const Icon = BRAND_ICONS[key];
        return (
          <Card key={key} className="border-0 shadow-lg bg-white">
            <CardContent className="pt-8 pb-6">
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 p-4 bg-teal-100 rounded-2xl">
                  <Icon className="h-12 w-12 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{brand.name}</h3>
                <Badge className="mb-4 bg-amber-100 text-amber-800 hover:bg-amber-100">
                  {ecosystem.status}
                </Badge>
                <p className="text-gray-600 leading-relaxed">{brand.description}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
