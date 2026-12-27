import { UiSection, UiSectionTitle } from "nordmann-ui"

import { usePageMeta } from "@/hooks/usePageMeta"

const NotFound: React.FC = () => {
  usePageMeta("Page not found", "404. Page not found")

  return (
    <UiSection theme="blue-white">
      <UiSectionTitle
        order={1}
        eyebrow="404"
        title="Page not found"
        description="The page may have been moved or deleted."
        action={{ label: "Go to the main page", href: "/" }}
      />
    </UiSection>
  )
}

export default NotFound
