"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function CommoditiesChart() {
  const [series, setSeries] = useState([
    { name: "Global Price Index", data: [] },
  ]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("http://localhost:8000/commodities");
        const json = await res.json();
        const data = json.data || [];

        data.sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );

        setSeries([
          {
            name: "Global Price Index",
            data: data.map((d) => d.value),
          },
        ]);

        setCategories(
          data.map((d) =>
            new Date(d.date).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
            })
          )
        );
      } catch (err) {
        console.error("Error fetching commodities data:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const lastIndex =
    series[0].data && series[0].data.length > 0
      ? series[0].data.length - 1
      : -1;

  const options = {
    chart: {
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "straight",
      width: 2,
    },

    markers: {
      size: 0,
      discrete:
        lastIndex >= 0
          ? [
              {
                seriesIndex: 0,
                dataPointIndex: lastIndex,
                size: 7,
                fillColor: "#02B7F4",
                strokeColor: "#02B7F4",
                shape: "circle",
              },
            ]
          : [],
    },

    grid: {
      show: true,
      borderColor: "#E5E7EB",
      strokeDashArray: 0,
      xaxis: {
        lines: { show: true },
      },
      yaxis: {
        lines: { show: true },
      },
    },

    colors: ["#02B7F2"],
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.75,
        opacityTo: 0.3,
      },
    },
    xaxis: {
      categories,
      labels: {
        style: { colors: "#9CA3AF", fontSize: "11px" },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#9CA3AF", fontSize: "11px" },
        formatter: (v) => Math.round(v).toString(),
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    tooltip: {
      x: { show: true },
    },
  };

  if (loading) {
    return <div className="text-sm text-gray-500">Loading chart..</div>
  }

  return (
    <ReactApexChart
      options={options}
      series={series}
      type="area"
      height={290}
    />
  );
}
