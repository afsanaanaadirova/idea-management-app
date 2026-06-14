import Skeleton from "@/ui/shared/Skeleton";

const TableSkeleton = () => {
  return (
    <div className="flex flex-col w-full border-t border-gray-100">
      <div className="flex justify-between items-center px-4 py-3 bg-gray-50/50">
        <Skeleton className="h-4 w-32" />
        <div className="flex gap-x-16 mr-4">
           <Skeleton className="h-4 w-12" />
           <Skeleton className="h-4 w-16" />
        </div>
      </div>

      {[...Array(6)].map((_, index) => (
        <div 
          key={index} 
          className="flex items-center justify-between px-4 py-4 border-b border-gray-100 last:border-0"
        >
          <div className="flex flex-col gap-y-2">
            <Skeleton className="h-5 w-40 rounded-md" /> 
            <Skeleton className="h-3 w-24 rounded-sm" /> 
          </div>

          <div className="flex items-center gap-x-12">
            <Skeleton className="h-8 w-24 rounded-full" />
            <Skeleton className="h-9 w-9 rounded-lg" />   
          </div>
        </div>
      ))}
    </div>
  );
};

export default TableSkeleton;