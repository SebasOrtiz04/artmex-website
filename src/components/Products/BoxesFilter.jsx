import { formFilterBoxInitialState } from '@/data/formInitialStates';
import { getAllBoxes } from '@/redux/actions/boxes/boxesActions';
import { getAllProducts, GetNameListProducts } from '@/redux/actions/products/productsActions';
import { getAllUsers } from '@/redux/actions/users/userActions';
import { Button, Card, CardFooter, Input, Option, Select, Spinner } from '@material-tailwind/react'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';

const BoxesFilter = () => {

    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();

    const products = useSelector(state => state.allProducts);
    const {nameList} = useSelector(state => state.productControl);
    const users = useSelector(state => state.allUsers);
    const loading = useSelector(state => state.loading);
    //Declaramos el loader
    const [loader, setLoader] = useState(null);
    const [ready, setReady] = useState(false);
    
    const[filtro, setFiltro] = useState(formFilterBoxInitialState)

    useEffect(()=>{
        setReady(true);
        return () => setReady(false);
    },[])

    useEffect(()=>{
        if(!ready) return;
        //Despachamos todos los usuarios
        dispatch(getAllUsers());
        dispatch(GetNameListProducts());
    },[ready])

    //Actualizamos el loader
    useEffect(()=>{
        loading ? setLoader(<Spinner className="h-4 w-4" color="indigo"/>) : setLoader("Aplicar");
    },[loading]);

    //Se actualiza la tabla al cambio del filtro
    useEffect(()=>{
        const timeOut = setTimeout(() => {
            handleFilter({...filtro});
        },300)
        return () => clearTimeout(timeOut);
    },[filtro])

    //Se actualiza la tabla al cambio del filtro
    useEffect(()=>{
        const page = searchParams.get('page');
        handleFilter({...filtro, page});
    },[searchParams])

    //Manejador del filtro
    const handleFilter = filter => dispatch(getAllBoxes(filter));
      //Manejador borrar filtro
      const handleDeleteFilter = () => {
    
        //Seteamos el estado del filtro
        setFiltro(formFilterBoxInitialState)
    }

    //Se crea el controlador del input select
    const handleSelect = (e,name)=>{
        console.log(e)
    //Se hace una copia del objeto modificando la propiedad indicada
    let newConfig ={
        ...filtro,
        [name]:e
    }

    //Se setea el filtro
    setFiltro(newConfig)
    }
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
  return (
        <div className="pr-2 flex items-center mt-10 w-full lg:w-fit">

          {/* Se declara el card para los filtros   */}
          <Card className="p-2 w-full md:w-1/2 lg:w-full">



              {/* Se declara el grupo  */}
              <fieldset>

                {/* Se declara la leyenda del grupo */}
                <legend className="text-indigo-900 p-2">
                  Filtro
                </legend>

                {/* Se declara el contenedor de los inputs */}
                <div className="flex flex-col gap-2 items-center border-b-gray-300 border-b pb-2 mb-2">
                  
                  {/* Se declara el input para el nombre */}
                  <Input label="No. caja" color="indigo" 
                  name="boxId" value={filtro.boxId}
                  onChange={e=>handleInputText(e)}
                  />

                  {/* Se declara el selector del estado */}
                  <Select label="Usuario" color="indigo" 
                  onChange={e=>handleSelect(e,'userId')}
                  value={filtro.userId}
                  >
                    {
                      users.map((el,key)=>(
                        <Option key={key} value={el.id}>{el.firstName+' '+el.lastName}</Option>
                      ))
                    }
                  </Select>

                  {/* Se declara el selector del estado */}
                  <Select label="Producto" color="indigo" 
                  onChange={e=>handleSelect(e,'ProductId')}
                  value={filtro.ProductId}
                  >
                    {
                      nameList.map((el,key)=>(
                        <Option key={key} value={el.id}>{`#${el.id} - ${el.name.replaceAll("@"," ")}`}</Option>
                      ))
                    }
                  </Select>  

                </div>
              </fieldset>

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
                onClick={() => handleFilter({...filtro})} disabled={loading}
                >
                  {loader}
                </Button>

              </div>
            </CardFooter>
          </Card>
        </div>    
  )
}

export default BoxesFilter