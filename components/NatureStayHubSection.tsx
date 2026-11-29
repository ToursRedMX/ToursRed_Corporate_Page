'use client';

import { useState } from 'react';
import { Locale } from '@/lib/i18n/config';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import NatureStayHubHostForm from './NatureStayHubHostForm';

interface NatureStayHubSectionProps {
  name: string;
  description: string;
  features: string;
  statusLabel: string;
  hostCta: string;
  hostButton: string;
  legal: string;
  lang: 'es' | 'en';
}

export default function NatureStayHubSection({
  name,
  description,
  features,
  statusLabel,
  hostCta,
  hostButton,
  legal,
  lang,
}: NatureStayHubSectionProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <Card className="border-0 shadow-2xl max-w-4xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative flex items-center justify-center bg-white p-8 h-64 lg:h-auto">
            <Image
              src="/ecosystem/nature-stay-red.webp"
              alt="Logo Nature Stay Red"
              width={640}
              height={527}
              className="h-full max-h-72 w-auto object-contain"
            />
          </div>
          <CardContent className="p-8 lg:p-10 bg-linear-to-br from-teal-600 to-teal-700 text-white flex flex-col">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <h3 className="text-3xl font-bold">{name}</h3>
              <Badge className="bg-amber-400 text-slate-900 hover:bg-amber-400">
                {statusLabel}
              </Badge>
            </div>
            <p className="text-teal-100 leading-relaxed mb-6">{description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {features.split(' • ').map((feature, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-white/20 text-white hover:bg-white/30"
                >
                  {feature}
                </Badge>
              ))}
            </div>
            <div className="bg-white/10 p-4 rounded-lg mb-4">
              <p className="text-white text-center font-medium mb-3">
                {hostCta}
              </p>
              <Button
                onClick={() => setIsFormOpen(true)}
                className="w-full bg-white text-teal-700 hover:bg-teal-50"
              >
                {hostButton}
              </Button>
            </div>
            <p className="text-xs text-teal-200 italic mt-auto">{legal}</p>
          </CardContent>
        </div>
      </Card>

      <NatureStayHubHostForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        lang={lang as Locale}
      />
    </>
  );
}
