import { describe, expect, it } from 'vitest'
import { responsiveWebpSrcSet } from '@/lib/responsive-images'

describe('responsive WebP candidates', () => {
  it('includes only smaller generated derivatives and the full-resolution original', () => {
    expect(responsiveWebpSrcSet('/projects/demo/cover.webp', 2048)).toBe(
      '/projects/demo/cover-480.webp 480w, /projects/demo/cover-768.webp 768w, /projects/demo/cover-1200.webp 1200w, /projects/demo/cover.webp 2048w',
    )
  })

  it('does not advertise derivatives at or above the original width', () => {
    expect(responsiveWebpSrcSet('/projects/small/cover.webp', 734)).toBe(
      '/projects/small/cover-480.webp 480w, /projects/small/cover.webp 734w',
    )
  })
})
