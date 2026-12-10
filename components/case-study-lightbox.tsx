'use client'

import Image from 'next/image'
import { Maximize2 } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { CaseStudyImage } from '@/lib/case-study-content'

export function CaseStudyLightbox({ image, children }: { image: CaseStudyImage; children?: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [actualSize, setActualSize] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function handleClose() {
    setOpen(false)
    setActualSize(false)
    openerRef.current?.focus({ preventScroll: true })
  }

  return <>
    <button
      ref={openerRef}
      className={children ? 'case-study-image-button cover-image-button' : 'case-study-image-button'}
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Enlarge image: ${image.alt}`}
    >
      {children ?? <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized />}
      {children && <span className="cover-image-affordance"><Maximize2 size={15} aria-hidden="true" /> Enlarge</span>}
    </button>
    <dialog
      ref={dialogRef}
      className={children ? 'case-study-image-dialog cover-image-dialog' : 'case-study-image-dialog'}
      aria-label={`Image: ${image.alt}`}
      onClose={handleClose}
      onClick={(event) => { if (event.target === dialogRef.current) setOpen(false) }}
    >
      <div className="image-dialog-actions">
        <button className="case-study-image-close" type="button" onClick={() => setOpen(false)}>Close image</button>
        {children && <button className="case-study-image-close" type="button" aria-pressed={actualSize} onClick={() => setActualSize((current) => !current)}>Actual size</button>}
      </div>
      {open && <div
        className={actualSize ? 'image-dialog-viewport actual-size' : 'image-dialog-viewport'}
        tabIndex={actualSize ? 0 : undefined}
        role={actualSize ? 'region' : undefined}
        aria-label={actualSize ? 'Scrollable full-size image' : undefined}
      >
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized />
      </div>}
      <p>{image.caption}</p>
    </dialog>
  </>
}

