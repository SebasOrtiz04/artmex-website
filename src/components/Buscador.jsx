import { Link } from "react-router-dom";
import {
  Typography,
  Button,
  IconButton,
   Menu,
  MenuHandler,
  MenuList,
  MenuItem,
  Avatar,
} from "@material-tailwind/react";
import {
  UserCircleIcon,
  Cog6ToothIcon,
  BellIcon,
  ClockIcon,
  CreditCardIcon,
} from "@heroicons/react/24/solid";
import {
  setOpenConfigurator,
  } from "@/context";

const Buscador = () => {
  return (
    <div className="w-full h-32 flex items-center justify-center">
        <div className="bg-neutral-100 h-12 w-2/3 shadow-md rounded-lg flex ">
            <input type="text"
            placeholder="Buscar, ejemp: Administrador, serial"
            className="bg-neutral-100 h-12 w-5/6 p-3 rounded-l-lg placeholder-rose-300
            border-r-pink-200 border-r-2" />
            <Button
              variant="text"
              color="blue-gray"
              className="items-center w-1/6 h-full px-4 rounded-none rounded-r-lg"
            >
              Buscar
            </Button>
        </div>
      <div className = "flex items-center mr-auto md:mr-4 md:w-56">
      <Link to="/admin/profile">
            <Button
              variant="text"
              color="blue-gray"
              className="hidden items-center gap-1 px-4 xl:flex"
            >
              <UserCircleIcon className="h-5 w-5 text-blue-gray-500" />
              Perfil
            </Button>
            <IconButton
              variant="text"
              color="blue-gray"
              className="grid xl:hidden"
            >
               <Menu></Menu>
              <UserCircleIcon className="h-5 w-5 text-blue-gray-500" />
            </IconButton>
          </Link>
          
          <Menu>
          <MenuHandler>
          <IconButton
            variant="text"
            color="blue-gray"
            onClick={() => setOpenConfigurator(dispatch, true)}
          >
            <Cog6ToothIcon className="h-5 w-5 text-blue-gray-500" />
          </IconButton>
          </MenuHandler>
          <MenuList className="w-min border-0">
              <MenuItem className="flex items-center gap-3">
                  <div>
                    <Link to="register-worker">
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="mb-1 font-normal"
                  >
                    <strong>Registrar empleado</strong>
                  </Typography>
                  </Link>
                  </div>
              </MenuItem>
              <MenuItem className="flex items-center gap-4">
              <div>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="mb-1 font-normal"
                  >
                    <strong>Registrar Lote</strong>
                  </Typography>
                  </div>
              </MenuItem>
              <MenuItem className="flex items-center gap-4">
              <div>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="mb-1 font-normal"
                  >
                    <strong>Registrar venta</strong>
                  </Typography>
                  </div>
              </MenuItem>
            </MenuList>          
          </Menu>
          <Menu>
            <MenuHandler>
              <IconButton variant="text" color="blue-gray">
                <BellIcon className="h-5 w-5 text-blue-gray-600" />
              </IconButton>
            </MenuHandler>
            <MenuList className="w-max border-0">
              <MenuItem className="flex items-center gap-3">
                <Avatar
                  src="https://previews.123rf.com/images/alexwhite/alexwhite1504/alexwhite150400945/38288185-d%C3%B3lar-icono-verde-signo-d%C3%B3lar.jpg"
                  alt="item-1"
                  size="sm"
                  variant="circular"
                />
                <div>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="mb-1 font-normal"
                  >
                    <strong>Nueva venta</strong> Cliente Laur
                  </Typography>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="flex items-center gap-1 text-xs font-normal opacity-60"
                  >
                    <ClockIcon className="h-3.5 w-3.5" /> 13 minutes ago
                  </Typography>
                </div>
              </MenuItem>
              <MenuItem className="flex items-center gap-4">
                <Avatar
                  src="https://cdn.shopify.com/s/files/1/0399/8685/6102/products/Caja1030x18x16_Cerrada800x800_1440x.jpg"
                  alt="item-1"
                  size="sm"
                  variant="circular"
                />
                <div>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="mb-1 font-normal"
                  >
                    <strong>Nuevo lote</strong> por Empleado
                  </Typography>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="flex items-center gap-1 text-xs font-normal opacity-60"
                  >
                    <ClockIcon className="h-3.5 w-3.5" /> 1 day ago
                  </Typography>
                </div>
              </MenuItem>
              <MenuItem className="flex items-center gap-4">
              <Avatar
                  src="https://www.kindpng.com/picc/m/572-5724947_barco-de-carga-icono-hd-png-download.png"
                  alt="item-1"
                  size="sm"
                  variant="circular"
                />               
                <div>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="mb-1 font-normal"
                  >
                   <strong>Exportacion</strong> desde Veracruz
                  </Typography>
                  <Typography
                    variant="small"
                    color="blue-gray"
                    className="flex items-center gap-1 text-xs font-normal opacity-60"
                  >
                    <ClockIcon className="h-3.5 w-3.5" /> 2 days ago
                  </Typography>
                </div>
              </MenuItem>
            </MenuList>
          </Menu>
      </div>
    </div>
  )
}

export default Buscador
