import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { findBoxes } from "@/redux/actions/boxes/boxesActions";
import { getAllProducts } from "@/redux/actions/products/productsActions";
import { getUserBydId } from "@/redux/actions/users/userActions";

import BoxDetail from "@/components/BoxDetail";
import ProductDetail from "@/components/Products/ProductDetail";

import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Typography
} from "@material-tailwind/react";

  import { FaUserPlus } from 'react-icons/fa';

  import { Link } from "react-router-dom";

  import { ProfileInfoCard } from "@/widgets/cards";
  
  export function Profile() {

    const dispatch = useDispatch();

    const user = useSelector(state => state.userById);
    const login = useSelector(state => state.login);
    const products = useSelector(state => state.allProducts);
    const {allBoxes} = useSelector(state => state.boxControl);
    const [datesBoxes, setDateBoxes] = useState([]);

    useEffect(()=>{
      dispatch(getUserBydId(login.id));
      dispatch(getAllProducts());
      dispatch(findBoxes({"userId":login.id}))
    },[])


    useEffect(()=>{


      let newArray = [];
      
      allBoxes?.data?.forEach(({date})=>{
        const dateBox = new Date(date);

        const newConfig = {
          date: `${dateBox.getDate()} / ${dateBox.getMonth() + 1} / ${dateBox.getFullYear()}`,
          hour: `${dateBox.getHours()}:${dateBox.getMinutes()}`
        }

        newArray.push(newConfig);
      })

      setDateBoxes(newArray);

    },[allBoxes])

    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`;

//INICIA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

    //Se crea un estado para abriri el cuadro de dialogo
    const [openBoxDetail, setOpenBoxDetail] = useState(false);

    //Se crea el manejador para abrir el formulario del chofer
    const handlerOpenBoxDetail = () => setOpenBoxDetail(!openBoxDetail)

    const [selectedBox, setSelectedBox] = useState({});

    const handlerBoxDetail = key => {

      setSelectedBox(allBoxes[key]);
      handlerOpenBoxDetail();

    }

//TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................
//INICIA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

    //Se crea un estado para abriri el cuadro de dialogo
    const [openProductDetail, setOpenProductDetail] = useState(false);

    //Se crea el manejador para abrir el formulario del chofer
    const handlerOpenProductDetail = () => setOpenProductDetail(!openProductDetail)

    const [selectedProduct, setSelectedProduct] = useState({});

    const handlerProductDetail = key => {
      setSelectedProduct(products[key]);
      handlerOpenProductDetail();

    }

//TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................
    
//COMIENZA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------
    //Se declara un state para setear animación
    const [getIn, setGetIn] = useState(false);

    //Se setea la animación al renderizarse
    useEffect(()=>{
        setGetIn(true);
    },[]);

    // Se declara el estilo de entrada
    const style = `opacity-0 transition-all duration-700 ease-in-out ${getIn ? 'opacity-100 ' : 'opacity-0 translate-y-32'}`

//TERMINA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------
    return (
      <div className={`w-full ${style}`}>

          <BoxDetail open={openBoxDetail} handlerOpen={handlerOpenBoxDetail} obj={selectedBox}/>
          <ProductDetail open={openProductDetail} handlerOpen={handlerOpenProductDetail} obj={selectedProduct}/>

        <div className="relative mt-8 h-72 w-full overflow-hidden rounded-xl bg-[url(../img/newHero.jpg)] bg-cover	bg-center">
          <div className="absolute inset-0 h-full w-full bg-black/75 flex items-center justify-center">
            <h1 className="text-pink-500 font-semibold text-2xl md:text-5xl text-center">
              Art•Mex Imports Corp
            </h1>
          </div>
        </div>
        <Card className=" -mt-20 mb-6 lg:mx-4 w-full">
          <CardBody className="p-4">
            <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col md:flex-row items-center md:gap-6">

                  <Typography variant="h5" color="blue-gray" className="mb-1">
                    {`${user.firstName} ${user.lastName}`}
                  </Typography>
                  <Typography
                    variant="small"
                    className="font-normal text-blue-gray-600 uppercase"
                  >
                    {user.Role.roleStack}
                  </Typography>
              </div>
              {
                login?.permission?.createUsers
                ?(
                  <Link to="/admin/usuario" className="text-indigo-900/90 rounded-lg border border-indigo-900/90 p-2">
                    <FaUserPlus className="-mt-1 mr-2 inline-block h-5 w-5 " />
                    Registrar Usuario
                  </Link>
                )
                :('')
              }

            </div>
            <div className="gird-cols-1 mb-12 grid gap-12 px-4 lg:grid-cols-2 xl:grid-cols-3">

              <ProfileInfoCard
                title="Informacion de Perfil"
                details={{
                  Nombre: `${user.firstName} ${user.lastName}`,
                  Usuario: user.userName,
                  Telefono: user.phone,
                  email: user.email,
                  Pais: user.Address.country,
                  Estado: user.Address.state,
                  Dirección: user.Address.address,
                  CP: user.Address.zipCode,
                  RFC: user.satId,
                  "Tel. emergencia": user.emergencyPhone,
                  "Situación civil": user.civilSituation,
                  "No. hijos": user.sons,
                  "Status": user.state ? 'Activo' : 'Inactivo',
                }}

              />

              {
                login?.permission?.createBoxes && allBoxes?.data[0]
                ? (
                  <article className="w-full">
                  <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                  Tus cajas
                  </Typography>
                  <ul className="flex flex-col items-start gap-6">
                  {
                      allBoxes.slice(0,5).map(({id},key)=>(
                          <li key={key} className="flex items-center justify-left gap-2 flex-wrap 
                          hover:bg-indigo-500/10 transition-all duration-300 hover:cursor-pointer
                          p-4 bg-indigo-500/5 rounded-md shadow-lg"
                          onClick={ ()=> handlerBoxDetail(key)}
                          >

                              <div className="flex items-center gap-2">
                                  <Typography className={parametrosStyle} variant="h6">
                                      {`BOX${id}`}
                                  </Typography>

                              </div>
                              <div className="flex items-center gap-2">
                                  <Typography className={`${nombreParametroStyle} w-fit`} variant="small">
                                     Fecha
                                  </Typography>

                                  <Typography className={`${parametrosStyle}`} variant="h6">
                                      {
                                        datesBoxes.length !== 0
                                        ? datesBoxes[key].date
                                        : ''
                                      }
                                  </Typography>
                              </div>
                              <div className="flex items-center gap-2">
                                  <Typography className={`${nombreParametroStyle} w-fit`} variant="small">
                                     Hora
                                  </Typography>

                                  <Typography className={`${parametrosStyle}`} variant="h6">
                                      {
                                        datesBoxes.length !== 0
                                        ? datesBoxes[key].hour
                                        : ''
                                      }
                                  </Typography>
                              </div>

                          </li>
                      ))
                  }
                  </ul>
              </article>
                )
                :('')
              }
            </div>
            <div className="px-4 pb-4">
              <Typography variant="h6" color="blue-gray" className="mb-2">
                Ultimos Productos
              </Typography>
              <div className="mt-6 grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-4">
                {products.slice(0,4).map(
                  ({ imageProduct, name, id, tipo},key) => (
                    <Card key={key} color="transparent" shadow={false}>
                      <CardHeader
                        floated={false}
                        color="gray"
                        className="mx-0 mt-0 mb-4 h-64 xl:h-40"
                      >
                        <img
                          src={imageProduct}
                          alt={name}
                          className="h-full w-full object-cover bg-center"
                        />
                      </CardHeader>
                      <CardBody className="py-0 px-1">
                        <Typography
                          variant="small"
                          className="font-normal text-blue-gray-500"
                        >
                         Producto #{id}
                        </Typography>
                        <Typography
                          variant="h5"
                          color="blue-gray"
                          className="mt-1 mb-2"
                        >
                          {name.replaceAll("@"," ")}
                        </Typography>
                        <Typography
                          variant="small"
                          className="font-normal text-blue-gray-500"
                        >
                          {tipo.replaceAll("@"," ")}
                        </Typography>
                      </CardBody>
                      <CardFooter className="mt-6 flex items-center justify-between py-0 px-1">

                          <Button variant="outlined" size="sm" color="indigo"
                          onClick={ () => handlerProductDetail(key)}>
                            Ver Producto
                          </Button>

                      </CardFooter>
                    </Card>
                  )
                )}
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    );
  }
  
  export default Profile;
  