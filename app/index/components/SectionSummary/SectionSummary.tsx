import { UiListCards, UiSection, UiSectionTitle } from "nordmann-ui"

import { summary } from "./data/summary"

const SectionSummary: React.FC = () => {
  return (
    <UiSection component="section" id="summary">
      <UiSectionTitle eyebrow="Summary" title="Experience and approach" />
      <UiListCards data={summary} />
    </UiSection>
  )
}

export default SectionSummary
