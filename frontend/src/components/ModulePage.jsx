import PageHeader from './PageHeader'
import EmptyState from './EmptyState'
import { modules } from '../utils/modules'

export default function ModulePage({ path }) {
  const [, title, , text] = modules.find((m) => m[0] === path)
  return (
    <>
      <PageHeader title={title} text={text} />
      <EmptyState title="Planned module" text="Nothing here is functional yet." />
    </>
  )
}
