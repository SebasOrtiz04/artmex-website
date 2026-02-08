//Importamos los hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

//Importamos lso componentes
import Derechos from '../components/Derechos'
import CargaDetail from './CargaDetail';
import TableLoader from './TableLoader';

//Importamos las acciones de redux
import { getAllTraspaleos } from '@/redux/actions/traspaleos/traspaleosActions';

//Importamos los helpers de filtros
import { fillOption, handlerReplace } from '@/helpers/helpersForm';

//Importamos los helpers de formularios

//Importamos los componentes de material tailwind
import {
    Card,
    CardBody,
    CardFooter,
    Spinner,
    Typography,
    Button,
    Input
  } from "@material-tailwind/react";

//Importamos el select
import Select from 'react-select'

//Importamos componentes de react-icons/fa
import{
  FaAngleLeft,
   FaAngleRight,
   FaFilePdf
} from 'react-icons/fa'
import { downloadPdf } from '@/redux/actions/pdfs/pdfsActions';
  
const TraspaleosTable = () => {

  //Declaramos el dispatch
  const dispatch = useDispatch();

  //Declaramos los estados de redux
  const loading = useSelector(state => state.loading);
  const languaje = useSelector(state => state.languaje);

  //Declaramos los estados para seleccionar usuarios
  const users = useSelector(state => state.allUsers);
  const [selectedUsers, setSelectedUsers] = useState("");
  const [optionsUsers, setOptionsUsers] = useState([]);

  useEffect(()=>{

    fillOption({
      content:users,
      target:optionsUsers,
      fn:setOptionsUsers,
      value:"firstName",
      label:"firstName"
    })
      
  },[users])

  const traspaleos = useSelector(state => state.allTraspaleos);

  const selectStyle = useSelector(state => state.selectStyle);

  //Despachamos las cajas
  useEffect(()=>{
    dispatch(getAllTraspaleos({}))
  },[]);

  //Declaramos el loader
  const [loader, setLoader] = useState(null);

  //Actualizamos el loader
  useEffect(()=>{
    loading ? setLoader(<Spinner className="h-4 w-4" color="indigo"/>) : setLoader("Aplicar");
  },[loading]);
  
//LOGICA PÁGINACIÓN-----------------------------

  //Declaración states de páginación
  const [selectedPage, setSelectedPage] = useState(0);
  // eslint-disable-next-line no-unused-vars
  const [elementsOnPage, setElementsOnPages] = useState(10);
  const [numberOfPages, setNumberOfPages] = useState(Math.ceil(traspaleos.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])

  //Actualización del número de páginas
  useEffect(()=>{
    
    setNumberOfPages(Math.ceil(traspaleos.length/elementsOnPage))
  },[traspaleos])

  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((el,key)=>firstDisplayedPage + key+1 > numberOfPages 
      ? null 
      :firstDisplayedPage + key+1))     
    )
  },[firstDisplayedPage,traspaleos])

  //Actualización de los elementos de la páginación
  useEffect(()=>{
    let newArray = []
    for(let i=selectedPage*elementsOnPage;i<selectedPage*elementsOnPage+elementsOnPage;i++){
      if(traspaleos[i])newArray.push(traspaleos[i])
    }
    setPagination(newArray)

  },[selectedPage,traspaleos])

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
  "nameUser": "",
  "choferName": "",
  "placaCode": "",
  "dateExit": "",
  "typeTrip": "",
  "exportStatus": "",
  "storeName": ""
})

//Se actualiza la tabla al cambio del filtro
useEffect(()=>{
  handleFilter();
},[filtro])

//Al seleccionarce un usuario se asigna al state del filtro
useEffect(()=>{
  
  const newConfig = handlerReplace(filtro,"nameUser",selectedUsers.value);

  setFiltro(newConfig);

},[selectedUsers])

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

  //Manejador del filtro
  const handleFilter = () => dispatch(getAllTraspaleos(filtro));

  //Manejador borrar filtro
  const handleDeleteFilter = () => {

    //Seteamos el estado del filtro
    setFiltro({
      "boxId": "",
      "nameProduct": undefined,
      "userId": undefined
    })

    //Despachamos todos los usuarios
    dispatch(getAllTraspaleos({}));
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


const handlerPdf = (id) =>{

  const config = {
    type:"EMB",
    id:id
  }

  dispatch(downloadPdf(config));
}

  return (

    //Contenedor padre
    <div className="mt-5">

<CargaDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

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
              onClick={()=>handleSelectPage(el-1)}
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
                    {["Traspaleo","Tipó","","", "Fecha", "Destino", "Contenido", ""].map((el,key) => (
                      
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
                  {pagination.map(
                    ({id, User,tarimasAmmount,Store,typeTrip,date,boxesAmmount}, key) => {
                      const className = `py-3 px-5 ${
                        key === pagination.length - 1
                          ? ""
                          : "border-b border-blue-gray-50"
                      }`;

                      const cargaDate = new Date(date)

                      return (

                        // Fila de la caja
                        <tr key={id} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300"
                        
                        >
                          
                          {/* Columna del numero de caja y usuario que la creó */}
                          <td className={className}>
                            <div className="flex items-center gap-4">

                              {/* Contenedor del número de tabla y nombre de usuario */}
                              <div>
                                <Typography
                                variant="small"
                                color="blue-gray"
                                className="font-semibold"
                                >
                                  EMB{id}
                                </Typography>
                                <Typography className="text-xs font-normal text-blue-gray-500">
                                {User.firstName}
                                </Typography>
                              </div>
                            </div>
                          </td>

                          {/* Columna del tipo */}
                          <td className={className}>
                            <Typography
                            className=" text-indigo-900 flex flex-col text-sm"
                            >
                              { typeTrip === "export" 
                                ? "Exportación" 
                                : typeTrip === "interno" 
                                ? "Interno" :
                                "Nacional"
                               }
                            
                            </Typography>
                          </td>

                          <td className={className}>
                            <div className="flex items-center gap-4">

                              {/* Contenedor del número de tabla y nombre de usuario */}
                              <div>
                                {

                                  typeTrip !== "interno"

                                  &&

                                  (
                                    <Button className=" w-full h-fit p-2 bg-indigo-900" 
                                    onClick={ () => handlerPdf(id)}
                                    >
                                      <Typography variant="small" className="capitalize flex items-center gap-2">
                                        {
                                          languaje.value === "En"

                                          ? 

                                          "Download"

                                          :

                                          "Descargar"

                                        }
                                          
                                        <FaFilePdf/>
                                      </Typography>
                                      
                                    </Button>
                                  )
                                
                                                                                                    }
                              </div>
                            </div>
                          </td>

                                                    {/* Columna del tipo */}
                                                    <td className={className}>
                            <Button className=" w-full h-fit p-1"
                            onClick={ ()=> handlerDetail(key)} variant="text">
                              <Typography variant="small" className="capitalize text-gray-700">
                                detalles
                              </Typography>
                            </Button>
                          </td>

                          {/* Columna para la fecha */}
                          <td className={className}>

                              {
                                date  
                                
                                ? 

                                <Typography
                                className=" text-indigo-900 uppercase"
                                >
                                
                                  {cargaDate.getDate()} / {cargaDate.getMonth() + 1} / {cargaDate.getFullYear()}

                                </Typography>
                                
                                : ""

                            
                          
                              }
                          </td>

                          {/* Columna del destino */}
                          <td className={className}>
                            <Typography
                            className=" text-indigo-900 flex flex-col text-sm"
                            >
                              <span>País:{Store.country}</span>
                              <span>Estado:{Store.state}</span>
                              <span>Almacén:{Store.name}</span>

                            </Typography>
                          </td>

                          {/* Columna del destino */}
                          <td className={className}>
                            <Typography
                            className=" text-indigo-900 flex flex-col text-sm"
                            >
                              <span>Número cajas:{boxesAmmount}</span>
                              <span>Número de tarimas:{tarimasAmmount}</span>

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
              onClick={()=>handleSelectPage(el-1)}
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

                  <Select options={optionsUsers} className={selectStyle} value={selectedUsers}
                  onChange={e =>setSelectedUsers(e)} placeholder="Seleccione Usuario" id="usuarios"
                  noOptionsMessage={() => "No hay usuarios disponibles"}
                  />

                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label="Fecha" color="indigo" 
                  name="boxId" value={filtro.boxId}type="date"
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

export default TraspaleosTable