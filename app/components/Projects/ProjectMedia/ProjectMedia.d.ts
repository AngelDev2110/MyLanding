export interface ProjectVideo {
  webm: string;
  mp4?: string;
  width: number;
  height: number;
}

export interface Props {
  title: string;
  image: string | null;
  video: ProjectVideo | null;
}
