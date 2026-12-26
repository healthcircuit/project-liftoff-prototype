import { Facts, SectionTitle } from '../core-components/index.js'

export function Recent({ title, items }) {
  return (
    <>
      <SectionTitle>{title}</SectionTitle>
      <Facts className="recent" items={items} />
    </>
  )
}
