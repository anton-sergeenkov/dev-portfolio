"use client"

import { useState } from "react"
import {
  UiProjectCards,
  UiSection,
  UiSectionTitle,
  UiSegmentedControl,
} from "nordmann-ui"
import type { IUiSegmentedControlItem } from "nordmann-ui"

import { LIST_PROJECTS_DEV, LIST_PROJECTS_FUN } from "./data/projects"

import styles from "./SectionProjects.module.css"

const LIST_GROUPS: IUiSegmentedControlItem[] = [
  { value: "dev", label: "Dev" },
  { value: "fun", label: "Fun" },
]

const SectionProjects: React.FC = () => {
  const [group, setGroup] = useState("dev")

  return (
    <UiSection component="section" id="projects" theme="blue-gray">
      <UiSectionTitle
        eyebrow="Projects"
        title="Things I build and run"
        description="Education, writing, open source and a few projects just for fun."
      />

      <UiSegmentedControl
        aria-label="Projects"
        theme="blue"
        className={styles.groups}
        size="md"
        data={LIST_GROUPS}
        value={group}
        onChange={setGroup}
      />

      {/* В разметке обе группы, невыбранная скрыта: её картинки загружаются
          вместе со страницей, и карточки не мигают при переключении */}
      <div hidden={group !== "dev"}>
        <UiProjectCards data={LIST_PROJECTS_DEV} themeLink="dark-arrow" />
      </div>
      <div hidden={group !== "fun"}>
        <UiProjectCards data={LIST_PROJECTS_FUN} themeLink="dark-arrow" />
      </div>
    </UiSection>
  )
}

export default SectionProjects
