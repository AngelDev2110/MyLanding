export type IconName =
  | "arrow-right"
  | "arrow-up-right"
  | "arrow-down"
  | "copy"
  | "mail"
  | "check"
  | "play"
  | "pause";

export interface Props {
  name: IconName;
  size?: number;
}
