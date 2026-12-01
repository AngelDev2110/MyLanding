import type { ProjectVideo } from "../ProjectMedia/ProjectMedia.d.ts";

export interface Props {
  title: string;
  description: string;
  tags: string[];
  link: string;
  repo: string | null;
  image: string | null;
  video: ProjectVideo | null;
}
