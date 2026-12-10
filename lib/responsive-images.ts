const derivativeWidths = [480, 768, 1200] as const

export const projectLibraryImageSizes = '(max-width: 420px) calc(100vw - 36px), (max-width: 760px) calc(100vw - 48px), (max-width: 1100px) 175px, 220px'

export function responsiveWebpSrcSet(src: string, originalWidth: number) {
  const candidates = derivativeWidths
    .filter((width) => width < originalWidth)
    .map((width) => `${src.replace(/\.webp$/i, `-${width}.webp`)} ${width}w`)

  return [...candidates, `${src} ${originalWidth}w`].join(', ')
}
