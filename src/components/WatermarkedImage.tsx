import { cn } from '../lib/utils';

interface WatermarkedImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  watermarkText?: string;
}

export default function WatermarkedImage({
  src,
  alt,
  className,
  containerClassName,
  watermarkText = "Signature GT"
}: WatermarkedImageProps) {
  return (
    <div className={cn("relative overflow-hidden group", containerClassName)}>
      <img
        src={src}
        alt={alt}
        className={cn("w-full h-full object-cover transition-transform duration-700", className)}
        referrerPolicy="no-referrer"
      />
      {/* Watermark Overlay */}
      <div className="absolute bottom-4 right-4 pointer-events-none select-none opacity-40 group-hover:opacity-70 transition-opacity">
        <div className="flex flex-col items-end">
          <span className="text-[8px] md:text-[10px] uppercase font-display font-bold tracking-[0.3em] text-white/80 drop-shadow-lg">
            {watermarkText.split(' ')[0]}
          </span>
          <span className="text-[6px] md:text-[8px] uppercase font-sans tracking-[0.5em] text-gold-500 drop-shadow-md -mt-1">
            {watermarkText.split(' ').slice(1).join(' ')}
          </span>
        </div>
      </div>
      {/* Subtle overlay to help watermark pop */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </div>
  );
}
