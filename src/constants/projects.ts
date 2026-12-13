import { Code, Film, Globe, PenTool, Smartphone } from "../components/icons";
import type { Project } from "../types";

export const LIST_PROJECTS: Project[] = [
  {
    id: 1,
    key: "react-portfolio",
    title: "React Portfolio",
    descriptionKey: "projects.reactPortfolio.description",
    href: "https://github.com/Lorelynn/Portfolio",
    icon: Code,
  },
  {
    id: 2,
    key: "first-portfolio",
    title: "First Portfolio",
    descriptionKey: "projects.firstPortfolio.description",
    href: "https://github.com/Lorelynn/Portofolio",
    icon: Code,
  },
  {
    id: 3,
    key: "movie-web",
    title: "Movie Web",
    descriptionKey: "projects.movieWeb.description",
    href: "https://github.com/Lorelynn/Movie-Web",
    icon: Film,
  },
  {
    id: 4,
    key: "vkellog-2",
    title: "Vkellog 2.0",
    descriptionKey: "projects.vkellog2.description",
    href: "https://github.com/Lorelynn/Vkellog-2.0",
    icon: Smartphone,
  },
  {
    id: 5,
    key: "vkellog",
    title: "Vkellog",
    descriptionKey: "projects.vkellog.description",
    href: "https://github.com/Lorelynn/Vkellog",
    icon: Globe,
  },
  {
    id: 6,
    key: "vkellog-design",
    title: "Vkellogg's Design",
    descriptionKey: "projects.vkellogDesign.description",
    href: "https://www.figma.com/design/uQansHdtAnUCbU1ELjaub6/Vkellogg-s?node-id=2-3",
    icon: PenTool,
    linkLabelKey: "projects.viewDesign",
  },
];
