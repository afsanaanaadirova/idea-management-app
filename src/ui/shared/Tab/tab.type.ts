export type TabType<T> = {
  tabs: T[];
  isLoading?: boolean;
  handleTabsContent: () => React.ReactNode;
  setActiveTab: any;
};
