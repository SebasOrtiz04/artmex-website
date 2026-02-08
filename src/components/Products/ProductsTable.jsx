//Importamos lo hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

//Importamos los componentes
import Derechos from '../Derechos'
import ProductDetail from './ProductDetail';
import TableLoader from '../TableLoader';

//Importamos las acciones de redux
import {getAllProducts} from '../../redux/actions/products/productsActions'

//Importamos componentes de material tailwind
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
  
const UsersTable = () => {

  //Declaración del dispatch
  const dispatch = useDispatch();

  //Declaracion de los states de redux
  const loading = useSelector(state => state.loading);
  const colores = useSelector(state => state.colores);
  const languaje = useSelector(state => state.languaje);
  const {allProducts, isLoading:{getAllProducts : getAllLoading}} = useSelector(state => state.productControl);

  //Declaramos el loader
  const [loader, setLoader] = useState(null);

  //Actualizamos el loader
  useEffect(()=>{
    loading ? setLoader(<Spinner className="h-4 w-4" color="indigo"/>) : setLoader( languaje.value === "En" ? "Apply" : "Aplicar" );
  },[loading, languaje]);

//LOGICA PÁGINACIÓN-----------------------------

  //Declaración states de páginación
  const [selectedPage, setSelectedPage] = useState(0);
  const [elementsOnPage, setElementsOnPages] = useState(10);
  const [numberOfPages, setNumberOfPages] = useState(allProducts.length === undefined ? 1 : Math.ceil(allProducts.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])
  
  //Actualización del número de páginas
  useEffect(()=>{
    setNumberOfPages(allProducts.length === undefined ? 1 : Math.ceil(allProducts.length/elementsOnPage))
  },[allProducts])

  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((el,key)=>firstDisplayedPage + key+1 > numberOfPages 
      ? null 
      :firstDisplayedPage + key+1))     
    )
  },[firstDisplayedPage,numberOfPages])

  //Actualización de los elementos de la páginación
  useEffect(()=>{
    let newArray = []
    for(let i=selectedPage*elementsOnPage;i<selectedPage*elementsOnPage+elementsOnPage;i++){
      if(allProducts[i])newArray.push(allProducts[i])
    }
    setPagination(newArray)
  },[selectedPage,allProducts])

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
  "tipo": "",
  "colorPrimario": undefined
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
  const handleFilter = () => dispatch(getAllProducts(filtro));

  //Manejador borrar filtro
  const handleDeleteFilter = () => {

    //Seteamos el estado del filtro
    setFiltro({
      "name": "",
      "tipo": "",
      "colorPrimario": undefined
    })

    //Despachamos todos los usuarios
    dispatch(getAllProducts());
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

    //Se declara el contenedor padre
    <div className="mt-5">

      {/* formulario de descarga */}
      <ProductDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

      {/* Se declara el contenedor del main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">
        
        {
          getAllLoading ?
          <TableLoader/> :
          <div className="w-full lg:w-4/5">
        
            {/* Se declara el contenedor de los controlos de la páginación superior */}
            <div className="flex justify-start items-center gap-2 pl-4 text-gray-600">

              {/* Se declara el titulo de la páginación */}
              <Typography>
                {languaje.value === "En" ? "Page:" : "Página:"}
              </Typography>

              {/* Se declara la flecha a la izquierda para los selectores de páginas */}
              <FaAngleLeft 
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
              transition-colors duration-300
              ${firstDisplayedPage === 0 ? 'hidden' :''}`}
              onClick={handleFirstDisplayedPageDecrement}
              />

              {/* Se declara el ciclo para renderizar los selectores de páginas a visualizar */}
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

              {/* Se declara la flecha a la derecha para los selectores de págias a visualizar */}
              <FaAngleRight
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
              transition-colors duration-300
              ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
              onClick={handleFfirstDisplayedPageIncrement}
              />

          </div>
          
        {/* Se declara el card para la tabla */}
        <Card className="my-2">

          {/* Se declara el cuerpo de la card para la tabla */}
          <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
            
            {/* Se declara la tabla de allProducts */}
            <table className="w-full min-w-[640px] table-auto">
              
              {/* Se declara el head de la tabla */}
              <thead>
                
                <tr>
                  {/* Se declara un array con los titulos de la tabla */}
                  {[
                      languaje.value === "En" ? "Product" : "Producto", 
                      "Stock", 
                      languaje.value === "En" ? "Avarage Cost" : "Costo Promedio", 
                      languaje.value === "En" ? "Primary Color" : "Color Primario",
                      languaje.value === "En" ? "PSecundary Color" : "Color Secundario"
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

              {/* Se declara el cuerpo de la tabla */}
              <tbody>

                {/* Se itera el array de la paginación */}
                {pagination.map(
                  ({id, name, ammount, averageCost, imageProduct, colorPrimario, colorSecundario}, key) => {
                    const className = `py-3 px-5 ${
                      key === pagination.length - 1
                        ? ""
                        : "border-b border-blue-gray-50"
                    }`;

                    return (

                      // Se declara la fila para el producto
                      <tr key={key} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300"
                      onClick={ () => handlerDetail(key)}
                      >
                        
                        {/* Se declara la columna para el nombre del producto */}
                        <td className={className}>
                          <div className="flex items-center gap-4">

                            {/* Se declara la imagen del producto */}
                            <img src={imageProduct} className="w-16 h-16 rounded-full" loading="lazy" alt={name} />
                            
                            {/* Se declara el contenedor para el nombre del producto */}
                            <div>
                              <Typography
                              variant="small"
                              color="blue-gray"
                              className="font-semibold"
                              >
                                <span className="text-lg text-indigo-900">
                                #{id}
                                </span> {name.replaceAll("@"," ")}
                              </Typography>
                            </div>
                          </div>
                        </td>

                        {/* Se declara la columna para el monto */}
                        <td className={className}>
                          
                          <Typography
                          className="text-sm text-indigo-900 uppercase"
                          >
                            {ammount || 0} {languaje.value === "En" ? "Pieces" : "Piezas"}
                          </Typography>
                        </td>

                        {/* Se declara la columna para el costo promedio */}
                        <td className={className}>
                          <Typography
                          className="text-xs text-indigo-900 uppercase"
                          >
                            ${ averageCost?.toFixed(2) || 0 } MXN
                          </Typography>
                        </td>


                        {/* Se declara la columna para el precio de nuevayork     */}
                        <td className={className}>
                          <Typography
                          className="text-xs text-indigo-900 uppercase"
                          >
                            {colorPrimario ? colorPrimario : ""}
                          </Typography>
                        </td>

                        {/* Se declara la tabla para el precio de chicago */}
                        <td className={className}>
                          <Typography
                          className="text-xs text-indigo-900 uppercase"
                          >
                            {colorSecundario ? colorSecundario : ""}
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

        {/* Se declara el contenedor de la páginación inferior */}
        <div className="flex justify-center items-center gap-2 pl-4 pb-6 text-gray-600 w-full">

        {/* Se define la flecha a la izquierda de  los selectores de páginación */}
        <FaAngleLeft 
        className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
        transition-colors duration-300
        ${firstDisplayedPage === 0 ? 'hidden' :''}`}
        onClick={handleFirstDisplayedPageDecrement}
        />

        {/* Se iteran los selecotres a visualizar */}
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

        {/* Se declara la felcha a la derecha para visualizar los selectores de la paginación */}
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
                  <Input label={languaje.value === "En" ? "Search" : "Búsqueda"} color="indigo" 
                  name="name" value={filtro.name}
                  onChange={e=>handleInputText(e)}
                  />
                  
                  {/* Se declara el input para el nombre */}
                  <Input label={languaje.value === "En" ? "Description" : "Descripción"} color="indigo" 
                  name="tipo" value={filtro.tipo}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el selector del estado */}
                  <Select label={languaje.value === "En" ? "Primary Color" : "Color Primario"} color="indigo" 
                  onChange={e=>handleSelect(e,'colorPrimario')}
                  value={filtro.colorPrimario}
                  >
                    {
                      colores.map((el,key)=>(
                        <Option key={key} value={el}>{el}</Option>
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

export default UsersTable
