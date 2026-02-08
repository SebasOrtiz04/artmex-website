import react,{useState, useEffect} from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {useSelector, useDispatch} from 'react-redux'

//Importamos las acciones de redux
import {logOut} from '../redux/actions/users/userActions'

import {
  Card,
  Typography,
  List,
  ListItem,
  ListItemPrefix,
  ListItemSuffix,
  Chip,
  Accordion,
  AccordionHeader,
  AccordionBody,
  Alert,
} from "@material-tailwind/react";

import {
  PresentationChartBarIcon,
  ShoppingBagIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  InboxIcon,
  PowerIcon,
} from "@heroicons/react/24/solid";

import {
  ChevronRightIcon,
  ChevronDownIcon,
  CubeTransparentIcon,
} from "@heroicons/react/24/outline";

//Importamos los componentes de react-icons/fa
import { 
    FaSignOutAlt,
    FaUserAlt,
    FaHandSparkles,
    FaDemocrat,
    FaDollyFlatbed,
    FaBox,
    FaBoxes,
    FaWarehouse,
    FaTruckMoving,
    FaUserTie,
    FaRegTrashAlt,
    FaUndo,
    FaBars,
    FaArrowRight,
    FaQrcode,
    FaClipboardList
  } from 'react-icons/fa';

export default function SideBar() {
    
    //Se asigna el dispatch
    const dispatch = useDispatch()
    
    //Se asigna la navegación
    const navigate = useNavigate()
    
    //Declaración de las rutas del nav
    const [links,setLinks] = useState([
        {
            group:"Personas",
            icon:<FaUserAlt/>,
            list:[
                {
                    label : 'Usuarios',
                    url:'/admin/usuarios'
                  },
                  {      
                    label : 'Artesanos',
                    url:'/admin/artesanos'
                  },
                  {
                    label:'Clientes',
                    url:'/admin/clientes'
                  },
            ]
        },
        {
            group:"Mercancia",
            icon:<FaBoxes/>,
            list:[
                {
                    label: 'Productos',
                    url: '/admin/productos'
                },
                {
                    label:'Lotes',
                    url: '/admin/lotes'
                },
                {
                    label:'Empaque',
                    url:'/admin/empaque'
                },
                {
                    label:'Entarimado',
                    url:'/admin/tarimas'
                },
                {
                    label:'Scrapt',
                    url:'/admin/scrapt'
                },
                {
                    label:'Devoluciones',
                    url:'/admin/devoluciones'
                },
            ]
        },
        {
            group:"Lógistica",
            icon:<FaTruckMoving/>,
            list:[
                {
                    label:'Almacenes',
                    url:'/admin/almacenes'
                },
                {
                    label:'Traspaleo',
                    url:'/admin/traspaleo'
                },
            ]
        },
        {
            group:"Ventas",
            icon:<FaClipboardList/>,
            list:[
                {
                    label:'Pedidos',
                    url:'/admin/pedidos'
                },
                {
                    label:'Ventas',
                    url:'/admin/pedidos'
                },
            ]
        },
        {
            group:"Etiquetas",
            icon:<FaQrcode/>,
            url:'/admin/etiquetas',
            list:[]
        }
    ])

    const [menu, setMenu] = useState(false)

    const handlerMenu = () => {
        setMenu(!menu)
    }


  const width = Math.max(
    window.innerWidth,
    document.documentElement.clientWidth
  );
  
  return (

<Card className={`absolute  top-4 transition-all duration-300 right-0
    h-[calc(100vh-2rem)] w-full 2xl:max-w-[20%] max-w-[80%]
    p-4 shadow-xl bg-pink-400 ${width > 1320 ? "" : menu ? "translate-x-[-calc(80vw)]" : " translate-x-[calc(80vw)]" }
    2xl:left-4 2xl:translate-x-0
    2xl:bg-pink-700/50 shadow-blue-gray-900/5`}
    >
        {/* //Logo y url hacia /admin */}
        <Link to = '/admin' 
        className=" w-full flex justify-center items-center my-5"
        >
            <img src="../img/logo.png" 
            alt="logo" className="w-28 h-28"
            />
            
        </Link>
        <List>
            {
                links.map(({group,list,icon,url}, key)=>{
                    
                    if(list.length === 0){
                        return(
                            <Link to={url}>
                                <ListItem className="text-gray-50 hover:text-gray-700">

                                    <ListItemPrefix>
                                        {icon}
                                    </ListItemPrefix>
                                    
                                        {group}
                                </ListItem>
                            </Link>

                        )
                    } else return(
                        <Accordion key={key}
                        open={open === key+1}
                        icon={
                            <ChevronDownIcon
                            strokeWidth={2.5}
                            className={`mx-auto h-4 w-4 transition-transform ${open === key+1 ? "rotate-180" : ""}`}
                            />
                        }
                        >
                            <ListItem className="p-0" selected={open === key+1}>
                                <AccordionHeader onClick={() => handleOpen(key+1)} className="border-b-0 p-3 text-gray-50 hover:text-gray-700">
                                
                                    <ListItemPrefix>
                                        {icon}
                                    </ListItemPrefix>
                                
                                    <Typography className="mr-auto font-normal">
                                        {group}
                                    </Typography>
                                </AccordionHeader>
                            </ListItem>
            
                            <AccordionBody className="py-1">
                            <List className="p-0">
                                {
                                    list.map(({label,url},key)=>(
                                        <Link to={url} key={key}>
                                                                          
                                            <ListItem className="text-gray-50">

                                                <ListItemPrefix>
                                                    <ChevronRightIcon strokeWidth={3} className="h-3 w-5 " />
                                                </ListItemPrefix>

                                                {label}
                                            </ListItem>
                              
                                        </Link>
                                    ))
                                }
                                </List>
                            </AccordionBody>
            
                        </Accordion>
                    )
                })
            }
            
            <hr className="my-2 border-gray-50" />


        <ListItem>
          <ListItemPrefix>
            <Cog6ToothIcon className="h-5 w-5" />
          </ListItemPrefix>
          Settings
        </ListItem>
        <ListItem onClick={e=> handleLogOut()}>
          <ListItemPrefix>
            <PowerIcon className="h-5 w-5" />
          </ListItemPrefix>
          Cerrar sesión
        </ListItem>
      </List>


    </Card>


  );
}