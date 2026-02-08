//Importar hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom';

//Importar acciones de redux
import {getAllProducts} from '../redux/actions/products/productsActions'
import {getAllArtisans} from '../redux/actions/artisans/artisansActions'
import {createReturn} from '../redux/actions/returns/returnsActions'

//Importar componentes
import Loader from '../components/Loader'

//Importar elementos de react-cicons/fa
import {
    FaPlusSquare, 
    FaTimes
} from 'react-icons/fa'

// Importaciones de material-taildwind
import {
    Card,
    Input,
    Button,
    Typography,
    Select,
    Option,
  } from "@material-tailwind/react";
import ReactSelect from './Helpers/ReactSelect';
import ReactSelectList from './Helpers/ReactSelectList';

  export default function FormReturn() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const login = useSelector(state => state.login);
    const productos = useSelector(state => state.allProducts);
    const artesanos = useSelector(state => state.allArtisans);

    const date = new Date();

    useEffect(()=>{
        dispatch(getAllProducts());
        dispatch(getAllArtisans());
    },[dispatch]);

    const [devolucion, setDevolucion] = useState({
        "userId": login.id,
        "date": date, 
        "microReturns": [
          {
            "ammount": null,
            "productId": null,
            "artisanId": null
          }
        ]
      })

    useEffect(()=>{
      console.log(devolucion);
      totalPiezas()
    },[devolucion])

    const [alerta, setAlerta] = useState(<div></div>);

    const status = useSelector(state => state.status);
    const [enviado, setEnviado] = useState(false);
    const [loader, setLoader] = useState(null);

    const loading = useSelector(state => state.loading)
    
    useEffect(()=>{
      loading ? setLoader(<Loader/>) : setLoader(null);
    },[loading]);

    const totalPiezas = () =>{

      let rSuma = 0;
      
      devolucion.microReturns.forEach(element=>{
        if(element.ammount) rSuma += element.ammount
      })

      if(rSuma === devolucion.totalReturn) return;

      const newConfig = {
        ...devolucion,
        ['totalReturn']: rSuma,
      };
  
      setDevolucion(newConfig);
    }

    let handleArtisan = (e) => {

        const nuevoArray = devolucion.microReturns;

        nuevoArray.forEach(element=> element.artisanId = e);
    
        let newConfig = {
          ...devolucion,
          microReturns: nuevoArray,
        };
    
        setDevolucion(newConfig);
      };

  let handleOptionArray = (e, propiedad,key) => {
  
    const nuevoArray = devolucion.microReturns
    nuevoArray[key] = {
      ...nuevoArray[key],
      [propiedad]:e
    }


    let newConfig = {
      ...devolucion,
      microReturns: nuevoArray,
    };

    setDevolucion(newConfig);
  };

  let handleInputArray = (e ,key) => {
  
    const nuevoArray = devolucion.microReturns
    nuevoArray[key] = {
      ...nuevoArray[key],
      [e.target.name]:parseInt(e.target.value)
    }


    let newConfig = {
      ...devolucion,
      microLot: nuevoArray,
    };

    setDevolucion(newConfig);
    totalPiezas()
  };

  function agregarMicroReturns() {
    // Creamos una copia del array original y agregamos un nuevo elemento
    const nuevoArray = [...devolucion.microReturns,    {
        "ammount": null,
        "productId": null,
        "artisanId": devolucion.microReturns[0].artisanId
      }];

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...devolucion, microReturns: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setDevolucion(nuevoObjeto);
  }

  function eliminarMicroReturns(key) {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    const nuevoArray = devolucion.microReturns;

    nuevoArray.splice(key,1)

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...devolucion, microReturns: nuevoArray };

  
    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setDevolucion(nuevoObjeto);
  }

    const validacion = e => {
      e.preventDefault(); 
      if (Object.values(devolucion).includes("")) {
        setAlerta(      
          <Typography variant="paragraph" color="red">
            Todos los campos son obligatorios
          </Typography>
        );
      } else{
        let contador = 0;
        devolucion.microReturns.forEach(element=>{
          if(Object.values(element).includes("") || Object.values(element).includes(null))
          contador++;
        })

        if(contador===0){
          setAlerta(<div></div>);
          dispatch(createReturn(devolucion));
          setEnviado(true);
        } else setAlerta(      
          <Typography variant="paragraph" color="red">
            Todos los campos son obligatorios
          </Typography>
        );

      }
    };

    useEffect(() => {
      setTimeout(() => {
        if (enviado && status >= 200 && status <= 299) { 
          setDevolucion({
            "userId": login.id,
            "date": date, 
            "microReturns": [
              {
                "ammount": null,
                "productId": null,
                "artisanId": null
              }
            ]
          })

          setAlerta(
            <Typography variant="paragraph" color="green">
              La devolución se ha sido registrado exitosamente.
            </Typography>
          );
          setTimeout(() => {
            navigate('/admin/devoluciones')
          },1000);
        } else if (enviado && status) { 
          setAlerta(
            <Typography variant="paragraph" color="red">
              Ha ocurrido un error al registrar la devolucion.
            </Typography>
          );
        } 
      }, 100);

    }, [enviado, status]);    
  

    return (
      <div className="w-full">
        <div className="z-20">
        {loader}
        </div>
        
        <div className=" 
        flex justify-left items-center w-full"
        >

          <Card className="gray-50 px-5 py-5 w-full sm:w-10/12 lg:w-9/12" shadow={true}>
              <Typography variant="h4" className="text-pink-700">
                Art•Mex Imports Corp
              </Typography>

              <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
                Nueva Devolucion
              </Typography>

              <div className="my-2 border-y-gray-300 border-y py-3">

                <form 
                className=" mb-2 w-full "

                >
                
                  <div className="mb-4 w-full flex flex-col gap-6">
                  <fieldset>
                      <legend className="text-indigo-900 w-full mb-4">
                        Artesano
                      </legend>

                      <div className="flex flex-col items-center lg:flex-row justify-center gap-2 lg:justify-start lg:items-baseline lg:gap-10">

                      <div className="flex w-full lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                        
                        <ReactSelect
                        options={artesanos.map(({id,firstName,lastName})=>({id:id,name:`${firstName} ${lastName}`}))}
                        customSet={handleArtisan}
                        placeholder={{
                          en:'Artisan',
                          es:'Artesano'
                        }}
                        form={devolucion}
                        />

                      </div>

                      </div>
                    </fieldset>
                    <fieldset>
                      
                      <legend className="text-indigo-900 w-full mb-4">
                        Productos
                      </legend>
                      
                      {/* <div 
                      className="w-full py-2 my-2">
                        <FaPlusSquare className='text-pink-700 text-2xl 
                        hover:cursor-pointer hover:text-indigo-700 hover:rotate-180
                        transition-all duration-300'
                        onClick={e=> agregarMicroReturns()}
                        title="Añadir producto"
                        />
                      </div> */}
                      
                      <div className="flex w-full justify-left flex-col items-stretch gap-4"> 
                            
                        {devolucion.microReturns.map(
                          ({productId, ammount},key)=>{
                            return(
                              <div key={key}>
                                <div className={`w-full flex ${ key !== (devolucion.microReturns.length - 1) || key === 0 ? "justify-start" : "justify-between"} `}>
                                  <h3 className="text-gray-300">{key + 1}</h3>

                                  { key !== (devolucion.microReturns.length - 1) || key === 0
                                  ? "" :
                                  <FaTimes className='text-gray-400
                                  hover:cursor-pointer hover:text-pink-700 hover:rotate-180
                                  transition-all duration-300'
                                  title="Eliminar entrada"
                                  onClick={e=>eliminarMicroReturns(key)}
                                  />}

                                </div>
                                <div className="flex w-full justify-left items-center gap-4 flex-wrap
                                border-t border-t-gray-300 py-4"
                                >
                                  <div className='w-full lg:w-1/3'>

                                  <ReactSelectList
                                  options={productos.map(({id,name}) => ({id:id,name: `#${id} ${name}`}))}
                                  placeholder={{
                                    en:'Products',
                                    es:'Productos'
                                  }}
                                  form={devolucion}
                                  setForm={setDevolucion}
                                  target='productId'
                                  index ={key}
                                  listName='microReturns'
                                  toReplace='@'
                                  />
                                  </div>
                                  
                                  <div className='w-full lg:w-1/3'>
                                    <Input size="lg" label="Número de piezas" color="pink" type="number"
                                    name="ammount" 
                                    value={ammount} onChange={e=> handleInputArray(e,key)}
                                    />
                                  </div>

                              </div>

                            </div>
                            )
                          })}

                      
                      </div>

                      <div 
                      className="w-full py-2 my-2">
                        <FaPlusSquare className='text-pink-700 text-2xl 
                        hover:cursor-pointer hover:text-indigo-700 hover:rotate-180
                        transition-all duration-300'
                        onClick={e=> agregarMicroReturns()}
                        title="Añadir producto"
                        />
                      </div>
                    </fieldset>

                  </div>

                </form>
              </div>
              <Card className="gray-50 px-5 py-5 lg:fixed lg:right-5 lg:top-40 lg:z-10" shadow={true}>
              <Typography variant="h5" className="text-pink-700 w-1/2">
                Resumen Devolucion
              </Typography>

              <div className="border-b border-b-gray-300">
              <Typography variant="h6" className="text-indigo-900">
                Piezas totales
              </Typography>
              <Typography variant="h6" className="text-indigo-700">
                {devolucion.totalReturn}
              </Typography>
              </div>

              </Card>
              <div className="flex justify-between items-baseline w-full">

                {alerta}

                <Button className="mt-6 bg-indigo-900 text-indigo-50 
                hover:bg-pink-900 hover:text-pink-50
                transition-all duration-300"
                onClick={e => validacion(e)}
                >
                  Crear Devolución
                </Button>
              </div>

            </Card>
        </div>
      </div>
    );
  }