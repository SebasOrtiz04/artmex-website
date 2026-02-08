//Importaciones de Hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
//Importamos componentes de material tailwind
import {
    Card,
    CardBody,
    Typography,
    Chip,
    Button,
  } from "@material-tailwind/react";

//Importamos componentes de react-icons/fa
import{
  FaAngleLeft,
   FaAngleRight,
} from 'react-icons/fa'


import { filterUsers, getAllUsers, ResetSetLunchHour, ResetSetLunchHourStatus, ResetSetWorkSchedule, ResetSetWorkScheduleStatus } from '@/redux/actions/users/userActions';
import { getAllCountries } from '@/redux/actions/countries/countriesActions';
import Permissions from './Permissions';
import Derechos from '../Derechos';
import UsersDetail from './UsersDetail';
import TableLoader from '../TableLoader';
import UserFilter from './UserFilter';
import { filterUsersInitialState } from '@/data/formInitialStates';
import UserSchedule from './UserSchedule';
  
const UsersTable = () => {

  //Declaración del dispatch
  const dispatch = useDispatch();

  //Declaración de states de redux
  const login = useSelector(state => state.login)
  const usuarios = useSelector(state => state.allUsers);
  const loading = useSelector(state => state.loading);
  const {value: languaje} = useSelector(state => state.languaje);
  const { status,workSchedule, lunchHour} = useSelector( state => state.userControl)
  
  //LOGICA PÁGINACIÓN-----------------------------
  
  //Declaración states de páginación
  const [selectedPage, setSelectedPage] = useState(0);
  // eslint-disable-next-line no-unused-vars
  const [elementsOnPage, setElementsOnPages] = useState(10);
  const [numberOfPages, setNumberOfPages] = useState(Math.ceil(usuarios.length/elementsOnPage));
  const [firstDisplayedPage, setFirstDisplayedPage] = useState(0)
  const [displayedPages, setDisplayedPages] = useState([])
  const [pagination, setPagination] = useState([])
  const[filtro, setFiltro] = useState(filterUsersInitialState)
  const [openDetail, setopenDetail] = useState(false);
  const [selectedObject, setSelectedObject] = useState({});
  const [openPermissions, setOpenPermissions] = useState(false);
  const [ready, setReady] = useState(false)
  const [openSchedule, setOpenSchedule] = useState(false);

  useEffect(()=>{
    setReady(true)
    return () => setReady(false)
  },[])

  useEffect(()=>{
    if(!ready) return
    dispatch(getAllUsers())
    dispatch(getAllCountries())
  },[ready]);

  //Actualización del número de páginas
  useEffect(()=>{
    setNumberOfPages(usuarios.length === undefined ? 1 : Math.ceil(usuarios.length/elementsOnPage))
  
    if(status.setWorkSchedule !== 200 && status.setLunchHour !== 200) return
    
    if(workSchedule?.id){      
      const newObj = usuarios.find(el => el?.id === parseInt(workSchedule?.userId))
      setSelectedObject(newObj)
      dispatch(ResetSetWorkSchedule())
      dispatch(ResetSetWorkScheduleStatus())
    }
    
    if(lunchHour?.id){      
      const newObj = usuarios.find(el => el?.WorkSchedule?.id === parseInt(lunchHour?.workScheduleId))
      setSelectedObject(newObj)
      dispatch(ResetSetLunchHour())
      dispatch(ResetSetLunchHourStatus())
    }
    
  },[usuarios])

  //Actualización de los selectores de páginas
  useEffect(()=>{
    setDisplayedPages(
      Array(3).fill().map(((el,key)=>firstDisplayedPage + key+1 > numberOfPages 
      ? null 
      :firstDisplayedPage + key+1))     
    )
  },[firstDisplayedPage,usuarios])

  //Actualización de los elementos de la páginación
  useEffect(()=>{
    let newArray = []
    for(let i=selectedPage*elementsOnPage;i<selectedPage*elementsOnPage+elementsOnPage;i++){
      if(usuarios[i])newArray.push(usuarios[i])
    }
    setPagination(newArray)
  },[selectedPage,usuarios])
  
  useEffect(()=>{
    handleFilter();
  },[filtro])

  useEffect(() => {
    if(status.setWorkSchedule !== 200) return
    handleFilter();
  },[status.setWorkSchedule])

  useEffect(() => {
    if(status.setLunchHour !== 200) return
    handleFilter();
  },[status.setLunchHour])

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

  const handleFilter = () => dispatch(filterUsers(filtro));
  const handlerOpenDetail = () => setopenDetail(!openDetail)

  const handlerDetail = key => {
    setSelectedObject(pagination[key]);
    handlerOpenDetail();
  }

  const handlerOpenPermissions = () => setOpenPermissions(!openPermissions)

  const handlerPermissions = key => {
    setSelectedObject(pagination[key]);
    handlerOpenPermissions();
  }

  const handlerOpenSchedule = () => setOpenSchedule(!openSchedule)

  const handlerSchedule = key => {
    setSelectedObject(pagination[key]);
    handlerOpenSchedule();
  }

//TERMINA LA LÓGICA PARA MOSTRAR PARA MOSTRAR MODAL DEL DETAIL.................................
  
return (

    //Se declara el contenedor padre
    <div className="mt-5">

      <UsersDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

      <Permissions open={openPermissions} handlerOpen={handlerOpenPermissions} obj={selectedObject}/>

      <UserSchedule open={openSchedule} handlerOpen={handlerOpenSchedule} obj={selectedObject}/>
      
      {/* Se declara el contenedor main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">
        
        {
          loading
          ? <TableLoader/>
          : (

            <div className="w-full lg:w-4/5">

            {/* Se declara el contenedor de la paginación */}
            <div className="flex justify-start items-center gap-2 pl-4 text-gray-600">

              {/* Se declara el titulo de la paginación superior */}
              <Typography>{languaje === 'Esp' ? 'Página' : 'Page'}: </Typography>

              {/* Se declara la flecha para visualizar páginas hacia la izquierda */}
              <FaAngleLeft 
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
              transition-colors duration-300
              ${firstDisplayedPage === 0 ? 'hidden' :''}`}
              onClick={handleFirstDisplayedPageDecrement}
              />

              {/* Se declaran las páginas a visualizar para seleccionar */}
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

              {/* Se declara la flecha para visualizar páginas a la drecha */}
              <FaAngleRight
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
              transition-colors duration-300
              ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
              onClick={handleFfirstDisplayedPageIncrement}
              />
              
            </div>

            {/* Se declara el card de la tabla */}
            <Card className=" my-2">

              {/* Se declara el cuerpo del card */}
              <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
                
                {/* Se declara la tabla */}
                <table className="w-full min-w-[640px] table-auto">

                  {/* Se declara el header de la tabla */}
                  <thead>

                    <tr>
                      {/* Se delcara un array con los titulos de la tabla  */}
                      {["Empleado", "Telefono", "Rol", "Estado", "", "",""].map((el,key) => (
                        <th
                          key={key}
                          className="border-b border-blue-gray-50 py-3 px-5 text-left"
                      
                        >
                          {/* Se colocan los titulos del array */}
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
                      ({id, firstName, lastName, email,Role, state,phone}, key) => {
                        const className = `py-3 px-5 ${
                          key === pagination.length - 1
                            ? ""
                            : "border-b border-blue-gray-50"
                        }`;
                        return (

                          // Se dclara la fila de cada usuario
                          <tr key={id} className="hover:bg-gray-100 transition-colors duration-300"
                          >
                            
                            {/* Se declara la columna para el nombre y el correo del usuario */}
                            <td className={className}>
                              <div className="flex items-center gap-4">
                                
                                {/* Se declara el contenedor para el nombre, apellido y el correo */}
                                <div>
                                  <Typography
                                    variant="small"
                                    color="blue-gray"
                                    className="font-semibold"
                                  >
                                    {firstName + ' ' + lastName}
                                  </Typography>
                                  <Typography className="text-xs font-normal text-blue-gray-500">
                                    {email}
                                  </Typography>
                                </div>

                              </div>
                            </td>

                            {/* Se declara la columna para el número telefónico */}
                            <td className={className}>
                              <Typography
                              className="text-sm text-indigo-900 uppercase"
                              >
                                {phone}
                              </Typography>
                            </td>

                            {/* Se declara la columna para el rol */}
                            <td className={className}>
                              <Typography
                              className="text-xs text-indigo-900 uppercase"
                              >
                                {Role.roleStack}
                              </Typography>
                            </td>

                            {/* Se declara la columnta para el estado */}
                            <td className={className}>
                              <Chip
                              variant="gradient"
                              color={state ? "green" : "blue-gray"}
                              value={state ? "activo" : "inactivo"}
                              className="py-0.5 px-2 text-[11px] font-medium"
                              />
                            </td>

                            {/* Se declara la columna para el botón de permisos */}
                            <td className={className}>
                              <Button variant="text" size="sm" onClick={ ()=> handlerSchedule (key)} disabled={!login.permission.editUsers}>
                                <Typography className="text-xs font-semibold text-blue-gray-600 hover:text-gray-800 hover:cursor-pointer capitalize">
                                  {languaje === 'Esp' ? 'Horario' : 'Schedule'}
                                </Typography>
                              </Button>
                            </td>

                            {/* Se declara la columna para el botón de permisos */}
                            <td className={className}>
                              <Button variant="text" size="sm" onClick={ ()=> handlerPermissions(key)} disabled={!login.permission.editUsers}>
                                <Typography className="text-xs font-semibold text-blue-gray-600 hover:text-gray-800 hover:cursor-pointer capitalize">
                                  { languaje === 'Esp' ? 'Permisos' : 'Permissions' }
                                </Typography>
                              </Button>
                            </td>

                            {/* Se declara el boton para editar el usuario */}
                            <td className={className}>
                              <Button variant="text" size="sm" onClick={ ()=> handlerDetail(key)}>
                                <Typography className="text-xs font-semibold text-blue-gray-600 hover:text-gray-800 hover:cursor-pointer capitalize">
                                  { languaje === 'Esp' ? 'Detalle' : 'Detail' }
                                </Typography>
                              </Button>
                            </td>
                          </tr>
                        );
                      }
                    )}
                  </tbody>
                </table>
              </CardBody>
            </Card>

            {/* Se declara el contenedor del paginador inferior */}
            <div className="flex justify-center items-center gap-2 pl-4 pb-6 text-gray-600 w-full">

              {/* Se declara la flecha para mostras las páginas a la izquierda */}
              <FaAngleLeft 
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
              transition-colors duration-300
              ${firstDisplayedPage === 0 ? 'hidden' :''}`}
              onClick={handleFirstDisplayedPageDecrement}
              />

              {/* Se muestran los selectores de las páginas a visualizar */}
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

              {/* Se declara la flecha para mostras las páginas a la derecha */}
              <FaAngleRight
              className={`text-sm hover:text-indigo-500 hover:cursor-pointer 
              transition-colors duration-300
              ${firstDisplayedPage >= numberOfPages-3 ? 'hidden' :''}`}
              onClick={handleFfirstDisplayedPageIncrement}
              />

            </div>
          </div>
          )

        }

        <UserFilter filtro={filtro} setFiltro={setFiltro} handleFilter={handleFilter} loading={loading} />

      </main>

      {/* Se declaran los derechos */}
      <Derechos/>
    </div>
  )
}

export default UsersTable
