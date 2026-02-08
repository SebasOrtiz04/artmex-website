//Importamos los hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

//Importamos los componentes
import Loader from '../components/Loader';
import Derechos from '../components/Derechos'

//Importamos las acciones de redux
import {getAllClients, filterClients} from '../redux/actions/clients/clientsActions';

//Importamos los componentes de material tailwind
import {
    Card,
    CardBody,
    CardFooter,
    Spinner,
    Typography,
    Button,
    Input,
  } from "@material-tailwind/react";

import Select
 from 'react-select';
//Importamos componentes de react-icons/fa
import{
  FaAngleLeft,
   FaAngleRight
} from 'react-icons/fa'
import ClientsDetail from './ClientDetail';
import TableLoader from './TableLoader';
import { handlerReplace } from '@/helpers/helpersForm';
  
const UsersTable = () => {

  //Declaramos el dispatch
  const dispatch = useDispatch();

  //Declaramso los estados de redux
  const loading = useSelector(state => state.loading);
  const clients = useSelector(state => state.allClients);
  const languaje = useSelector(state => state.languaje);
  const selectStyle = useSelector(state => state.selectStyle);

  const [clientsOption,setClientsOptions] = useState([]);
  const [selectedClient,setSelectedClient] = useState('');

  //Despachamos los clientes
  useEffect(()=>{
    dispatch(getAllClients());
  },[]);

  //Declaramos el loader
  const [loader, setLoader] = useState(null);

  //Actualizamos el loader
  useEffect(()=>{
    loading ? setLoader(<Spinner className="h-4 w-4" color="indigo"/>) : setLoader( languaje.value === "En" ? "Apply" : "Aplicar");
  },[loading,languaje]);

//LOGICA PÁGINACIÓN-----------------------------

  //Declaración states de páginación
  const [selectedPage, setSelectedPage] = useState(0);
  const [elementsOnPage, setElementsOnPages] = useState(10);
  const [numberOfPages, setNumberOfPages] = useState(clients.length === undefined ? 1 : Math.ceil(clients.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])

  //Actualización del número de páginas
  useEffect(()=>{
    setNumberOfPages(clients.length === undefined ? 1 : Math.ceil(clients.length/elementsOnPage))
    
    if(clientsOption.length) return;

    const newArray = clients.map(({tiendaNombre})=>({
      value:tiendaNombre,
      label:tiendaNombre
    }));

    setClientsOptions(newArray);

  },[clients])

  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((el,key)=>firstDisplayedPage + key+1 > numberOfPages 
      ? null 
      :firstDisplayedPage + key+1))     
    )
  },[firstDisplayedPage,clients])

  //Actualización de los elementos de la páginación
  useEffect(()=>{
    let newArray = []
    for(let i=selectedPage*elementsOnPage;i<selectedPage*elementsOnPage+elementsOnPage;i++){
      if(clients[i])newArray.push(clients[i])
    }
    setPagination(newArray)
  },[selectedPage,clients])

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
  "id": "",
  "tiendaNombre": "",
  "NombreDelEncargado": "",
  "state": ""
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
  const handleFilter = () => dispatch(filterClients(filtro));

  //Manejador borrar filtro
  const handleDeleteFilter = () => {

    //Seteamos el estado del filtro
    setFiltro({
      "id": "",
      "tiendaNombre": "",
      "NombreDelEncargado": "",
      "state": ""
    })

    setSelectedClient('');

    //Despachamos todos los usuarios
    dispatch(getAllClients());
  }

//TERMINA LA LÓGICA DEL FILTRO..........................

//INICIA LA LÓGICA PARA MOSTRAR MODAL DEL DETAIL.................................

   
const [openDetail, setopenDetail] = useState(false);

   
const handlerOpenDetail = () => setopenDetail(!openDetail)


useEffect(()=>{
  
},[openDetail])

const [selectedObject, setSelectedObject] = useState({});

const handlerDetail = key => {

  setSelectedObject(clients[key]);
  handlerOpenDetail();

}

//TERMINA LA LÓGICA PARA MOSTRAR PARA MOSTRAR MODAL DEL DETAIL.................................

useEffect(()=>{

  const {value} = selectedClient;

  const newConfig = handlerReplace(filtro,'tiendaNombre',value);

  setFiltro(newConfig);

},[selectedClient])

  return (

    // Contenedor padre
    <div className="mt-5">

<ClientsDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>
      

      {/* Contenedor main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">
          
          {
            loading

            ?

            <TableLoader/>

            :

            <div className="w-full lg:w-4/5">

            {/* Contenedor páginación superior */}
            <div className="flex justify-start items-center gap-2 pl-4 text-gray-600">

              {/* Titulo páginación */}
              <Typography>
                    {languaje.value === 'En' ? 'Page' : 'Página'}:
              </Typography>

              {/* Flecha izquierda para recorre selectores de página */}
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

              {/* Flecha a la derecha para recorrer lops selectores de página */}
              <FaAngleRight
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
              transition-colors duration-300
              ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
              onClick={handleFfirstDisplayedPageIncrement}
              />

            </div>

            {/* Tarjeta tanla clientes */}
            <Card className="my-2">

              {/* Cuerpo de la tarjeta */}
              <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">

                {/* Tabla clientes */}
                <table className="w-full min-w-[640px] table-auto">

                  {/* Encabezado de la tabla */}
                  <thead>

                    {/* Array titulos de la tabla */}
                    <tr>
                      {[
                        languaje.value === "En" ? "Store" : "Empresa", 
                        languaje.value === "En" ? "Contact" : "Contacto", 
                        languaje.value === "En" ? "Phone" : "Télefono", 
                        languaje.value === "En" ? "State" : "Estado"].map((el,key) => (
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
                      ({id, tiendaNombre,email, telefono, city, NombreDelEncargado}, key) => {
                        const className = `py-3 px-5 ${
                          key === pagination.length - 1
                            ? ""
                            : "border-b border-blue-gray-50"
                        }`;

                        return (

                          // Fila cliente
                          <tr key={id} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300"
                          onClick={ e=> handlerDetail(key)}>
                            
                            {/* Columna nombre y correo de cliente */}
                            <td className={className}>

                              {/* Contenedor nombre y correo */}
                              <div className="flex items-center gap-4">
                                <div>
                                  <Typography
                                  variant="small"
                                  color="blue-gray"
                                  className="font-semibold"
                                  >
                                    {tiendaNombre}
                                  </Typography>
                                  <Typography className="text-xs font-normal text-blue-gray-500">
                                    {email}
                                  </Typography>
                                </div>
                              </div>
                            </td>

                            {/* Columna nombre de contacto */}
                            <td className={className}>
                              <Typography
                              className="text-sm text-indigo-900 uppercase"
                              >
                                {NombreDelEncargado}
                              </Typography>
                            </td>

                            {/* Columna número telefonico */}
                            <td className={className}>
                              <Typography
                              className="text-xs text-indigo-900 uppercase"
                              >
                                {telefono}
                              </Typography>
                            </td>

                            {/* Columna estado de residencia */}
                            <td>
                              <Typography
                              className="text-xs text-indigo-900 uppercase"
                              >
                                {city}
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

            {/* Contenedor paginación inferior */}
            <div className="flex justify-center items-center gap-2 pl-4 pb-6 text-gray-600 w-full">

              {/* Flecha izquierda para recorrer selectores de agina */}
              <FaAngleLeft 
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
              transition-colors duration-300
              ${firstDisplayedPage === 0 ? 'hidden' :''}`}
              onClick={handleFirstDisplayedPageDecrement}
              />

              {/* Se iteran los selectores a mostrar */}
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
                  <Input variant="standar" label={languaje.value === 'En' ? 'Customer Id' : 'Id Customer'} color="indigo" 
                  name="id" value={filtro.id}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label={languaje.value === 'En' ? 'Contact Name' : 'Nombre de Contacto'} color="indigo" 
                  name="NombreDelEncargado" value={filtro.NombreDelEncargado}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label={languaje.value === 'En' ? 'State' : 'Estado'} color="indigo" 
                  name="state" value={filtro.state}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el selector del estado */}
                  <Select 
                    placeholder={languaje.value === 'En' ? 'Store Name' : 'Nombre Negocio'}  
                    onChange={e=>setSelectedClient(e)}
                    value={selectedClient}
                    className={selectStyle}
                    options={clientsOption}
                    styles={{
                      control: (baseStyles, state) => ({
                        ...baseStyles,
                        borderColor: state.isFocused ? '#1a237e' : '#1a237e',
                      }),
                    }} 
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
                  {languaje.value === 'En' ? 'Delete' : 'Borrar'}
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

export default UsersTable
