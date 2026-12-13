import { Briefcase, GraduationCap } from "../components/icons";
import type { JourneyGroup } from "../types";

export const LIST_JOURNEY: JourneyGroup[] = [
  {
    id: 1,
    key: "education",
    titleKey: "journey.education.title",
    icon: GraduationCap,
    entries: [
      {
        id: 1,
        key: "binus",
        periodKey: "journey.education.binus.period",
        titleKey: "journey.education.binus.title",
        descKey: "journey.education.binus.desc",
        highlightKeys: [
          "journey.education.binus.highlightFirst",
          "journey.education.binus.highlightSecond",
        ],
      },
    ],
  },
  {
    id: 2,
    key: "work",
    titleKey: "journey.work.title",
    icon: Briefcase,
    entries: [
      {
        id: 2,
        key: "frontend-intern",
        periodKey: "journey.work.frontendIntern.period",
        titleKey: "journey.work.frontendIntern.title",
        descKey: "journey.work.frontendIntern.desc",
        highlightKeys: [
          "journey.work.frontendIntern.highlightFirst",
          "journey.work.frontendIntern.highlightSecond",
          "journey.work.frontendIntern.highlightThird",
        ],
      },
    ],
  },
];
