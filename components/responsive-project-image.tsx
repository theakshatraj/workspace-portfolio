import { responsiveWebpSrcSet } from '@/lib/responsive-images'

type ResponsiveProjectImageProps = {
  src: string
  alt: string
  width: number
  height: number
  sizes: string
  priority?: boolean
  className?: string
}

export function ResponsiveProjectImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className,
}: ResponsiveProjectImageProps) {
  const srcSet = responsiveWebpSrcSet(src, width)

  return <>
    {/* Static export needs native responsive candidates instead of Next's runtime image optimizer. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      sizes={sizes}
      srcSet={srcSet}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  </>
}
