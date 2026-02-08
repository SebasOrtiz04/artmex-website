//Importamos los hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

//Importamos lso componentes
import Derechos from '../components/Derechos'
import ScraptDetail from './ScarptDetail';

//Importamos las acciones de redux
import {getAllScrapt, filterScrapt} from '../redux/actions/scrapt/scraptActions'
import {getAllUsers} from '../redux/actions/users/userActions'
import { GetNameListProducts} from '../redux/actions/products/productsActions'

//Importamos los componentes de material tailwind
import {
    Card,
    CardBody,
    CardFooter,
    Spinner,
    Typography,
    Button,
    Input,
    Select,
    Option
  } from "@material-tailwind/react";

//Importamos componentes de react-icons/fa
import{
  FaAngleLeft,
   FaAngleRight
} from 'react-icons/fa'
import TableLoader from './TableLoader';
  
const BoxesTable = () => {

  //Declaramos el dispatch
  const dispatch = useDispatch();

  //Declaramos los estados de redux
  const loading = useSelector(state => state.loading);
  const scrapt = useSelector(state => state.allScrapt);
  const users = useSelector(state => state.allUsers)
  const {nameList} = useSelector(state => state.productControl);

  //Despachamos el scrapt
  useEffect(()=>{
    dispatch(getAllScrapt())
    dispatch(getAllUsers())
    dispatch(GetNameListProducts())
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
  const [numberOfPages, setNumberOfPages] = useState(scrapt.length === undefined ? 1 : Math.ceil(scrapt.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])

  //Actualización del número de páginas
  useEffect(()=>{
    setNumberOfPages(scrapt.length === undefined ? 1 : Math.ceil(scrapt.length/elementsOnPage))
  },[scrapt])

  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((el,key)=>firstDisplayedPage + key+1 > numberOfPages 
      ? null 
      :firstDisplayedPage + key+1))     
    )
  },[firstDisplayedPage,scrapt])

  //Actualización de los elementos de la páginación
  useEffect(()=>{
    let newArray = []
    for(let i=selectedPage*elementsOnPage;i<selectedPage*elementsOnPage+elementsOnPage;i++){
      if(scrapt[i])newArray.push(scrapt[i])
    }
    setPagination(newArray)
  },[selectedPage,scrapt])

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
    "userId": "",
    "fromDate": "",
    "toDate": "",
    "productId": "",
    "nameProduct": ""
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
  const handleFilter = () => dispatch(filterScrapt(filtro));

  //Manejador borrar filtro
  const handleDeleteFilter = () => {

    //Seteamos el estado del filtro
    setFiltro({
      "name": "",
      "subStoreName": "",
      "id": ""
    })

    //Despachamos todos los usuarios
    dispatch(getAllScrapt());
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

    // Contendor padre
    <div className="mt-5">

      {/* formulario de descarga */}
      <ScraptDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

      {/* Contenedor main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">
        
        {
          loading

          ?

          <TableLoader/>

          :

          <div className="w-full lg:w-4/5">

          <div className="flex justify-start items-center gap-2 pl-4 text-gray-600">

            <Typography>
                  Página:
            </Typography>
            <FaAngleLeft 
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage === 0 ? 'hidden' :''}`}
            onClick={handleFirstDisplayedPageDecrement}
            />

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

            <FaAngleRight
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
            onClick={handleFfirstDisplayedPageIncrement}
            />

            </div>

            <Card className="my-2">

            <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
              <table className="w-full min-w-[640px] table-auto">
                <thead>
                  <tr>
                    {["Registro", "Fecha", "No. Piezas", "Productos"].map((el,key) => (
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
                <tbody>
                  {pagination.map(
                    ({id, User,totalScrap,MicroScraps,date}, key) => {
                      const className = `py-3 px-5 ${
                        key === pagination.length - 1
                          ? ""
                          : "border-b border-blue-gray-50"
                      }`;


                      const scrapFecha = new Date(date)

                      return (
                        <tr key={id} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300"
                        onClick={ () => handlerDetail(key)}
                        >
                          <td className={className}>
                            <div className="flex items-center gap-4">

                              <div>
                                <Typography
                                  variant="small"
                                  color="blue-gray"
                                  className="font-semibold"
                                >
                                  No.{id}
                                </Typography>
                                <Typography className="text-xs font-normal text-blue-gray-500">
                                {User?.firstName}
                                </Typography>
                              </div>
                            </div>
                          </td>
                          {/* Columna para la fecha */}
                          <td className={className}>

                              {
                                date &&
                                <Typography className=" text-indigo-900 uppercase">
                                  {scrapFecha.getDate()} / {scrapFecha.getMonth() + 1} / {scrapFecha.getFullYear()}
                                </Typography>
                              }
                          </td>
                          <td className={className}>
                            <Typography className=" text-indigo-900 uppercase">
                              {totalScrap}
                            </Typography>
                          </td>
                          <td className={className}>
                            {MicroScraps.map((element,key)=>(
                              <Typography key={key} className="text-xs text-indigo-900 uppercase">
                                  {element.Products[0].name.replaceAll("@","")}
                              </Typography>
                            ))}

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

            <FaAngleLeft 
            className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage === 0 ? 'hidden' :''}`}
            onClick={handleFirstDisplayedPageDecrement}
            />

            {displayedPages.map((el,key)=>(
              <Typography 
              key={key}
              className={`${selectedPage+1 === el ? 'text-pink-900 font-bold' : ''}
              hover:cursor-pointer hover:text-indigo-500 transform-colors duration-300`}
              onClick={() =>handleSelectPage(el-1)}
              >
                {el}
              </Typography>
            ))}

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
                  
                  {/* Se declara el selector del estado */}
                  <Select label="Usuario" color="indigo" 
                  onChange={e=>handleSelect(e,'userId')}
                  value={filtro.userId}
                  >
                    {
                      users.map((el,key)=>(
                        <Option  key={key} value={el.id}>{el.firstName+' '+el.lastName}</Option>
                      ))
                    }
                  </Select>

                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label="Fecha inicial" color="indigo" 
                  name="fromDate" value={filtro.fromDate} type="date"
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el input para el nombre */}
                  <Input variant="Fecha final" label="Subalmacen" color="indigo" 
                  name="toDate" value={filtro.toDate} type="date"
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el input para el nombre */}
                  <Input variant="standar" label="Id Producto" color="indigo" 
                  name="productId" value={filtro.productId}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el selector del estado */}
                  <Select label="Producto" color="indigo" 
                  onChange={e=>handleSelect(e,'nameProduct')}
                  value={filtro.nameProduct}
                  >
                    {
                      nameList.map((el, key)=>(
                        <Option key={key} value={el.name}>{`#${el?.id} - ${el?.name?.replaceAll('@','')}`}</Option>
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

export default BoxesTable