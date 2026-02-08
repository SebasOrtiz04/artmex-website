//Importamos los hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

//Importamos lso componentes
import Loader from '../components/Loader';
import Derechos from '../components/Derechos'
import TarimaDetail from './TarimaDetail';

//Importamos las acciones de redux
import {getAllTarimas, filterTarimas} from '../redux/actions/tarimas/tarimasActions'
import {getAllUsers} from '../redux/actions/users/userActions'

//Importamos los componentes de material tailwind
import {
    Card,
    CardBody,
    Typography,
    Input,
    Select,
    Option,
    Button
  } from "@material-tailwind/react";

//Importamos componentes de react-icons/fa
import{
  FaAngleLeft,
   FaAngleRight
} from 'react-icons/fa'
  
const TarimasByStore = ({storeId}) => {

  //Declaramos el dispatch
  const dispatch = useDispatch();

  //Declaramos los estados de redux
  const loading = useSelector(state => state.loading);
  const tarimas = useSelector(state=> state.allTarimas);
  const users = useSelector(state => state.allUsers);
  const languaje = useSelector(state => state.languaje);



//COMIENZA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------

    //Se declara un state para setear animación
    const [getIn, setGetIn] = useState(false);

    //Se setea la animación al renderizarse
    useEffect(()=>{
        setGetIn(true);
    },[]);

    // Se declara el estilo de entrada
    const style = `opacity-0 transition-all duration-700 ease-in-out ${getIn ? 'opacity-100' : ''}`

//TERMINA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------

//Declaramos el loader
  const [loader, setLoader] = useState(null);

  //Actualizamos el loader
  useEffect(()=>{
    loading ? setLoader(<Loader/>) : setLoader(null);
  },[loading]);
  
//LOGICA PÁGINACIÓN-----------------------------

  //Declaración states de páginación
  const [selectedPage, setSelectedPage] = useState(0);
  const [elementsOnPage, setElementsOnPages] = useState(10);
  const [numberOfPages, setNumberOfPages] = useState(Math.ceil(tarimas.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])

  //Actualización del número de páginas
  useEffect(()=>{
    setNumberOfPages(Math.ceil(tarimas.length/elementsOnPage))
  },[tarimas])

  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((el,key)=>firstDisplayedPage + key+1 > numberOfPages 
      ? null 
      :firstDisplayedPage + key+1))     
    )
  },[firstDisplayedPage,tarimas])

  //Actualización de los elementos de la páginación
  useEffect(()=>{
    let newArray = []
    for(let i=selectedPage*elementsOnPage;i<selectedPage*elementsOnPage+elementsOnPage;i++){
      if(tarimas[i])newArray.push(tarimas[i])
    }
    setPagination(newArray)
  },[selectedPage,tarimas])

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
  // const handleFilter = () => dispatch(filterTarimas(filtro));


    //Despachamos las cajas
    useEffect(()=>{
      dispatch(filterTarimas({'storeId':storeId}))
    },[storeId]);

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

      setSelectedObject(tarimas[key]);
      handlerOpenDetail();

    }

//TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

  return (

    // Contenedor padre
    <div className="mt-5">

<TarimaDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

      {/* Loader */}
      {loader}

      {/* Contenedor main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">
        
        {/* Se declara el contenedor den la tablay la paginación */}
        <div className="w-full lg:w-4/5">

          {/* Contenedor páginación superior */}
          <div className="flex justify-start items-center gap-2 pl-4 text-gray-600">

            {/* Titulo páginación superior */}
            <Typography>
                  {languaje.value === 'En' ? 'Pages:' : 'Páginas:'}
            </Typography>

            {/* Flecha izquierda para recorrer selectores de páginas           */}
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

            {/* Felcha derecha pare recorrer los selectores de página */}
            <FaAngleRight
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
            onClick={handleFfirstDisplayedPageIncrement}
            />

          </div>

          {/* Card para tabla de tarimas */}
          <Card className={`my-2 ${style} shadow-2xl bg-indigo-500/5`}>

            {/* Cuerpo del card */}
            <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">

              {/* Tabla de tarimas */}
              <table className="w-full min-w-[640px] table-auto">

                {/* Encabezado tabla tarimas */}
                <thead>

                  {/* Array con titulos de tabla */}
                  <tr>

                    {[
                        languaje.value === "En" ? "Pallet" : "Tarima", 
                        languaje.value === "En" ? "Date" : "Fecha", 
                        languaje.value === "En" ? "Weight" : "Peso",
                        languaje.value === "En" ? "High" : "Altura",
                        languaje.value === "En" ? "Numbre of Boxes" : "No. cajas"].map((el,key) => (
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

                {/* Cuerpo de la tabla de tarimas */}
                <tbody>

                  {/* Se iteran las tarimas */}
                  {pagination.map(
                    ({id, User,weight,height,Boxes,date}, key) => {
                      const className = `py-3 px-5 ${
                        key === pagination.length - 1
                          ? ""
                          : "border-b border-blue-gray-50"
                      }`;

                      const tarimaDate = new Date(date)

                      return (

                        // fila tarima
                        <tr key={id} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300"
                        onClick={ e => handlerDetail(key)}
                        >
                          
                          {/* columna número de tarima y usuario */}
                          <td className={className}>

                            {/* Contenedor número de tarima y usuarui */}
                            <div className="flex items-center gap-4">

                              <div>
                                <Typography
                                variant="small"
                                color="blue-gray"
                                className="font-semibold"
                                >
                                  TAR{id}
                                </Typography>
                                <Typography className="text-xs font-normal text-blue-gray-500">
                                {User.firstName}
                                </Typography>
                              </div>
                            </div>
                          </td>

                          {/* Columna fecha */}
                          <td className={className}>
                            <Typography
                            className=" text-indigo-900 uppercase"
                            >
                              {
                                date  
                                
                                ? 

                                <Typography
                                className=" text-indigo-900 uppercase"
                                >
                                
                                  {tarimaDate.getDate()} / {tarimaDate.getMonth() + 1} / {tarimaDate.getFullYear()}

                                </Typography>
                                
                                : ""

                            
                          
                              }
                            </Typography>
                          </td>

                          {/* Columna peso */}
                          <td className={className}>
                            <Typography
                            className=" text-indigo-900 flex flex-col text-sm"
                            >
                                {weight} Kg
                            </Typography>
                          </td>

                          {/* Columna Altura */}
                          <td className={className}>
                            <Typography
                            className=" text-indigo-900 flex flex-col text-sm"
                            >
                                {height} cm
                            </Typography>
                          </td>

                          {/* Columna número de cajas */}
                          <td className={className}>

                            <Typography
                            className="text-xs text-indigo-900 uppercase"
                            >
                                {Boxes.length} {languaje.value === 'En' ? 'Boxes' : 'Cajas'}
                            </Typography>

                          </td>

                        </tr>
                      );
                    }
                  )}
                </tbody>
              </table>
            </CardBody>
          </Card>

          {/* Contenedor páginación inferior */}
          <div className="flex justify-center items-center gap-2 pl-4 pb-6 text-gray-600 w-full">

          {/* Flecha izquierda para recorrer selectores de página */}
          <FaAngleLeft 
          className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
          transition-colors duration-300
          ${firstDisplayedPage === 0 ? 'hidden' :''}`}
          onClick={handleFirstDisplayedPageDecrement}
          />

          {/* Iteración de selectores de página a mostrar */}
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

          {/* Felcha derecha para recorrer selectores de página */}
          <FaAngleRight
          className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
          transition-colors duration-300
          ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
          onClick={handleFfirstDisplayedPageIncrement}
          />

          </div>
        </div>

      </main>

    </div>
  )
}

export default TarimasByStore