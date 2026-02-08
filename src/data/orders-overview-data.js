import {
  BellIcon,
  PlusCircleIcon,
  ShoppingCartIcon,
  CreditCardIcon,
  LockOpenIcon,
  BanknotesIcon,
} from "@heroicons/react/24/solid";

export const ordersOverviewData = [
  {
    icon: BellIcon,
    color: "text-green-500",
    title: "Embarque",
    description: "22 DEC 7:20 PM",
  },
  {
    icon: PlusCircleIcon,
    color: "text-red-500",
    title: "Salida de central",
    description: "21 DEC 11 PM",
  },
  {
    icon: ShoppingCartIcon,
    color: "text-blue-500",
    title: "Embalaje de tarimas",
    description: "21 DEC 9:34 PM",
  },
  {
    icon: CreditCardIcon,
    color: "text-orange-500",
    title: "Empaque y etiquetado",
    description: "20 DEC 2:20 PM",
  },
  {
    icon: LockOpenIcon,
    color: "text-pink-500",
    title: "Pesado y separacion de Merma",
    description: "18 DEC 4:54 PM",
  },
  {
    icon: BanknotesIcon,
    color: "text-blue-gray-900",
    title: "Recepcion de Lote #3424",
    description: "17 DEC 5:54 PM",
  },
];

export default ordersOverviewData;
