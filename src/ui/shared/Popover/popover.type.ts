
// popover.type.ts
export type PopoverType = {
  button: React.ReactNode;
  panelClassName?: string;
  popoverClassName?: string;
  onClick?: () => void;
    children: React.ReactElement | ((props: { close: () => void }) => React.ReactNode);
};
