import { forwardRef } from "react";
import ContentLoader from "react-content-loader";

const TabSkeleton = forwardRef((props: any, ref: any) => {
  return (
    <div ref={ref} className="mt-6">
      <ContentLoader
        speed={2}
        width={100}
        height={20}
        viewBox="0 0 100 20"
        backgroundColor="#f3f3f3"
        foregroundColor="#ecebeb"
        {...props}
      >
        <rect x="15%" y="0" rx="3" ry="3" width="52" height="6" />
        <rect x="0" y="15" rx="3" ry="3" width="88" height="6" />
      </ContentLoader>
    </div>
  );
});

export default TabSkeleton;
