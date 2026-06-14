import { Fragment } from "react";
import { Tab, TabGroup, TabList } from "@headlessui/react";
import { TabSkeleton } from "./Skeleton";
import { TabType } from "./tab.type";
import { cn } from "@/app/utils/cn";
import { BaseType } from "@/data/types/base.type";

const Tabs = <T extends BaseType>({
  tabs,
  isLoading,
  handleTabsContent,
  setActiveTab,
}: TabType<T>) => {
  return (
    <TabGroup onChange={(v) => setActiveTab(v)}>
      <TabList className="flex gap-3">
        {tabs?.map((tab: any) => (
          <Tab key={tab.id} as={Fragment}>
            {({ selected }) =>
              isLoading ? (
                <TabSkeleton />
              ) : (
                <button
                  className={cn(
                    "px-3 py-2.5 text-14px600 inline-flex items-center gap-2",
                    selected
                      ? "border-b-2 border-blue-600 text-blue-600"
                      : "text-gray-500"
                  )}
                >
                  <span>{tab?.name}</span>
                  {tab?.count && (
                    <div
                      className={cn(
                        "size-6 border rounded-full flex justify-center items-center",
                        selected
                          ? "border-blue-200 bg-blue-50 text-blue-600"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      )}
                    >
                      {tab?.count}
                    </div>
                  )}
                </button>
              )
            }
          </Tab>
        ))}
      </TabList>
      {handleTabsContent()}
    </TabGroup>
  );
};
export default Tabs;
