import PieBarVM from "./pieBar.vm";
import { PieBarType, ChartItemType } from "./pieBar.type";
import Loading from "@/ui/shared/Loading";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import Button from "@/ui/shared/Button";
import { cn } from "@/app/utils/cn";
import { ShareChartIcon } from "@/data/assets/vectors";
import Select from "@/ui/shared/Select";

const PieBar = <T extends ChartItemType>({
  data = [],
  title,
  count,
  isLoading,
  onSelect,
  regionIdStart,
  regionIdEnd,
  className,
  setMonth,
  datas,
  exportTopOrganinFetch,
  handleExport
}: PieBarType<T>) => {
  const { chartRef } = PieBarVM({ data, count, onSelect });

  return (
    <div className={cn("w-full border rounded-3xl p-7 pt-0 mb-6", className)}>
      {isLoading ? (
        <div className="h-[450px] flex justify-center items-center">
          <Loading />
        </div>
      ) : (
        <>
          <div className="pt-7 pb-4">
            <h5 className="text-20px600">{title}</h5>
          </div>

          <div className="flex justify-between pt-7 pb-4 items-center">
            <Select
              name=""
              data={datas ?? []}
              buttonClassname="border-none"
              className="w-fit"
              hasReset={false}
              onChange={(val: { count: number }) => setMonth?.(val.count)}
            />
            {(regionIdStart || regionIdEnd) && (
              <Button
                onClick={handleExport}
                disabled={exportTopOrganinFetch}
                variant={ButtonVariantsEnum.OUTLINED}
                className="h-10 rounded-[10px] text-14px600 py-2.5 px-[18px] w-[116px]"
              >
                <ShareChartIcon />
                Çıxarış
              </Button>
            )}
          </div>

          <div className="relative w-full h-[380px] flex justify-center items-center">
            {data.length === 0 ? (
              <h6 className="text-center text-20px600">Məlumat yoxdur</h6>
            ) : (
              <div 
                ref={chartRef} 
                style={{ width: "100%", height: "100%", display: "block" }} 
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};
export default PieBar;
