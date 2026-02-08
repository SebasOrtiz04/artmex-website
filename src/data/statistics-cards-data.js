import {
  BanknotesIcon,
  UserPlusIcon,
  UserIcon,
  ChartBarIcon,
  CircleStackIcon,
  CurrencyDollarIcon
} from "@heroicons/react/24/solid";

export const statisticsCardsData = [
  {
    color: "blue",
    icon: BanknotesIcon,
    title: "Ventas del Mes",
    value: "$53200 USD",
    footer: {
      color: "text-green-500",
      value: "$450",
      label: "ultima venta",
    },
  },
  {
    color: "pink",
    icon: CircleStackIcon,
    title: "Gastos del Mes",
    value: "$1380 USD",
    footer: {
      color: "text-green-500",
      value: "$4590",
      label: "Viaticos",
    },
  },
  {
    color: "green",
    icon: CurrencyDollarIcon,
    title: "Pagos Pendientes",
    value: "310000 USD",
    footer: {
      color: "text-green-500",
      value: "$1034",
      label: "este mes",
    },
  },
  {
    color: "orange",
    icon: ChartBarIcon,
    title: "Cajas este mes",
    value: "903 Pzas",
    footer: {
      color: "text-green-500",
      value: "230",
      label: "esta semana",
    },
  },
];

export default statisticsCardsData;
