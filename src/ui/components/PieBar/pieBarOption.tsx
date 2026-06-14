

export const createOption = (items: { name: string; value: number }[], totalSum: number): echarts.EChartsOption => {
  return {
    tooltip: {
      trigger: "item",
    },
    legend: {
      orient: "vertical",
      type: 'scroll',
      bottom: 0,
      padding: [60, 0, 0, 0],
      icon: "circle",
      top: "40%",
      left: 0,
      right: 0,
      itemGap: 12,
      width: "100%",
      formatter: (name: string) => {
        const item = items.find(i => i.name === name);
        const shortName = name.length > 25 ? name.slice(0, 22) + '...' : name;
        return `{nameStyle|${shortName}}{gap|}{valueStyle|${item?.value.toLocaleString() ?? 0}}`;
      },
      textStyle: {
        rich: {
          nameStyle: {
            fontSize: 12,
            fontFamily: 'Inter',
            fontStyle: "normal",
            color: "black",
            height: 25,
            lineHeight: 10,
            width: window.innerWidth * 0.6,
            align: "left",
          },
          gap: {
            width: window.innerWidth * 0.08
          },
          valueStyle: {
            fontSize: 12,
            fontFamily: 'Inter',
            fontWeight: "bold",
            color: "#121926",
            align: "right",
          },
        },
      },
    },
    series: [
      {
        width: 172,
        type: "pie",
        radius: ["70%", "95%"],
        avoidLabelOverlap: false,
        left: "center",
        top: "-55%",
        padAngle: 3,
        itemStyle: {
          borderRadius: 4,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: true,
          position: "center",
          backgroundColor: "white",
          fontFamily: 'Inter',
          borderRadius: 50,
          width: 94,
          height: 94,
          shadowOffsetX: 0,
          shadowOffsetY: 5,
          shadowBlur: 40,
          shadowColor: "#917e7e1c",
          formatter: () => `{a|${totalSum.toLocaleString()}}\n{b|Toplam}`,
          rich: {
            a: {
              fontSize: 22,
              fontWeight: "bold",
              color: "#121926",
              padding: [25, 0, 0, 0],
              align: "center",
            },
            b: {
              fontSize: 14,
              color: "#9AA4B2",
              padding: 2
            },
          },
        },
        emphasis: {
          focus: "self",
          label: {
            show: true,
            fontSize: 20,
            fontWeight: "bold",
            fontFamily: 'Inter',
            backgroundColor: "white",
            borderRadius: 50,
            width: 94,
            height: 94,
            lineHeight: 94,
            align: "center",
            shadowOffsetX: 0,
            shadowOffsetY: 5,
            shadowBlur: 40,
            shadowColor: "#917e7e1c",
            formatter: (params) => `${params.value}`,
          },
        },
        labelLine: {
          show: true,
        },
        blur: {
          itemStyle: {
            opacity: 1
          }
        },
        data: items,
      },
    ],
  }
}
