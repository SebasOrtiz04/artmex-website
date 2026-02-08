import { handlerSelect } from '@/helpers/helpersForm'
import { getAllUsers } from '@/redux/actions/users/userActions'
import { Button, Card, CardFooter, Input, Option, Select, Spinner, Switch } from '@material-tailwind/react'
import PropTypes from 'prop-types'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const UserFilter = ({filtro, setFiltro, handleFilter, loading}) => {

    const dispatch = useDispatch();

    const countries = useSelector(state => state.allCountries)
    const roles = useSelector(state => state.roles)
    const permisos = useSelector(state => state.permisos)

    const [loader, setLoader] = useState(null);

    //Actualizamos el loader
    useEffect(()=>{
        loading ? setLoader(<Spinner className="h-4 w-4" color="indigo"/>) : setLoader("Aplicar");
    },[loading]);
  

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

    //Manejador borrar filtro
    const handleDeleteFilter = () => {
  
      //Seteamos el estado del filtro
      setFiltro({
        "roleStack": undefined,
         "country":  undefined,
         "permissionStack": undefined,
         "userName": "",
         "firstName": "",
         "state": true
      })
  
      //Despachamos todos los usuarios
      dispatch(getAllUsers());
    }


  const handleInputText = e => {
    
    //Se hace una copia del objeto modificando la propiedad indicada
    let newConfig = {
      ...filtro,
      [e.target.name]:e.target.value
    }

    //Se setea el filtro
    setFiltro(newConfig)
  }

  //Se crea el controlador del input tipo switch
  const handleSwitch = e =>{
    //Se hace una copia del objeto modificando la propiedad indicada
    let newConfig = {
      ...filtro,
      [e.target.name]:e.target.checked
    }

    //Se setea el filtro
    setFiltro(newConfig)
          
  }


  return (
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
                  
                  {/* Se declara el selector de los roles */}
                  <Select label="Rol" color="indigo" 
                  onChange={e=>handlerSelect(e,'roleStack')}
                  value={filtro?.roleStack}
                  >
                      {
                        roles.map((rol,key)=>(
                          <Option key={key} value={rol}>{rol}</Option>
                        ))
                      }
                    </Select>

                    {/* Se declara el selector de los paises */}
                    <Select label="País" color="indigo" 
                    onChange={e=>handleSelect(e,'country')}
                    >
                      
                      {
                        countries.map((country,key)=>(
                          <Option key={key} value={country.name}>{country.name}</Option>
                        ))
                      }
                    </Select>

                    {/* Se declara el selector de los permisos */}
                    <Select label="Permisos" color="indigo" 
                    onChange={e=>handleSelect(e,'permissionStack')}
                    >
                      <Option value=""></Option>
                      {
                        permisos.map((permiso, key)=>(
                          <Option key={key} value={permiso.etiqueta} >{permiso.etiqueta}</Option>
                        ))
                      }
                    </Select>

                    {/* Se declara el input del nombre de usuario */}
                    <Input variant="standar" label="Usuario" color="indigo" 
                    name="userName" value={filtro?.userName}
                    onChange={e=>handleInputText(e)}
                    />

                    {/* Se declara el input para el nombre */}
                    <Input variant="standar" label="Nombre" color="indigo" 
                    name="firstName" value={filtro?.firstName}
                    onChange={e=>handleInputText(e)}
                    />

                    {/* Se declara el input del estado del usuario */}
                    <Switch id="indigo" label="Activo" color="indigo" 
                    checked={filtro?.state} name="state"
                    onChange={e=>handleSwitch(e)}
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
  )
}

UserFilter.propTypes = {
    filtro : PropTypes.object.isRequired,
    setFiltro : PropTypes.func.isRequired  ,
    handleFilter : PropTypes.func.isRequired,
    loading : PropTypes.bool.isRequired

}

export default UserFilter