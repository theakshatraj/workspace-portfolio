import type { CaseStudyKey } from '@/lib/portfolio-data'

export type CaseStudyEvidence = {
  claimId: string
  reference: string
  reviewStatus: 'unreviewed' | 'verified' | 'rejected'
  internalNotes?: string
}

export const caseStudyEvidence: Partial<Record<CaseStudyKey, readonly CaseStudyEvidence[]>> = {}
