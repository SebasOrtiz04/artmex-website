//Importamos los hooks
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

//Importamos los componentes
import Header from "../Header";


//Importamos las acciones de redux
import { logOut } from '../../redux/actions/users/userActions';

import {
    Accordion,
    AccordionBody,
    AccordionHeader,
    Card,
    List,
    ListItem,
    ListItemPrefix,
    Typography,
} from "@material-tailwind/react";

import {
    PowerIcon,
} from "@heroicons/react/24/solid";

import {
    ChevronDownIcon,
    ChevronRightIcon,
} from "@heroicons/react/24/outline";

//Importamos los componentes de react-icons/fa
import {
    FaBars,
    FaBoxes,
    FaCashRegister,
    FaChartBar,
    FaQrcode,
    FaTruckMoving,
    FaUserAlt
} from 'react-icons/fa';



const Layout = () => {

    //Declaracion de hooks de react-router-dom
    const location = useLocation();
    const navigate = useNavigate();

    const scrollRef = useRef(null);

    //Declaración del dispatch
    const dispatch = useDispatch();

    //Declaración del token de sesión
    let token = useSelector(state => state.token)
    const login = useSelector(state => state.login)
    const languaje = useSelector(state => state.languaje)

    //Redireccionamiento en caso de no tener token
    useEffect(() => {
        if (token === "")
            navigate('/auth/sign-in')
    }, [])


    //Se declara el estado para el menú móvil
    const [menu, setMenu] = useState(false)

    //Ocultar el menu
    useEffect(() => {
        setMenu(false);
    }, [location.pathname])

    //Ocultar el menu
    useEffect(() => {
        scrollRef.current.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, [location.search])

    //Manejador mostrar menú
    const handlerMenu = () => setMenu(!menu)

    //Declaración de las rutas del nav
    const [links, setLinks] = useState([

        {
            group: "Mercancia",
            icon: <FaBoxes />,
            list: [
                {
                    label: 'Artesanos',
                    url: '/admin/artesanos',
                    access: false
                },
                {
                    label: 'Productos',
                    url: '/admin/productos',
                    access: false
                },
                {
                    label: 'Lotes',
                    url: '/admin/lotes',
                    access: false
                },
                {
                    label: 'Empaque',
                    url: '/admin/empaque',
                    access: false
                },
                {
                    label: 'Entarimado',
                    url: '/admin/tarimas',
                    access: false
                },
                {
                    label: 'Scrap',
                    url: '/admin/scrapt',
                    access: false
                },
                {
                    label: 'Devoluciones',
                    url: '/admin/devoluciones',
                    access: false
                },
            ],
            access: true
        },
        {
            group: "Lógistica",
            icon: <FaTruckMoving />,
            list: [
                {
                    label: 'Almacenes',
                    url: '/admin/almacenes',
                    access: false
                },
                {
                    label: 'Cargas',
                    url: '/admin/traspaleo',
                    access: false
                },
                {
                    label: 'Tránsito',
                    url: '/admin/transitos',
                    access: false
                },
                {
                    label: 'Descargas',
                    url: '/admin/descargas',
                    access: false
                },

            ],
            access: true
        },
        {
            group: "Ventas",
            icon: <FaCashRegister />,
            list: [
                {
                    label: 'Ventas',
                    url: '/admin/ventas',
                    access: false
                },
                {
                    label: 'Pagos',
                    url: '/admin/pagos',
                    access: false
                },
                {
                    label: 'Precios',
                    url: '/admin/precios',
                    access: false
                },
                {
                    label: 'Pedidos',
                    url: '/admin/pedidos',
                    access: false
                },
                {
                    label: 'Clientes',
                    url: '/admin/clientes',
                    access: false
                },
            ],
            access: true
        },
        {
            group: "Usuarios",
            icon: <FaUserAlt />,
            url: '/admin/usuarios',
            list: [],
            access: true
        },
        {
            group: "Dashboard",
            icon: <FaChartBar />,
            url: '/admin/dashboard',
            list: [],
            access: true
        },
        {
            group: "Etiquetas",
            icon: <FaQrcode />,
            url: '/admin/etiquetas',
            list: [],
            access: true
        },
    ])

    useEffect(() => {


        if (login.permission)
            setLinks([
                {
                    group: languaje.value === "En" ? "Merchandise" : "Mercancia",
                    icon: <FaBoxes />,
                    list: [
                        {
                            label: languaje.value === "En" ? "Artisans" : 'Artesanos',
                            url: '/admin/artesanos',
                            access: login.permission.seeArtisans
                        },
                        {
                            label: languaje.value === "En" ? "Products" : 'Productos',
                            url: '/admin/productos',
                            access: login.permission.seeProducts
                        },
                        {
                            label: languaje.value === "En" ? "Lots" : 'Lotes',
                            url: '/admin/lotes',
                            access: login.permission.seeLotes
                        },
                        {
                            label: languaje.value === "En" ? "Packing" : 'Empaque',
                            url: '/admin/empaque',
                            access: login.permission.seeBoxes
                        },
                        {
                            label: languaje.value === "En" ? "Parquet" : 'Entarimado',
                            url: '/admin/tarimas',
                            access: login.permission.seeTarimas
                        },
                        {
                            label: languaje.value === "En" ? "Scrap" : 'Scrap',
                            url: '/admin/scrapt',
                            access: login.permission.seeScrapt
                        },
                        {
                            label: languaje.value === "En" ? "Returns" : 'Devoluciones',
                            url: '/admin/devoluciones',
                            access: login.permission.seeReturns
                        },
                    ],
                    access:
                        login?.permission?.seeArtisans
                        ||
                        login?.permission?.seeProducts
                        ||
                        login?.permission?.seeLotes
                        ||
                        login?.permission?.seeBoxes
                        ||
                        login?.permission?.seeTarimas
                        ||
                        login?.permission?.seeScrapt
                        ||
                        login?.permission?.seeReturns

                },
                {
                    group: languaje.value === "En" ? "Logistics" : "Logística",
                    icon: <FaTruckMoving />,
                    list: [
                        {
                            label: languaje.value === "En" ? "Warehouses" : 'Almacenes',
                            url: '/admin/almacenes',
                            access: login.permission.seeStore
                        },
                        {
                            label: languaje.value === "En" ? "Loads" : 'Cargas',
                            url: '/admin/traspaleo',
                            access: login.permission.seeCharges
                        },
                        {
                            label: languaje.value === "En" ? "Transits" : 'Tránsito',
                            url: '/admin/transitos',
                            access: login.permission.seeTransits
                        },
                        {
                            label: languaje.value === "En" ? "UnLoads" : 'Descargas',
                            url: '/admin/descargas',
                            access: login.permission.seeUnCharges
                        },

                    ],
                    access:
                        login?.permission?.seeStore
                        ||
                        login?.permission?.seeCharges
                        ||
                        login?.permission?.seeTransits
                        ||
                        login?.permission?.seeUnCharges

                },
                {
                    group: languaje.value === "En" ? "Sales" : "Ventas",
                    icon: <FaCashRegister />,
                    list: [
                        {
                            label: languaje.value === "En" ? "Sales" : 'Ventas',
                            url: '/admin/ventas',
                            access: login.permission.seeSales
                        },
                        {
                            label: languaje.value === "En" ? "Payments" : 'Pagos',
                            url: '/admin/pagos',
                            access: login.permission.seePays
                        },
                        {
                            label: languaje.value === "En" ? "Prices" : 'Precios',
                            url: '/admin/precios',
                            access: login.permission.seePrices
                        },
                        {
                            label: languaje.value === "En" ? "Orders" : 'Pedidos',
                            url: '/admin/pedidos',
                            access: login.permission.seePedidos
                        },
                        {
                            label: languaje.value === "En" ? "Customers" : 'Clientes',
                            url: '/admin/clientes',
                            access: login.permission.seeClients
                        },
                    ],
                    access:
                        login?.permission?.seeSales
                        ||
                        login?.permission?.seePays
                        ||
                        login?.permission?.seePrices
                        ||
                        login?.permission?.seePedidos
                        ||
                        login?.permission?.seeClients
                },
                {
                    group: languaje.value === "En" ? "Users" : "Usuarios",
                    icon: <FaUserAlt />,
                    url: '/admin/usuarios',
                    list: [],
                    access: login.permission.seeUsers
                },
                {
                    group: "Dashboard",
                    icon: <FaChartBar />,
                    url: '/admin/dashboard',
                    list: [],
                    access: login.permission.seeDashboard
                },
                {
                    group: languaje.value === "En" ? "Labels" : "Etiquetas",
                    icon: <FaQrcode />,
                    url: '/admin/etiquetas',
                    list: [],
                    access: login.permission.createReprint
                }
            ])
    }, [languaje])

    const [open, setOpen] = useState(0);

    const handleOpen = (value) => {
        setOpen(open === value ? 0 : value);
    };

    //Manejador logout
    const handleLogOut = e => {
        dispatch(logOut());
        navigate('/auth/sign-in');
    }

    return (
        <div className="flex h-screen w-screen 
        items-stretch justify-center 2xl:justify-end 
        overflow-hidden bg-gradient-to-t from-indigo-500/5 
        to-pink-500/5 relative">

            <Card
                className={`absolute  top-4 transition-all duration-300 right-0
                h-[calc(100vh-2rem)] w-full max-w-[90%] sm:max-w-[60%] md:max-w-[35%] lg:max-w-[25%] 2xl:max-w-[20%]
                p-4 bg-indigo-900/95 ${menu ? "" : " translate-x-full"}
                 z-50 overflow-y-scroll overflow-x-hidden
                2xl:bg-indigo-900/50 `
                }
            >

                {/* //Logo y url hacia /admin */}
                <Link to='/admin' className=" w-full flex justify-center items-center my-5">
                    <img src="../img/logo.png" alt="logo" className="w-28 h-28" />
                </Link>

                <List>
                    {
                        links.map(({ group, list, icon, url, access }, key) => {

                            if (list.length === 0)
                                return (

                                    access && (

                                        <Link key={key} to={url}>
                                            <ListItem className="text-gray-50 hover:text-gray-700">

                                                <ListItemPrefix>
                                                    {icon}
                                                </ListItemPrefix>

                                                {group}
                                            </ListItem>
                                        </Link>
                                    )

                                )

                            return (

                                access && (
                                    <Accordion key={key}
                                        open={open === key + 1}
                                        icon={
                                            <ChevronDownIcon
                                                strokeWidth={2.5}
                                                className={`mx-auto h-4 w-4 transition-transform ${open === key + 1 ? "rotate-180" : ""}`}
                                            />
                                        }
                                    >
                                        <ListItem className="p-0" selected={open === key + 1}>
                                            <AccordionHeader onClick={() => handleOpen(key + 1)} className="border-b-0 p-3 text-gray-50 hover:text-gray-700">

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
                                                    list.map(({ label, url, access }, key) => (

                                                        access

                                                            ?

                                                            <Link to={url} key={key}>

                                                                <ListItem className="text-gray-50">

                                                                    <ListItemPrefix>
                                                                        <ChevronRightIcon strokeWidth={3} className="h-3 w-5 " />
                                                                    </ListItemPrefix>

                                                                    {label}
                                                                </ListItem>

                                                            </Link>

                                                            : ''

                                                    ))
                                                }
                                            </List>
                                        </AccordionBody>

                                    </Accordion>
                                )
                            )
                        })
                    }

                    <hr className="my-2 border-gray-50" />

                    <ListItem onClick={() => handleLogOut()} className="text-gray-50 hover:text-gray-700">
                        <ListItemPrefix>
                            <PowerIcon className="h-5 w-5" />
                        </ListItemPrefix>
                        {languaje.value === "En" ? "Log Out" : "Cerrar sesión"}
                    </ListItem>
                    <Typography variant="small" className="w-full text-right mt-4 text-gray-50/60">
                        v.1.9 Beta
                    </Typography>
                </List>


            </Card>

            <div className="flex flex-col items-center w-full ">

                <Header />

                <main ref={scrollRef} className="overflow-y-scroll w-full h-full px-10">
                    <Outlet />
                </main>
            </div>

            <div
                className="absolute bottom-16 right-10 shadow-xl opacity-60
                flex justify-center items-center text-5xl text-pink-900
                z-50"
                onClick={handlerMenu}
            >
                <FaBars />
            </div>

        </div>
    )
}

export default Layout