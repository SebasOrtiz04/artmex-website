//Importamos los hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';


//Importamos los componentes
import MicroLotesTable from '../MicroLotes'
import Derechos from '../Derechos'
import LoteDetail from './LoteDetail';

//Importamos acciones de redux
import {getAllLotes, filterLotes} from '../../redux/actions/lotes/lotesActions';

//Importamos componentes de material tailwind
import {
    Card,
    CardBody,
    CardFooter,
    Typography,
    Input,
    Button,
    Spinner
  } from "@material-tailwind/react";

//Importamos componentes de react-icons/fa
import{
  FaAngleLeft,
   FaAngleRight
} from 'react-icons/fa'
import TableLoader from '../TableLoader';
  
const LotesTable = () => {

  //Declaramos el dispatch
  const dispatch = useDispatch();

  //Declaramos los states de redux
  const loading = useSelector(state => state.loading);
  const lotes = useSelector(state=> state.allLotes);
  const languaje = useSelector(state => state.languaje);

  //Despachamos los lotes
  useEffect(()=>{
    dispatch(getAllLotes())
  },[]);

  //Declaramos los states para seleccionar el microlote
  const [selectedLote, setSelectedLote] = useState(null);
  const [microLotes, setMicroLotes] = useState(null);

  //Actualizamos el microlote del lote seleccionado
  useEffect(()=>{
    if(selectedLote)setMicroLotes(<MicroLotesTable lote={selectedLote} hide={handleOcultar}/>)
  },[selectedLote])

  //Manejador para ocultar componente de microlotes
  const handleOcultar = (()=>{
    setMicroLotes(null)
  })

  //Manejador Seleccion microlote
  const chipHandler = (id =>{
    const lote = lotes.find(lote => lote.id===id)
    setSelectedLote(lote)
  })

  //Declaracion del loader
  const [loader, setLoader] = useState(null);

  //Actualizamos el loader
  useEffect(()=>{
    loading ? setLoader(<Spinner className="h-4 w-4" color="indigo"/>) : setLoader( languaje.value === "En" ? "Apply" : "Aplicar");
  },[loading, languaje]);

//LOGICA PÁGINACIÓN-----------------------------

  //Declaración states de páginación
  const [selectedPage, setSelectedPage] = useState(0);
  const [elementsOnPage, setElementsOnPages] = useState(10);
  const [numberOfPages, setNumberOfPages] = useState(lotes.length === undefined ? 1 : Math.ceil(lotes.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])
  
  //Actualización del número de páginas
  useEffect(()=>{
    setNumberOfPages(lotes.length === undefined ? 1 : Math.ceil(lotes.length/elementsOnPage))
  },[lotes])

  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((el,key)=>firstDisplayedPage + key+1 > numberOfPages 
      ? null 
      :firstDisplayedPage + key+1))     
    )
  },[firstDisplayedPage,lotes,numberOfPages])

  //Actualización de los elementos de la páginación
  useEffect(()=>{
    let newArray = []
    for(let i=selectedPage*elementsOnPage;i<selectedPage*elementsOnPage+elementsOnPage;i++){
      if(lotes[i])newArray.push(lotes[i])
    }
    setPagination(newArray)
  },[selectedPage,lotes])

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

const[filtro, setFiltro] = useState({
  "id" : "",
  "date" : ""
})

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

  if(e.target.name === "date" ){
    const selected = new Date(e.target.value);
    newConfig = {
      ...filtro,
      [e.target.name]:selected
    }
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
  const handleFilter = () => dispatch(filterLotes(filtro));

  //Manejador borrar filtro
  const handleDeleteFilter = () => {

    //Seteamos el estado del filtro
    setFiltro({
      "id" : "",
      "date" : ""
    })

    //Despachamos todos los usuarios
    dispatch(getAllLotes());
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

    // Se declara el contenedor padre
    <div className="mt-5 w-full">

    <LoteDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

      {/* Se declara el componente de microlote */}
      {microLotes}

      {/* Se declara el contenedor del main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">

        {
          loading

          ?

          <TableLoader/>

          :

          <div className="w-full lg:w-4/5">

          {/* Contenedor de páginación superior */}
          <div className="flex justify-start items-center gap-2 pl-4 text-gray-600">

            {/* titulo de la paginación */}
            <Typography>
                 {languaje.value === "En" ? "Page:" : "Página:"}
            </Typography>

            {/* flecha izquierda para recorrer los selectores de pagina */}
            <FaAngleLeft 
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage === 0 ? 'hidden' :''}`}
            onClick={handleFirstDisplayedPageDecrement}
            />

            {/* iteramos los selecotres de página a mostrar */}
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

            {/* flecha a la derecha para recorrer los selectores de página */}
            <FaAngleRight
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
            onClick={handleFfirstDisplayedPageIncrement}
            />

          </div>

          {/* Card da tabla */}
          <Card className="my-2">
            
            {/* body del card de la tabla */}
            <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
              
              {/* Tabla de lotes */}
              <table className="w-full min-w-[640px] table-auto">
                
                {/* cabezera de la tabla */}
                <thead>

                  {/* Array cfon los titulos de la tabla */}
                  <tr>
                    {[
                        languaje.value === "En" ? "Lot" : "Lote", 
                        languaje.value === "En" ? "Date" : "Fecha", 
                        languaje.value === "En" ? "Stock" : "Existencia", 
                        languaje.value === "En" ? "Total travel expenses" : "Total Viaticos"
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

                  {/* Iteración de la paginación */}
                  {pagination.map(
                    ({id, User, Viatico, totalAmmount,MicroLots,date}, key) => {
                      const className = `py-3 px-5 ${
                        key === pagination.length - 1
                          ? ""
                          : "border-b border-blue-gray-50"
                      }`;

                      const loteDate = new Date(date);

                      

                      return (

                        // Se declara la fila del producto
                        <tr key={key} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300"
                        onClick={ e=> handlerDetail(key)}>
                          
                          {/* Columna para el id y el usuario creador */}
                          <td className={className}>

                            <div className="flex items-center gap-4">

                              <div>

                                <Typography
                                variant="small"
                                color="blue-gray"
                                className="font-semibold"
                                >
                                  #{id}
                                </Typography>
                                <Typography className="text-xs font-normal text-blue-gray-500">
                                {User.firstName}
                                </Typography>
                              </div>
                            </div>
                          </td>

                          {/* Columna para la fecha */}
                          <td className={className}>

                              {
                                date  
                                
                                ? 

                                <Typography
                                className=" text-indigo-900 uppercase"
                                >
                                
                                  {loteDate.getDate()} / {loteDate.getMonth() + 1} / {loteDate.getFullYear()}

                                </Typography>
                                
                                : ""

                            
                          
                              }
                          </td>

                          {/* Columna del número de piezas */}
                          <td className={className}>
                            <Typography
                            className=" text-indigo-900 uppercase"
                            >
                              {totalAmmount}
                            </Typography>
                          </td>

                          {/* Columna microlotes */}
                          {/* <td className={className}>
                              
                            <Chip
                            value={`Ver ${MicroLots.length} ${MicroLots.length!==1 ? 'Microlotes':'Microlote'}`}
                            className="bg-indigo-900 hover:bg-pink-900 transition-all duration-300 hover:cursor-pointer"
                            onClick={e=>chipHandler(id)}
                            />

                          </td> */}

                          {/* columna total viaticos */}
                          <td className={className}>
                            <Typography
                            className=" text-indigo-900 uppercase"
                            >
                              ${Viatico.total+' '}MXN
                            </Typography>
                          </td>

                        </tr>
                      );
                  })}
                </tbody>
              </table>
            </CardBody>
          </Card>

          {/* Contenedor paginación inferior */}
          <div className="flex justify-center items-center gap-2 pl-4 pb-6 text-gray-600 w-full">

            {/* Flecha isquierda para recorrer selecftores de página       */}
            <FaAngleLeft 
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage === 0 ? 'hidden' :''}`}
            onClick={handleFirstDisplayedPageDecrement}
            />
            
            {/* Iteración de selectores de págna a renderizar */}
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

            {/* Flecha derecha para recirer los selectores de página a renderizar */}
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
                  {languaje.value === "En" ? "Filter" : "Filtro"}
                </legend>

                {/* Se declara el contenedor de los inputs */}
                <div className="flex flex-col gap-2 items-center border-b-gray-300 border-b pb-2 mb-2">
                  
                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label={languaje.value === "En" ? "# Lot" : "# Lote"} color="indigo" 
                  name="id" value={filtro.id}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label={languaje.value === "En" ? "Lot Date" : "Fecha Lote"} color="indigo" 
                  name="date" value={filtro.date} type="date"
                  onChange={e=>handleInputText(e)}
                  />
 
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
                  {languaje.value === "En" ? "Clear" : "Borrar"}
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

export default LotesTable