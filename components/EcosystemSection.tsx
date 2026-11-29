import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';

type EcosystemBrand = {
  name: string;
  description: string;
};

type LiveBrand = EcosystemBrand & { cta: string; url: string; agencyCta: string; agencyButton: string };

type EcosystemDictionary = {
  status: string;
  statusLive: string;
  toursRed: LiveBrand;
  natureStayRed: EcosystemBrand;
  routesRed: EcosystemBrand;
  foodsRed: EcosystemBrand;
};

export type EcosystemBrandKey = 'toursRed' | 'natureStayRed' | 'routesRed' | 'foodsRed';

export const BRAND_LOGOS = {
  toursRed: { src: '/ecosystem/toursred.webp', width: 640, height: 524 },
  natureStayRed: { src: '/ecosystem/nature-stay-red.webp', width: 640, height: 527 },
  routesRed: { src: '/ecosystem/routes-red.webp', width: 640, height: 506 },
  foodsRed: { src: '/ecosystem/foods-red.webp', width: 640, height: 550 },
} as const;

const DEFAULT_BRANDS: EcosystemBrandKey[] = ['toursRed', 'natureStayRed', 'routesRed', 'foodsRed'];

export function EcosystemSection({
  ecosystem,
  brands = DEFAULT_BRANDS,
}: {
  ecosystem: EcosystemDictionary;
  brands?: EcosystemBrandKey[];
}) {
  return (
    <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
      {brands.map((key) => {
        const logo = BRAND_LOGOS[key];
        const brand = ecosystem[key];
        const live = key === 'toursRed' ? ecosystem.toursRed : null;
        return (
          <Card
            key={key}
            className="border-0 shadow-lg bg-white w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
          >
            <CardContent className="pt-8 pb-6 h-full">
              <div className="flex flex-col items-center text-center h-full">
                <Image
                  src={logo.src}
                  width={logo.width}
                  height={logo.height}
                  alt={`Logo ${brand.name}`}
                  className="mb-4 h-36 w-auto max-w-full object-contain"
                />
                <h3 className="sr-only">{brand.name}</h3>
                {live ? (
                  <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-100">
                    {ecosystem.statusLive}
                  </Badge>
                ) : (
                  <Badge className="mb-4 bg-amber-100 text-amber-800 hover:bg-amber-100">
                    {ecosystem.status}
                  </Badge>
                )}
                <p className="text-gray-600 leading-relaxed">{brand.description}</p>
                {live && <div className="mt-auto" />}
                {live && (
                  <Button asChild className="mt-6 bg-red-600 hover:bg-red-700 text-white">
                    <a href={live.url} target="_blank" rel="noopener noreferrer">
                      {live.cta}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
