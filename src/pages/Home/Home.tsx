import { usePageMeta } from "@/hooks/usePageMeta"

import SectionProjects from "./components/SectionProjects"
import SectionStack from "./components/SectionStack"
import SectionStarter from "./components/SectionStarter"
import SectionSummary from "./components/SectionSummary"

const Home: React.FC = () => {
  usePageMeta("Portfolio")

  return (
    <>
      <SectionStarter />
      <SectionStack />
      <SectionProjects />
      <SectionSummary />
    </>
  )
}

export default Home
