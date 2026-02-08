import { chartsConfig } from "@/configs";

const boxesChart = {
  type: "bar",
  height: 280,
  series: [
    {
      name: "Sales",
      data: [],
    },
  ],
  options: {
    ...chartsConfig,
    colors: ["#fff"],
    stroke: {
      lineCap: "round",
    },
    markers: {
      size: 1,
    },
    xaxis: {
      ...chartsConfig.xaxis,
      categories: [],
    },
  },
};

const dailySalesChart = {
  type: "line",
  height: 220,
  series: [
    {
      name: "Sales",
      data: [],
    },
  ],
  options: {
    ...chartsConfig,
    colors: ["#fff"],
    stroke: {
      lineCap: "round",
    },
    markers: {
      size: 2,
    },
    xaxis: {
      ...chartsConfig.xaxis,
      categories: [],
    },
  },
};

const completedTasksChart = {
  ...dailySalesChart,
  series: [
    {
      name: "Boxes",
      data: [],
    },
  ],
};

export const statisticsChartsData = [
  {
    color: "blue",
    title: "Cajas por día",
    description: "",
    footer: "actulizado hace 7 min",
    chart: boxesChart,
  },
  {
    color: "purple",
    title: "Cajas por semana",
    description: "",
    footer: "actualizdo hace 2 hrs",
    chart: boxesChart,
  },
  {
    color: "pink",
    title: "Cajas por mes",
    description: "",
    footer: "actualizado hace 15 hrs",
    chart: boxesChart,
  },
];

export const sampleChart = {
    color: "blue",
    title: "",
    description: "Ultima compra 300 cajas",
    footer: "actulizado hace 7 min",
    chart: boxesChart,
  }

export default statisticsChartsData;
