import { JsonLd } from '@/components/json-ld'
import { OverviewPage } from '@/components/overview-page'
import { WorkspaceShell } from '@/components/workspace-shell'
import { createOverviewStructuredData } from '@/lib/structured-data'

export default function Page() {
  return <>
    <JsonLd data={createOverviewStructuredData()} />
    <WorkspaceShell><OverviewPage /></WorkspaceShell>
  </>
}
