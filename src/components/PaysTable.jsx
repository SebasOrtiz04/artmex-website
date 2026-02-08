//Importamos los hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

//Importamos lso componentes
import Loader from '../components/Loader';
import Derechos from '../components/Derechos';

//Importamos las acciones de redux
import {getAllProducts} from '../redux/actions/products/productsActions'
import { getAllPrices } from '@/redux/actions/prices/pricesActions';

//Importamos los componentes de material tailwind
import {
    Card,
    CardBody,
    CardFooter,
    Spinner,
    Typography,
    Button,
    Select,
    Option,
    Input
  } from "@material-tailwind/react";

//Importamos componentes de react-icons/fa
import{
  FaAngleLeft,
   FaAngleRight,
   FaCheckCircle,
   FaClock
} from 'react-icons/fa'
import TableLoader from './TableLoader';
import { allPays } from '@/redux/actions/pays/paysActions';
import PayDetail from './PayDetail';
  
const PaysTable = () => {

  //Declaramos el dispatch
  const dispatch = useDispatch();

  //Declaramos los estados de redux
  const loading = useSelector(state => state.loading);
  const products = useSelector(state => state.allProducts);
  const prices = useSelector(state => state.allPrices);
  const countries = useSelector(state => state.allCountries);
  const pays = useSelector(state => state.allPays);
  const languaje = useSelector(state => state.languaje)

  const [usaStates, setUsaStates] = useState([])
  useEffect(()=>{
    if(countries.length !== 0){

        const usa = countries.find(country => country.name === "USA");

        if(usa){
            setUsaStates(usa.state)
        }
    }
  },[countries])

  //Despachamos las cajas
  useEffect(()=>{
    dispatch(allPays({}))
  },[dispatch]);

  useEffect(()=>{
    console.log(pays)
  },[pays])

  //Declaramos el loader
  const [loader, setLoader] = useState(null);

  //Actualizamos el loader
  useEffect(()=>{
    loading ? setLoader(<Spinner className="h-4 w-4" color="indigo"/>) : setLoader("Aplicar");
  },[loading]);
  
//LOGICA PÁGINACIÓN-----------------------------

  //Declaración states de páginación
  const [selectedPage, setSelectedPage] = useState(0);
  const [elementsOnPage, setElementsOnPages] = useState(10);
  const [numberOfPages, setNumberOfPages] = useState(Math.ceil(pays.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])

  const[filtro, setFiltro] = useState({
    "paymentId": ""
  })

  //Actualización del número de páginas
  useEffect(()=>{
    setNumberOfPages(Math.ceil(pays.length/elementsOnPage))
  },[pays,filtro])

  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((el,key)=>firstDisplayedPage + key+1 > numberOfPages 
      ? null 
      :firstDisplayedPage + key+1))     
    )
  },[firstDisplayedPage,pays, numberOfPages])

  //Actualización de los elementos de la páginación
  useEffect(()=>{
    let newArray = []
    for(let i=selectedPage*elementsOnPage;i<selectedPage*elementsOnPage+elementsOnPage;i++){
      if(pays[i])newArray.push(pays[i])
    }
    setPagination(newArray)
  },[selectedPage,pays])

  //Manejador para umentar los selectores de página
  const handleFfirstDisplayedPageIncrement = (()=>{
    let newValue = firstDisplayedPage+1
    setFirstDisplayedPage(newValue)
  })

  //Mánejador para decrementar los selectores de página
  const handleFirstDisplayedPageDecrement = (()=>{
    let newValue = firstDisplayedPage-1
    setFirstDisplayedPage(newValue)
  })

  //Manejador para seleccionar una página
  const handleSelectPage = (value => {
    setSelectedPage(value)
  })

//TERMINA LOGICA PÁGINACIÓN-----------------------------


//COMIENZA LA LÓGICA DEL FILTRO..........................

//Se actualiza la tabla al cambio del filtro
useEffect(()=>{
  handleFilter();
},[filtro])

//Se crea el controlador del input tipo text
const handleInputText = e => {
  
  //Se hace una copia del objeto modificando la propiedad indicada
  let newConfig = {
    ...filtro,
    [e.target.name]:e.target.value
  }

  //Se setea el filtro
  setFiltro(newConfig)
}

//Se crea el controlador del input select
const handleSelect = (e,name)=>{
  //Se hace una copia del objeto modificando la propiedad indicada
  let newConfig ={
    ...filtro,
    [name]:e
  }

  //Se setea el filtro
  setFiltro(newConfig)
}

  //Manejador del filtro
  const handleFilter = () => dispatch(allPays(filtro));

  //Manejador borrar filtro
  const handleDeleteFilter = () => {

    //Seteamos el estado del filtro
    setFiltro({
        "paymentId": ""
      })

    //Despachamos todos los usuarios
    dispatch(getAllPrices({}));
  }

//TERMINA LA LÓGICA DEL FILTRO..........................

//INICIA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

    //Se crea un estado para abriri el cuadro de dialogo
    const [openDetail, setopenDetail] = useState(false);

    //Se crea el manejador para abrir el formulario del chofer
    const handlerOpenDetail = () => setopenDetail(!openDetail)

    //Al cerrarce el dialogo de choferes se actualizan los choferes
    useEffect(()=>{
        // if(!openDetail)dispatch(allTrailers())
    },[openDetail])

    const [selectedObject, setSelectedObject] = useState({});

    const handlerDetail = key => {

      setSelectedObject(pagination[key]);
      handlerOpenDetail();

    }

//TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................  
  

  return (

    //Contenedor padre
    <div className="mt-5">

      <PayDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

      {/* Contenedor main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">

        
        {
          loading

          ?

          <TableLoader/>

          :

          <div className="w-full lg:w-4/5">

          {/* Se declara el contenedor de la páginación superior */}
          <div className="flex justify-start items-center gap-2 pl-4 text-gray-600">

            {/* Titulo de la paginación */}
            <Typography>
                  Página:
            </Typography>

            {/* Flecha izquierda para recorrer los selectores de páginas */}
            <FaAngleLeft 
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage === 0 ? 'hidden' :''}`}
            onClick={handleFirstDisplayedPageDecrement}
            />

            {/* Se iteran los selectores de página a mostrar */}
            {displayedPages.map((el,key)=>(
              <Typography 
              key={key}
              className={`${selectedPage+1 === el ? 'text-pink-900 font-bold' : ''}
              hover:cursor-pointer hover:text-indigo-500 transform-colors duration-300`}
              onClick={e=>handleSelectPage(el-1)}
              >
                {el}
              </Typography>
            ))}

            {/* Flecha derecha para recorrer los selectores de página */}
            <FaAngleRight
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
            onClick={handleFfirstDisplayedPageIncrement}
            />

          </div>
        
          {/* Card de la tabla */}
          <Card className="my-2">

            {/* Cuerpo del card */}
            <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
              
              {/* Tabla de cajas */}
              <table className="w-full min-w-[640px] table-auto">
                
                {/* Cabezera de la tabla de cajas */}
                <thead>

                  {/* Array de los titulos de la tabla */}
                  <tr>
                    {[
                        "",
                        languaje.value === "En" ? "Payment " : "Pago",
                        languaje.value === "En" ? "Date " : "Fecha", 
                        languaje.value === "En" ? "Payed " : "Abonado", 
                        languaje.value === "En" ? "Total Payed " : "Total Pagado",
                        
                    ].map((el,key) => (
                      
                      <th
                      key={key}
                      className="border-b border-blue-gray-50 py-3 px-5 text-left"
                      >

                        <Typography
                        variant="small"
                        className="text-[11px] font-bold uppercase text-blue-gray-400"
                        >
                          {el}
                        </Typography>
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Cuerpo de la tabla */}
                <tbody>

                  {/* Se itera la páginación */}
                  {pagination.reverse().
                  map(
                    ({ id,Payment,PaymentId,payAmmount,date}, key) => {
                      const className = `py-3 px-5 ${
                        key === pagination.length - 1
                          ? ""
                          : "border-b border-blue-gray-50"
                      }`;

                      const fecha = new Date(date);

                      return (

                        // Fila del precio
                        <tr key={key} 
                        onClick={e => handlerDetail(key)}
                            className={`hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300 
                            ${Payment && Payment.debtAmmount < 0.5 ? 'bg-green-400/10' : 'bg-yellow-400/10'}`}
                        >
                          
                          {/* Columna del numero de caja y usuario que la creó */}
                          <td className={className}>
                            <div className="flex items-center gap-4">

                              {/* Contenedor del número de tabla y nombre de usuario */}
                              <div>
                                {
                                    Payment && Payment.debtAmmount < 0.5

                                    ?

                                    <FaCheckCircle className='text-green-600 text-xl'/>

                                    :

                                    <FaClock className='text-yellow-600 text-xl'/>
                                }
                              </div>
                            </div>
                          </td>
                          
                          {/* Columna del numero de caja y usuario que la creó */}


                          <td className={className}>
                          <div>
                                <Typography
                                  variant="small"
                                  color="blue-gray"
                                  className="font-semibold"
                                >
                                  {languaje.value === 'En' ? 'Sale' : 'Venta'}#
                                  {Payment && Payment.SaleId}
                                </Typography>
                                <Typography className="text-xs font-normal text-blue-gray-500">
                                {languaje.value === 'En' ? 'Payment' : 'Abono'} #{id}
                                </Typography>
                              </div>
                          </td>

                          {/* Columna del destino */}
                          <td className={`${className} `}>
                            <Typography
                            className=" text-indigo-900 flex flex-col text-sm"
                            >
                                {`${fecha.getDate()} / ${fecha.getMonth() + 1 } / ${fecha.getFullYear()}`}
                            </Typography>
                          </td>

                          {/* Columna del destino */}
                          <td className={`${className}`}>

                            <div className='flex items-baseline gap-1'>
                            <Typography variant="h5"
                            className=" text-indigo-900 flex flex-col"
                            >
                                {payAmmount && payAmmount}
                            </Typography>
                            Usd
                            </div>

                          </td>

                          {/* Columna del destino */}
                          <td className={`${className} `}>

                            <div className='flex items-baseline gap-1'>
                            <Typography variant="h5"
                            className=" text-indigo-900 flex flex-col"
                            >
                                {Payment && Payment.totalAmmountPay.toFixed(2)}
                            </Typography>
                            Usd
                            </div>

                          </td>


                        </tr>
                      );
                    }
                  )}
                </tbody>
              </table>
            </CardBody>
          </Card>

          {/* Contenedor de la paginación inferior */}
          <div className="flex justify-center items-center gap-2 pl-4 pb-6 text-gray-600 w-full">
            
            {/* Flecha izquierda selectores de pagina */}
            <FaAngleLeft 
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage === 0 ? 'hidden' :''}`}
            onClick={handleFirstDisplayedPageDecrement}
            />

            {/* Se iteran los selectores de página */}
            {displayedPages.map((el,key)=>(
              <Typography 
              key={key}
              className={`${selectedPage+1 === el ? 'text-pink-900 font-bold' : ''}
              hover:cursor-pointer hover:text-indigo-500 transform-colors duration-300`}
              onClick={e=>handleSelectPage(el-1)}
              >
                {el}
              </Typography>
            ))}

            {/* Flecha a la derecha para recorrer los selectores de página */}
            <FaAngleRight
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
            onClick={handleFfirstDisplayedPageIncrement}
            />

          </div>
        </div>

        }
        

        {/* Se declara el contenedor del filtro */}
        <div className="pr-2 flex items-center mt-10 w-full lg:w-fit">

          {/* Se declara el card para los filtros   */}
          <Card className="p-2 w-full md:w-1/2 lg:w-full">

            {/* Se declara el formulario */}
            <form >

              {/* Se declara el grupo  */}
              <fieldset>

                {/* Se declara la leyenda del grupo */}
                <legend className="text-indigo-900 p-2">
                  Filtro
                </legend>

                {/* Se declara el contenedor de los inputs */}
                <div className="flex flex-col gap-2 items-center border-b-gray-300 border-b pb-2 mb-2">

                  {/* Se declara el input para el nombre */}
                  <Input label={languaje.value === "En" ? "Pay Id" : "Id Pago"} color="indigo" 
                  name="paymentId" value={filtro.paymentId}
                  onChange={e=>handleInputText(e)}
                  />
                  {/* Se declara el selector del estado */}
                  {/* <Select label="Estado" color="indigo" 
                  onChange={e=>handleSelect(e,'stateName')}
                  value={filtro.stateName}
                  >
                    {
                      usaStates.map((el,key)=>(
                        <Option key={key} value={el}>{el}</Option>
                      ))
                    }
                  </Select>   */}

                </div>
              </fieldset>

            </form>

            <CardFooter>
              {/* Contenedor de los botones */}
              <div className="grid grid-cols-1 w-full">
                
                {/* Se declara el boton para ejecutar el filtro */}
                <Button variant="text" color="indigo"
                className="text-indigo-900 w-full text-center"
                onClick={handleDeleteFilter}
                >
                  Borrar
                </Button>

                {/* Se declara el boton para borrar el filtro */}
                <Button color="indigo"
                className="bg-indigo-900 text-indigo-50 w-full flex justify-center text-center"
                onClick={handleFilter} disabled={loading}
                >
                  {loader}
                </Button>

              </div>
            </CardFooter>
          </Card>
        </div>     
      </main>      


      <Derechos/>

    </div>
  )
}

export default PaysTable