import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';
import { AGENCY_SIGNUP_URL } from '@/lib/links';

type ToursRedFeaturedSectionProps = {
  name: string;
  description: string;
  statusLabel: string;
  cta: string;
  url: string;
  agencyCta: string;
  agencyButton: string;
};

export default function ToursRedFeaturedSection({
  name,
  description,
  statusLabel,
  cta,
  url,
  agencyCta,
  agencyButton,
}: ToursRedFeaturedSectionProps) {
  return (
    <Card className="border-0 shadow-2xl max-w-4xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative flex items-center justify-center bg-white p-8 h-64 lg:h-auto">
          <Image
            src="/ecosystem/toursred.webp"
            alt={`Logo ${name}`}
            width={640}
            height={524}
            className="h-full max-h-72 w-auto object-contain"
          />
        </div>
        <CardContent className="p-8 lg:p-10 bg-linear-to-br from-red-600 to-red-700 text-white flex flex-col">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <h3 className="text-3xl font-bold">{name}</h3>
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{statusLabel}</Badge>
          </div>
          <p className="text-red-50 leading-relaxed mb-6">{description}</p>
          <Button asChild className="mb-6 bg-white text-red-700 hover:bg-red-50 w-full sm:w-auto sm:self-start">
            <a href={url} target="_blank" rel="noopener noreferrer">
              {cta}
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <div className="bg-white/10 p-4 rounded-lg mt-auto">
            <p className="text-white text-center font-medium mb-3">{agencyCta}</p>
            <Button asChild className="w-full bg-white text-red-700 hover:bg-red-50">
              <a href={AGENCY_SIGNUP_URL} target="_blank" rel="noopener noreferrer">
                {agencyButton}
              </a>
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
