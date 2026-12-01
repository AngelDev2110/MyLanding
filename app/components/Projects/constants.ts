import type { ProjectVideo } from "./ProjectMedia/ProjectMedia.d.ts";

export interface ProjectLink {
  link: string;
  repo: string;
  image: string | null;
  video: ProjectVideo | null;
}

export const PROJECT_LINKS: ProjectLink[] = [
  {
    link: "https://www.angeldlt.dev/angel-front-themes",
    // The repo keeps its original name; the app was renamed after it
    repo: "https://github.com/AngelDev2110/angel-vue-themes",
    image: "angel-front-themes.jpg",
    video: {
      webm: "angel-front-themes-demo.webm",
      mp4: "angel-front-themes-demo.mp4",
      width: 1280,
      height: 800,
    },
  },
  {
    link: "https://www.angeldlt.dev/noob-draw",
    repo: "https://github.com/AngelDev2110/noob-draw",
    image: "noob-draw.jpg",
    video: {
      webm: "noob-draw-demo.webm",
      mp4: "noob-draw-demo.mp4",
      width: 1280,
      height: 800,
    },
  },
  {
    // This site: no preview media (the visitor is already looking at it), so
    // its card is compact and leads to the code
    link: "https://www.angeldlt.dev",
    repo: "https://github.com/AngelDev2110/MyLanding",
    image: null,
    video: null,
  },
];
