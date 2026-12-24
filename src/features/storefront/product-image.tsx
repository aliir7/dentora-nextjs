import Image from 'next/image';

export function ProductImage({
  index,
  src,
  eager = false,
  alt,
  className = '',
  sizes,
}: {
  index: number;
  src?: string;
  eager?: boolean;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`product-image ${className}`}>
      <Image
        src={src ?? `/images/product-${index}.webp`}
        loading={eager ? "eager" : "lazy"}
        alt={alt}
        fill
        sizes={
          sizes ?? (className.includes('story-image')
            ? '86px'
            : '(max-width: 767px) 48vw, (max-width: 1100px) 26vw, 20vw')
        }
        className="object-contain"
      />
    </div>
  );
}
