//Importamos los hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

//Importamos lso componentes
import Derechos from '../components/Derechos'
import TarimaDetail from './TarimaDetail';

//Importamos las acciones de redux
import {getAllTarimas, filterTarimas} from '../redux/actions/tarimas/tarimasActions'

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

const TarimasTable = () => {
  
  //Declaramos el dispatch
  const dispatch = useDispatch();
  
  //Declaramos los estados de redux
  const loading = useSelector(state => state.loading);
  const tarimas = useSelector(state=> state.allTarimas);
  const users = useSelector(state => state.allUsers);
  const languaje = useSelector(state => state.languaje);
  
  const [getIn, setGetIn] = useState(false);
  const [loader, setLoader] = useState(null);
  const [selectedPage, setSelectedPage] = useState(0);
  // eslint-disable-next-line no-unused-vars
  const [elementsOnPage, setElementsOnPages] = useState(10);
  const [numberOfPages, setNumberOfPages] = useState(Math.ceil(tarimas.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])
  const [openDetail, setopenDetail] = useState(false);
  
  const[filtro, setFiltro] = useState({
  "tarimaId": "",
  "userId": "",
  "boxId": ""
})
  //Se setea la animación al renderizarse
  useEffect(()=>{
    setGetIn(true);
    return () => setGetIn(false);
  },[]);
  
  //Despachamos las cajas
  useEffect(()=>{
    if(!getIn) return;
    handleFilter();
  },[getIn, filtro]);
  
  //Actualizamos el loader
  useEffect(()=>{
    loading ? setLoader(<Spinner className="h-4 w-4" color="indigo"/>) : setLoader( languaje.value === "En" ? 'Apply' : 'Aplicar');
  },[loading, languaje]);
  
  //Actualización del número de páginas
  useEffect(()=>{
    setNumberOfPages(Math.ceil(tarimas.length/elementsOnPage))
  },[tarimas])
  
  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((_,key)=>firstDisplayedPage + key+1 > numberOfPages 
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
const handleFilter = () => dispatch(filterTarimas(filtro));

//Manejador borrar filtro
const handleDeleteFilter = () => {
  
  //Seteamos el estado del filtro
  setFiltro({
    "tarimaId": "",
    "userId": "",
    "boxId": ""
  })
  
  //Despachamos todos los usuarios
  dispatch(getAllTarimas());
}

const style = `opacity-0 transition-all duration-700 ease-in-out ${getIn ? 'opacity-100' : ''}`
//TERMINA LA LÓGICA DEL FILTRO..........................
//INICIA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

    //Se crea un estado para abriri el cuadro de dialogo

    //Se crea el manejador para abrir el formulario del chofer
    const handlerOpenDetail = () => setopenDetail(!openDetail)

    const [selectedObject, setSelectedObject] = useState({});

    const handlerDetail = key => {
      setSelectedObject(pagination[key]);
      handlerOpenDetail();

    }

//TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

  return (

    // Contenedor padre
    <div className="mt-5">

<TarimaDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject} setTarimaDetail={setopenDetail}/>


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

            {/* Titulo páginación superior */}
            <Typography>
              {languaje.value === "En" ? 'Page:' : 'Página:'}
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
              onClick={()=>handleSelectPage(el-1)}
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
          <Card className={`my-2 ${style}`}>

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
                        languaje.value === "En" ? "Height" : "Altura",
                        languaje.value === "En" ? "Boxes" : "No. cajas"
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
                        onClick={ () => handlerDetail(key)}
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

                          {/* Columna para la fecha */}
                          <td className={className}>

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
                                {Boxes.length} Caja(s) 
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
            onClick={()=>handleSelectPage(el-1)}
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
                {languaje.value === "En" ? 'Filter' : 'Filtro'} 
                </legend>

                {/* Se declara el contenedor de los inputs */}
                <div className="flex flex-col gap-2 items-center border-b-gray-300 border-b pb-2 mb-2">
                  
                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label='TAR:' color="indigo" 
                  name="tarimaId" value={filtro.tarimaId}
                  onChange={e=>handleInputText(e)}
                  />
                  
                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label='BOX:'color="indigo" 
                  name="boxId" value={filtro.boxId}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el selector del estado */}
                  <Select label={languaje.value === "En" ? 'User' : 'Usuario'}  color="indigo" 
                  onChange={e=>handleSelect(e,'userId')}
                  value={filtro.userId}
                  >
                    {
                      users.map( (el,key)=>(
                        <Option key={key} value={el.id}>{el.firstName+' '+el.lastName}</Option>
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


      <Derechos/>

    </div>
  )
}

export default TarimasTable