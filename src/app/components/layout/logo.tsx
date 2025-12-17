import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'college-logo');

  return (
    <div className={cn("flex flex-col items-center justify-center gap-4 text-center", className)}>
      {logoImage && (
        <div className="bg-white/70 rounded-full p-2 shadow-lg">
          <Image
            src={logoImage.imageUrl}
            alt={logoImage.description}
            width={80}
            height={80}
            className="rounded-full"
            data-ai-hint={logoImage.imageHint}
          />
        </div>
      )}
      <div className='flex flex-col'>
        <h1 className="text-2xl md:text-3xl font-headline font-bold text-primary tracking-tight">
          Sathak E-Portal
        </h1>
        <p className="text-sm text-foreground/70 font-medium">
          Mohamed Sathak AJ College of Engineering
        </p>
      </div>
    </div>
  );
}
