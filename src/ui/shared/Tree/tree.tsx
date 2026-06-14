import { useSearchParams } from "react-router-dom";
import { cn } from "@/app/utils/cn";
import Skeleton from "../Skeleton";
import { RequestStateEnum } from "@/data/enum/request_state.enum";
import { TreeView } from "./treeView";
import { TreeModel } from "./tree.type";
import { ClassNameValue } from "tailwind-merge";

const Tree = <T extends TreeModel<T>>({
  data,
  state,
  render,
  className,
}: {
  data: T | T[] | undefined;
  state?: RequestStateEnum;
  render: (node: T) => React.ReactNode;
  className?: ClassNameValue;
}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const RenderComponent = () => {
    const states = {
      [RequestStateEnum.LOADING]: (
        <div className="flex flex-col gap-y-4">
          <Skeleton className="h-14" />
          <Skeleton className="h-14 ml-6" />
          <Skeleton className="h-14 ml-12" />
        </div>
      ),
      [RequestStateEnum.SUCCESS]: (
        <TreeView
          data={data!}
          render={render}
          targetExpandedIds={[searchParams.get("OrganisationId") || ""]}
          onClick={(id) => {
            setSearchParams((prevParams) => {
              if (id !== "root") {
                if (id === prevParams.get("OrganisationId")) prevParams.delete("OrganisationId");
                else prevParams = new URLSearchParams({ OrganisationId: id });
              } else {
                prevParams.delete("OrganisationId");
              }
              return prevParams;
            });
          }}
        />
      ),
      [RequestStateEnum.EMPTY]: (
        <p className="text-center text-gray-500 py-10">Heç bir struktur tapılmadı</p>
      ),
    };

    return states[state || RequestStateEnum.SUCCESS];
  };

  return (
    <div className={cn("w-full p-4 flex flex-col", className)}>
      <h2 className="text-18px600 mb-4">Struktur seçimi</h2>
      {RenderComponent()}
    </div>
  );
};

export default Tree;
