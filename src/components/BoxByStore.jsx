//Importamos los hooks
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

//Importamos lso componentes
import Loader from '../components/Loader';
import BoxDetail from './BoxDetail';

//Importamos las acciones de redux
import { filterBoxes } from '../redux/actions/boxes/boxesActions';

//Importamos los componentes de material tailwind
import {
  Card,
  CardBody,
  Typography,
} from "@material-tailwind/react";

//Importamos componentes de react-icons/fa
import PropTypes from 'prop-types';
import {
  FaAngleLeft,
  FaAngleRight
} from 'react-icons/fa';

const BoxByStore = (props) => {

  //Declaramos el dispatch
  const dispatch = useDispatch();

  //Declaramos los estados de redux
  const loading = useSelector(state => state.loading);
  const boxes = useSelector(state => state.allBoxes);
  const languaje = useSelector(state => state.languaje);

  //Despachamos las cajas
  useEffect(() => {
    dispatch(filterBoxes({ "storeId": props.storeId }))
  }, []);


  //Declaramos el loader
  const [loader, setLoader] = useState(null);

  //Actualizamos el loader
  useEffect(() => {
    loading ? setLoader(<Loader />) : setLoader(null);
  }, [loading]);

  //LOGICA PÁGINACIÓN-----------------------------

  //Declaración states de páginación
  const [selectedPage, setSelectedPage] = useState(0);
  // eslint-disable-next-line no-unused-vars
  const [elementsOnPage, setElementsOnPages] = useState(5);
  const [numberOfPages, setNumberOfPages] = useState(Math.ceil(boxes.length / elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])

  //Actualización del número de páginas
  useEffect(() => {
    setNumberOfPages(Math.ceil(boxes.length / elementsOnPage))
    setSelectedPage(0);
    console.log(boxes)
  }, [boxes,])

  //Actualización de los selectores de páginas
  useEffect(() => {
    setDisplayedPages(
      Array(3).fill().map(((el, key) => firstDisplayedPage + key + 1 > numberOfPages
        ? null
        : firstDisplayedPage + key + 1))
    )
  }, [firstDisplayedPage, boxes, numberOfPages])

  //Actualización de los elementos de la páginación
  useEffect(() => {
    let newArray = []
    for (let i = selectedPage * elementsOnPage; i < selectedPage * elementsOnPage + elementsOnPage; i++) {
      if (boxes[i]) newArray.push(boxes[i])
    }
    setPagination(newArray)
  }, [selectedPage, boxes])

  //Manejador para umentar los selectores de página
  const handleFfirstDisplayedPageIncrement = (() => {
    let newValue = firstDisplayedPage + 1
    setFirstDisplayedPage(newValue)
  })

  //Mánejador para decrementar los selectores de página
  const handleFirstDisplayedPageDecrement = (() => {
    let newValue = firstDisplayedPage - 1
    setFirstDisplayedPage(newValue)
  })

  //Manejador para seleccionar una página
  const handleSelectPage = (value => {
    setSelectedPage(value)
  })

  //TERMINA LOGICA PÁGINACIÓN-----------------------------

  //INICIA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

  //Se crea un estado para abriri el cuadro de dialogo
  const [openDetail, setopenDetail] = useState(false);

  //Se crea el manejador para abrir el formulario del chofer
  const handlerOpenDetail = () => setopenDetail(!openDetail)

  //Al cerrarce el dialogo de choferes se actualizan los choferes
  useEffect(() => {
    // if(!openDetail)dispatch(allTrailers())
  }, [openDetail])

  const [selectedObject, setSelectedObject] = useState({});

  const handlerDetail = key => {

    setSelectedObject(boxes[key]);
    handlerOpenDetail();

  }

  //TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

  return (

    //Contenedor padre
    <div className="mt-5">

      <BoxDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject} />

      {/* Loader */}
      {loader}

      {/* Contenedor main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">

        {/* Se declara el contenedor den la tablay la paginación */}
        <div className="w-full lg:w-4/5">

          {/* Se declara el contenedor de la páginación superior */}
          <div className="flex justify-start items-center gap-2 pl-4 text-gray-600">

            {/* Titulo de la paginación */}
            <Typography>
              {languaje.value === 'En' ? 'Pages:' : 'Páginas:'}
            </Typography>

            {/* Flecha izquierda para recorrer los selectores de páginas */}
            <FaAngleLeft
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage === 0 ? 'hidden' : ''}`}
              onClick={handleFirstDisplayedPageDecrement}
            />

            {/* Se iteran los selectores de página a mostrar */}
            {displayedPages.map((el, key) => (
              <Typography
                key={key}
                className={`${selectedPage + 1 === el ? 'text-pink-900 font-bold' : ''}
              hover:cursor-pointer hover:text-indigo-500 transform-colors duration-300`}
                onClick={() => handleSelectPage(el - 1)}
              >
                {el}
              </Typography>
            ))}

            {/* Flecha derecha para recorrer los selectores de página */}
            <FaAngleRight
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage >= numberOfPages - 3 ? 'hidden' : ''}`}
              onClick={handleFfirstDisplayedPageIncrement}
            />

          </div>

          {/* Card de la tabla */}
          <Card className="my-2 shadow-2xl bg-indigo-500/5">

            {/* Cuerpo del card */}
            <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">

              {/* Tabla de cajas */}
              <table className="w-full min-w-[640px] table-auto">

                {/* Cabezera de la tabla de cajas */}
                <thead>

                  {/* Array de los titulos de la tabla */}
                  <tr>
                    {[
                      languaje.value === "En" ? "Box" : "Caja",
                      languaje.value === "En" ? "Date" : "Fecha",
                      languaje.value === "En" ? "Dimensions" : "Dimensiones",
                      languaje.value === "En" ? "Products" : "Productos"
                    ].map((el, key) => (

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
                    ({ id, User, high, wide, large, date, Boxammounts }, key) => {
                      const className = `py-3 px-5 ${key === pagination.length - 1
                        ? ""
                        : "border-b border-blue-gray-50"
                        }`;

                      const boxDate = new Date(date);

                      return (

                        // Fila de la caja
                        <tr key={key} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300"
                          onClick={() => handlerDetail(key)}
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
                                  BOX{id}
                                </Typography>
                                <Typography className="text-xs font-normal text-blue-gray-500">
                                  {User.firstName}
                                </Typography>
                              </div>
                            </div>
                          </td>

                          {/* Columna de la fecha */}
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

                                    {boxDate.getDate()} / {boxDate.getMonth() + 1} / {boxDate.getFullYear()}

                                  </Typography>

                                  : ""



                              }
                            </Typography>
                          </td>

                          {/* Columna de las dimensiones */}
                          <td className={className}>
                            <Typography
                              className=" text-indigo-900 flex flex-col text-sm"
                            >
                              <span>
                                {languaje.value === 'En' ? 'High:' : 'Alto:'} {high}cm
                              </span>
                              <span>
                                {languaje.value === 'En' ? 'Width:' : 'Ancho:'} {wide}cm
                              </span>
                              <span>
                                {languaje.value === 'En' ? 'Large:' : 'Largo:'} {large}cm
                              </span>

                            </Typography>
                          </td>

                          {/* Columna de productos */}
                          <td className={className}>
                            {Boxammounts.map((element, i) => (
                              <Typography key={i} className="text-xs text-indigo-900 uppercase">
                                {element.Product && element.Product.name.replaceAll("@", " ")}:
                                {element.ammount} {languaje.value === 'En' ? 'Pieces' : 'Piezas'}
                              </Typography>
                            )
                            )}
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
            ${firstDisplayedPage === 0 ? 'hidden' : ''}`}
              onClick={handleFirstDisplayedPageDecrement}
            />

            {/* Se iteran los selectores de página */}
            {displayedPages.map((el, key) => (
              <Typography
                key={key}
                className={`${selectedPage + 1 === el ? 'text-pink-900 font-bold' : ''}
              hover:cursor-pointer hover:text-indigo-500 transform-colors duration-300`}
                onClick={() => handleSelectPage(el - 1)}
              >
                {el}
              </Typography>
            ))}

            {/* Flecha a la derecha para recorrer los selectores de página */}
            <FaAngleRight
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
            transition-colors duration-300
            ${firstDisplayedPage >= numberOfPages - 3 ? 'hidden' : ''}`}
              onClick={handleFfirstDisplayedPageIncrement}
            />

          </div>
        </div>
      </main>

    </div>
  )
}

BoxByStore.propTypes = {
  storeId: PropTypes.string
}

export default BoxByStore