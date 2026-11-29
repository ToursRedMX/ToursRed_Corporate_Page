import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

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

export const BRAND_LOGOS = {
  natureStayRed: { src: '/ecosystem/nature-stay-red.webp', width: 640, height: 527 },
  routesRed: { src: '/ecosystem/routes-red.webp', width: 640, height: 506 },
  foodsRed: { src: '/ecosystem/foods-red.webp', width: 640, height: 550 },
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
    <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
      {brands.map((key) => {
        const brand = ecosystem[key];
        const logo = BRAND_LOGOS[key];
        return (
          <Card key={key} className="border-0 shadow-lg bg-white w-full md:w-80">
            <CardContent className="pt-8 pb-6">
              <div className="flex flex-col items-center text-center">
                <Image
                  src={logo.src}
                  width={logo.width}
                  height={logo.height}
                  alt={`Logo ${brand.name}`}
                  className="mb-4 h-40 w-auto object-contain"
                />
                <h3 className="sr-only">{brand.name}</h3>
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
