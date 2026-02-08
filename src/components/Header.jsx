//Importamos los hooks
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from "react-router-dom";

//Importamos componentes de material tailwind
import {
  Menu,
  MenuHandler,
  MenuItem,
  MenuList,
  Typography
} from "@material-tailwind/react";

//Importamos iconos de react-icons/fa
import {
  FaPlus
} from 'react-icons/fa';

import LanguajeSelector from './Layouts/LanguajeSelector';

const Buscador = () => {

  const dispatch = useDispatch()
  const login = useSelector(state => state.login)
  const languaje = useSelector(state => state.languaje)

  //Asignamos el usuario de redux
  const user = useSelector(state => state.login)

  const selectStyle = useSelector(state => state.selectStyle)

  //Declaramos las opciones del menú de acceso rápido
  const [links, setLinks] = useState([
    {
      label: languaje.value === 'En' ? 'User' : 'Usuario',
      url: '/admin/usuario',
      disabled: "createUsers"
    },
    {
      label: languaje.value === 'En' ? 'Artisan' : 'Artesano',
      url: '/admin/artesano',
      disabled: "createArtisans"
    },
    {
      label: languaje.value === 'En' ? 'Product' : 'Producto',
      url: '/admin/producto',
      disabled: "createProducts"
    },
    {
      label: languaje.value === 'En' ? 'Lot' : 'Lote',
      url: '/admin/lote',
      disabled: "createLotes"
    },
    {
      label: languaje.value === 'En' ? 'Box' : 'Caja',
      url: '/admin/caja',
      disabled: "createBoxes"
    },
    {
      label: languaje.value === 'En' ? 'Pallet' : 'Tarima',
      url: '/admin/tarima',
      disabled: "createTarimas"
    },
    {
      label: languaje.value === 'En' ? 'Warehouse' : 'Almacén',
      url: '/admin/almacen',
      disabled: "createStore"
    },
    {
      label: languaje.value === 'En' ? 'Chargue' : 'Transferencia',
      url: '/admin/singletraspaleo',
      disabled: "createCharges"
    },
    {
      label: languaje.value === 'En' ? 'Customer' : 'Cliente',
      url: '/admin/cliente',
      disabled: "createClients"
    },
    {
      label: languaje.value === 'En' ? 'Scrap' : 'Scrap',
      url: '/admin/singlescrapt',
      disabled: "createScrapt"
    },
    {
      label: languaje.value === 'En' ? 'Return' : 'Devolución',
      url: '/admin/devolucion',
      disabled: "createReturns"
    },
    {
      label: languaje.value === 'En' ? 'Sale' : 'Venta',
      url: '/admin/venta',
      disabled: "createSales"
    },
    {
      label: languaje.value === 'En' ? 'Label' : 'Etiqueta',
      url: '/admin/etiquetas',
      disabled: "createReprint"
    },
    {
      label: languaje.value === 'En' ? 'Order' : 'Pedido',
      url: '/admin/pedido',
      disabled: "createPedidos"
    },
  ])

  return (

    <div className="w-full py-6 flex items-center justify-between px-12">

      <Link to="/admin/profile"
        className="flex items-center gap-2 px-2"
      >
        <Typography className="capitalize text-xl sm:block text-pink-700">
          <span className="text-indigo-700">{languaje.value === "En" ? "Hi!" : "Hola!"}</span>{' ' + user.firstName}
        </Typography>

      </Link>

      <Menu>

        <MenuHandler
          className="text-indigo-700 pr-10 flex justify-center gap-2 items-center
          hover:cursor-pointer hover:text-pink-900 transition-colors duration-300">
          <Typography>
            <span className="hidden lg:block">
              {languaje.value === "En" ? "Quick Creation" : "Creación rápida"}
            </span>
            <FaPlus />
          </Typography>
        </MenuHandler>

        {
          login.permission && <MenuList className="w-min max-h-[80vh] overflow-y-scroll border-0 bg-indigo-900/95">
            {links.map(({ label, url, disabled }, key) => {

              if (login?.permission[disabled]) {
                return (
                  <Link to={url} key={key}>
                    <MenuItem className="flex items-center gap-3 text-gray-50 hover:text-gray-700">

                      <Typography
                        variant="small"
                        className="mb-1 font-normal "
                      >
                        <strong>{label}</strong>
                      </Typography>

                    </MenuItem>
                  </Link>
                )
              }

            })
            }
          </MenuList>
        }
      </Menu>

      <LanguajeSelector />

    </div>
  )
}

export default Buscador
