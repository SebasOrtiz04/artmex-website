//Importamos los hooks
import { useEffect, useState } from 'react';
import {  useSelector } from 'react-redux';

//Importamos lso componentes
import Derechos from '../Derechos';
import BoxDetail from '../BoxDetail';
import TableLoader from '../TableLoader';

import {

  Card,
  CardBody,
  CardFooter,
  Typography
} from "@material-tailwind/react";
import { Pagination } from '../Helpers/Pagination';
import BoxesFilter from './BoxesFilter';

//Importamos componentes de react-icons/fa

  
const BoxesTable = () => {

  const {isLoading, allBoxes} = useSelector(state => state.boxControl);

  //Se crea un estado para abriri el cuadro de dialogo
  const [openDetail, setopenDetail] = useState(false);
  const [selectedObject, setSelectedObject] = useState({});

  //Se crea el manejador para abrir el formulario del chofer
  const handlerOpenDetail = () => setopenDetail(!openDetail)

  const handlerDetail = key => {
    const {data} = allBoxes
    if(!data) return
    setSelectedObject(data[key]);
    handlerOpenDetail();
  }

  return (

    //Contenedor padre
    <div className="mt-5">

    <BoxDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

      {/* Contenedor main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">

        {/* Se declara el contenedor den la tablay la paginación */}

      <div className="w-full lg:w-4/5 flex flex-col gap-5 items-center">

       {
         isLoading.getAllBoxes 
         ? <TableLoader/>
        :
         
         <div className="w-full">
          
          <Card className="my-2">

          {/* Cuerpo del card */}
          <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
            
            {/* Tabla de cajas */}
            <table className="w-full min-w-[640px] table-auto">
              
              {/* Cabezera de la tabla de cajas */}
              <thead>

                {/* Array de los titulos de la tabla */}
                <tr>
                  {["Caja", "Fecha", "Dimensiones", "Productos"].map((el,key) => (
                    
                    <th key={key} className="border-b border-blue-gray-50 py-3 px-5 text-left">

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
                {allBoxes?.data?.map(
                  ({id, User,high,wide,large,date,Boxammounts}, key) => {
                    const className = `py-3 px-5 ${
                      key === allBoxes?.data?.length - 1
                        ? ""
                        : "border-b border-blue-gray-50"
                      }`;
                      
                      
                      const boxDate = new Date(date);
                      
                      return (
                        
                        // Fila de la caja
                        <tr key={key} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300"
                        onClick={ () => handlerDetail(key)}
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
                              {User?.firstName}
                              </Typography>
                            </div>
                          </div>
                        </td>

                        {/* Columna para la fecha */}
                        <td className={className}>
                            {
                              date  && (
                                <Typography className=" text-indigo-900 uppercase">
                                  {boxDate.getDate()} / {boxDate.getMonth() + 1} / {boxDate.getFullYear()}
                                </Typography>
                              )  
                              
                            }
                        </td>

                        {/* Columna de las dimensiones */}
                        <td className={className}>
                          <Typography
                          className=" text-indigo-900 flex flex-col text-sm"
                          >
                            <span>
                              Alto: {high}cm
                            </span>
                            <span>
                              Ancho: {wide}cm
                            </span>
                            <span>
                              Largo: {large}cm
                            </span>

                          </Typography>
                        </td>

                        {/* Columna de productos */}
                        <td className={className}>
                          {
                            Boxammounts.map((element, key)=>(
                              <Typography key={key} className="text-xs text-indigo-900 uppercase">
                                {element.Product.name.replaceAll("@"," ")}: 
                                {element.ammount} piezas
                              </Typography>
                            ))
                          }
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </CardBody>
          <CardFooter>
          </CardFooter>
        </Card>

      </div>
       }

       <Pagination lastPage={allBoxes?.totalPages} currentPage={allBoxes?.currentPage}  />
       </div>
        

        {/* Se declara el contenedor del filtro */}
        <BoxesFilter/>
 
      </main>      

      <Derechos/>

    </div>
  )
}

export default BoxesTable