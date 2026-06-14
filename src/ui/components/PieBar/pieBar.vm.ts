import { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";
import { ChartItemType, PieBarType } from "./pieBar.type";
import { createOption } from "./pieBarOption";
import { createItems } from "./pieBarItem";

const PieBarVM = <T extends ChartItemType>({
  data,
  count,
  isReady,
  onSelect,
}: PieBarType<T>) => {
    
  const chartRef = useRef<HTMLDivElement | null>(null);
  const defaultDPR = window.devicePixelRatio;

  const[defaultSize,setDefaultSize] = useState(false)
  window.addEventListener("resize", () => {
    if (window.devicePixelRatio === defaultDPR) {
      setDefaultSize(true)
    }
  });
  useEffect(() => {
    if (!chartRef.current) return;

    const chartInstance = echarts.init(chartRef.current, undefined, {
      renderer: "canvas",
      useDirtyRect: false,
    });
    const items = createItems(data);
    const option = createOption(items, count);

    chartInstance.setOption(option);

    chartInstance.on("legendselectchanged", function (params: any) {
      if (params && typeof params.name === "string") {
        const clickedName = params.name;
        const clickedItem = data.find((item) => item.name === clickedName);
        const selected = params.selected;

        Object.keys(selected).forEach((key) => {
          selected[key] = true;
        });
        chartInstance.setOption({
          legend: {
            selected: selected,
          },
        });
        if (clickedItem) {
          onSelect && onSelect(clickedItem.id);
        }
      }
    });

    chartInstance.on("click", function (params: any) {
      if (params && typeof params.name === "string") {
        const clickedName = params.name;
        const clickedItem = data.find((item) => item.name === clickedName);

        if (clickedItem) {
          onSelect && onSelect(clickedItem.id);
        }
      }
    });

    const handleResize = () => chartInstance.resize();
    defaultSize && window.removeEventListener("resize", handleResize);
    return () => {
    chartInstance.dispose();
    };
  }, [data, count, isReady, defaultSize]);

  return { chartRef };
};

export default PieBarVM;
