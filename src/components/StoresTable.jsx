//Importamos los hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

//Importamos los componentes
import Loader from '../components/Loader';
import Derechos from '../components/Derechos'
import StoreDetail from './StoreDetail';

//Importamos las acciones de redux
import {getAllStores, filterStores} from '../redux/actions/stores/storesActions';

//Importamos los componentes de material tailwind
import {
    Card,
    CardBody,
    CardFooter,
    Spinner,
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
import TableLoader from './TableLoader';

const UsersTable = () => {

  //Declaramos el dispatch
  const dispatch = useDispatch();

  //Declaramos los estados de redux
  const loading = useSelector(state => state.loading);
  const stores = useSelector(state => state.allStores);
  const languaje = useSelector(state => state.languaje)

  //Despachamos los almacenes
  useEffect(()=>{
    dispatch(getAllStores())
  },[dispatch]);

  //DEclaramos el loader
  const [loader, setLoader] = useState(null);

  //Actualizamos el loader
  useEffect(()=>{
    loading ? setLoader(<Spinner className="h-4 w-4" color="indigo"/>) : setLoader(languaje.value === 'En' ? 'Apply' : 'Aplicar');
  },[loading, languaje]);

//LOGICA PÁGINACIÓN-----------------------------

  //Declaración states de páginación
  const [selectedPage, setSelectedPage] = useState(0);
  const [elementsOnPage, setElementsOnPages] = useState(10);
  const [numberOfPages, setNumberOfPages] = useState(Math.ceil(stores.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])

  //Actualización del número de páginas
  useEffect(()=>{
    setNumberOfPages(Math.ceil(stores.length/elementsOnPage))
  },[stores])

  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((el,key)=>firstDisplayedPage + key+1 > numberOfPages 
      ? null 
      :firstDisplayedPage + key+1))     
    )
  },[firstDisplayedPage,stores])

  //Actualización de los elementos de la páginación
  useEffect(()=>{
    let newArray = []
    for(let i=selectedPage*elementsOnPage;i<selectedPage*elementsOnPage+elementsOnPage;i++){
      if(stores[i])newArray.push(stores[i])
    }
    setPagination(newArray)
  },[selectedPage,stores])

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
  "name": "",
  "subStoreName": "",
  "id": ""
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
  const handleFilter = () => dispatch(filterStores(filtro));

  //Manejador borrar filtro
  const handleDeleteFilter = () => {

    //Seteamos el estado del filtro
    setFiltro({
      "name": "",
      "subStoreName": "",
      "id": ""
    })

    //Despachamos todos los usuarios
    dispatch(getAllStores());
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

    // Contenedor padre
    <div className="mt-5">

      <StoreDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

      {/* Contenedor main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">
        
        {
          loading

          ?

          <TableLoader/>

          :

          <div className="w-full lg:w-4/5">

          {/* Se declara el contenedor de la paginación superior */}
          <div className="flex justify-start items-center gap-2 pl-4 text-gray-600">

            {/* Titulo paginación */}
            <Typography>
                  {languaje.value === 'En' ? 'Page:' : 'Página:'}
            </Typography>

            {/* flecha a la izquierda para selectores de página */}
            <FaAngleLeft 
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage === 0 ? 'hidden' :''}`}
            onClick={handleFirstDisplayedPageDecrement}
            />

            {/* Se iteran los selectores de página a mostrarc */}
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


            {/* flecha derecha para recorrer selectores de página */}
            <FaAngleRight
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
            onClick={handleFfirstDisplayedPageIncrement}
            />

          </div>

          {/* Card para la tabla de almacenes*/}
          <Card className='my-2'>

            {/* Cuerpo de la card */}
            <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">

              {/* Tabla de almacenes */}
              <table className="w-full min-w-[640px] table-auto">
                
                {/* Encabezado de tabla almacenes */}
                <thead>

                  {/* Array con títulos de la tabla */}
                  <tr>
                    {[
                        languaje.value === "En" ? "STO" : "Almacen", 
                        languaje.value === "En" ? "Country" : "País", 
                        languaje.value === "En" ? "State" : "Estado", 
                        languaje.value === "En" ? "City" : "Ciudad",
                        languaje.value === "En" ? "Sub Stores" : "Sub-Almacenes"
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

                  {/* Se itera la paginación */}
                  {pagination.map(
                    ({id,name, country, state, city,Substores}, key) => {
                      const className = `py-3 px-5 ${
                        key === pagination.length - 1
                          ? ""
                          : "border-b border-blue-gray-50"
                      }`;
                      return (

                        // Fila almacen
                        <tr key={id} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300"
                        onClick={ e=> handlerDetail(key)}
                        >

                          {/* Columna Nombre de almacen */}
                          <td className={className}>

                            {/* Contenedor nombre */}
                            <div className="flex flex-col items-start">

                                <Typography
                                variant="small"
                                color="blue-gray"
                                className="font-semibold"
                                >
                                  STO{id}
                                </Typography>
                                <Typography className="text-xs font-normal text-blue-gray-500">
                                  {name}
                                </Typography>
                            </div>
                          </td>

                          {/* Columna país */}
                          <td className={className}>
                            <Typography
                            className="text-sm text-indigo-900 uppercase"
                            >
                              {country}
                            </Typography>
                          </td>

                          {/* columna estado */}
                          <td className={className}>
                            <Typography
                            className="text-xs text-indigo-900 uppercase"
                            >
                              {state}
                            </Typography>
                          </td>

                          {/* Columna Ciudad */}
                          <td>
                          <Typography
                              className="text-xs text-indigo-900 uppercase"
                            >
                              {city}
                            </Typography>
                          </td>

                          {/* Columna subalmacenes */}
                          <td className={className}>
                            {Substores.map(({name},key)=>{
                                return(
                                    <Typography
                                    as="a"
                                    href="#"
                                    className="text-xs font-semibold text-blue-gray-600
                                    hover:text-gray-800"
                                    key={key}
                                  >
                                    {name}
                                  </Typography>
                                )
                            })}
                          </td>
                        </tr>
                      );
                    }
                  )}
                </tbody>
              </table>
            </CardBody>
          </Card>

          <div className="flex justify-center items-center gap-2 pl-4 pb-6 text-gray-600 w-full">

            {/* Flecha izquierda para recorrer selectores de página */}
            <FaAngleLeft 
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage === 0 ? 'hidden' :''}`}
            onClick={handleFirstDisplayedPageDecrement}
            />

            {/* Se iteran los selectores de pághina a mostrar */}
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

            {/* Flecha derecha selectores de paginación */}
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
                  {languaje.value === 'En' ? 'Filter' : 'Filtro'}
                </legend>
                {/* Se declara el contenedor de los inputs */}
                <div className="flex flex-col gap-2 items-center border-b-gray-300 border-b pb-2 mb-2">
                  
                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label={languaje.value === 'En' ? 'Store id' :"id Almacén"} color="indigo" 
                  name="id" value={filtro.id}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label={languaje.value === 'En' ? 'Sub-Store' : 'Sub-Almacén'} color="indigo" 
                  name="subStoreName" value={filtro.subStoreName}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el selector del estado */}
                  <Select label={languaje.value === 'En' ? 'Store' : 'Almacén'} color="indigo" 
                  onChange={e=>handleSelect(e,'name')}
                  value={filtro.name}
                  >
                    {
                      stores.map((el, key)=>(
                        <Option key={key} value={el.name}>{el.name}</Option>
                      ))
                    }
                  </Select>
 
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

      {/* Parrafo derechos reservados */}
      <Derechos/>
    </div>
  )
}

export default UsersTable
