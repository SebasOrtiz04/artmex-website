import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom';
import {getAllProducts} from '../redux/actions/products/productsActions'
import {createScrapt} from '../redux/actions/scrapt/scraptActions'
import Loader from '../components/Loader'
import {FaPlusSquare, FaTimes} from 'react-icons/fa'
import { FaCloudDownloadAlt } from "react-icons/fa";
// Importaciones de material-taildwind
import {
    Card,
    Input,
    Button,
    Typography,
    Spinner,
    Dialog,
    DialogHeader,
    DialogBody
} from "@material-tailwind/react";

import 'react-day-picker/dist/style.css';
import { handlerReplace } from '@/helpers/helpersForm';
import ReactSelect from './Helpers/ReactSelect';
import ReactSelectList from './Helpers/ReactSelectList';

  export default function FormWorker() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const login = useSelector(state => state.login);
    const productos = useSelector(state => state.allProducts);
    const loading = useSelector(state => state.loading);
    const languaje = useSelector(state => state.languaje);

    const date = new Date();

    useEffect(()=>{
        dispatch(getAllProducts());
    },[dispatch]);

    const [scrapt, setScrapt] = useState(
      {
        "userId": login.id,
        "date": date,
        "totalScrap": 0,
        "origin":"",
        "comment":"",
        "microscrap": [
          {
            "productId": "",
            "ammount": ""
          }
        ]
      })

    useEffect(()=>{
      totalPiezas()
    },[scrapt])
    
    const [alerta, setAlerta] = useState(<div></div>);

    const status = useSelector(state => state.status);
    const [enviado, setEnviado] = useState(false);


    const totalPiezas = () =>{

      let rSuma = 0;
      
      scrapt.microscrap.forEach(element=>{
        if(element.ammount) rSuma += element.ammount
      })

      if(rSuma !== scrapt.totalScrap){
        let newConfig = {
          ...scrapt,
          ['totalScrap']: rSuma,
        };
    
        setScrapt(newConfig);
      }


    }

  let handleOptionArray = (e, propiedad,key) => {
  
    const nuevoArray = scrapt.microscrap
    nuevoArray[key] = {
      ...nuevoArray[key],
      [propiedad]:e
    }


    let newConfig = {
      ...scrapt,
      microscrap: nuevoArray,
    };

    setScrapt(newConfig);
  };

  let handleInputArray = (e ,key) => {
  
    const nuevoArray = scrapt.microscrap
    nuevoArray[key] = {
      ...nuevoArray[key],
      [e.target.name]:parseInt(e.target.value)
    }


    let newConfig = {
      ...scrapt,
      microLot: nuevoArray,
    };

    setScrapt(newConfig);
    totalPiezas()
  };

  function agregarMicroscrap() {
    // Creamos una copia del array original y agregamos un nuevo elemento
    const nuevoArray = [...scrapt.microscrap,          {
      "productId": "",
      "ammount": ""
    }];

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...scrapt, microscrap: nuevoArray };

    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setScrapt(nuevoObjeto);
  }

  function eliminarMicroscrap(key) {

    // Creamos una nueva copia del array que excluya el elemento con la key dada
    const nuevoArray = scrapt.microscrap;

    nuevoArray.splice(key,1)

    // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
    const nuevoObjeto = { ...scrapt, microscrap: nuevoArray };

  
    // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
    setScrapt(nuevoObjeto);
  }

    const validacion = e => {
      e.preventDefault(); 
      if (Object.values(scrapt).includes("")) {
        setAlerta(      
          <Typography variant="paragraph" color="red">
            Todos los campos son obligatorios
          </Typography>
        );
      } else{
        let contador = 0;
        scrapt.microscrap.forEach(element=>{
          if(Object.values(element).includes("") || Object.values(element).includes())
          contador++;
        })

        if(contador===0){
          setAlerta(<div></div>);
          dispatch(createScrapt(scrapt));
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
          setScrapt({
            "userId": login.id,
            "date": date.toLocaleDateString("es-ES"),
            "origin":"",
            "comment":"",
            "totalScrap": 0,
            "microscrap": [
              {
                "productId": "",
                "ammount": ""
              }
            ]
        })

          setAlerta(
            <Typography variant="paragraph" color="green">
              El Scrap se ha sido registrado exitosamente.
            </Typography>
          );
          setTimeout(() => {
            navigate('/admin/scrapt')
          },1000);
        } else if (enviado && status) { 
          setAlerta(
            <Typography variant="paragraph" color="red">
              Ha ocurrido un error al registrar el scrap.
            </Typography>
          );
        } 
      }, 100);

    }, [enviado, status]);    
  

    return (
      <div className="w-full">
        
        <div className="flex justify-left items-center w-full">

          <Card className="gray-50 px-5 py-5 w-full lg:w-9/12  " shadow={true}>
              <Typography variant="h4" className="text-pink-700">
                Art•Mex Imports Corp
              </Typography>

              <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
                Registro Scrap
              </Typography>

              <div className="my-2 border-y-gray-300 border-y py-3">

                <form className="mb-2 w-full">
                  <div className="mb-4 w-full flex flex-col gap-6">
                    <fieldset>
                      <legend className="text-indigo-900 w-full mb-4">
                        Productos
                      </legend>
                      
                      <div className="flex w-full justify-left flex-col items-stretch gap-4"> 
                        <div className='w-full lg:w-1/3'>
                          <ReactSelect                                  
                          options={["Proveedor","Interno","Combinado"].map((el) => ({name:el}))}
                          optionValue='name'
                          placeholder={{
                            en:'Origin',
                            es:'Origen'
                          }}
                          form={scrapt}
                          setForm={setScrapt}
                          target='origin'
                          />
                        </div>

                        <div className='w-full lg:w-1/3'>
                          <Input size="lg" label="Comentario" color="indigo"
                          name="comment" 
                          value={scrapt.comment} onChange={e=> setScrapt(handlerReplace(scrapt,e.target.name,e.target.value))}
                          />
                        </div>  
                            
                        {scrapt.microscrap.map(
                          ({productId, ammount},key)=>{
                            return(
                              <div key={key}>
                                <div className={`w-full flex ${ key !== (scrapt.microscrap.length - 1) || key === 0 ? "justify-start" : "justify-between"} `}>
                                  <h3 className="text-gray-300">{key + 1}</h3>

                                  { key !== (scrapt.microscrap.length - 1) || key === 0
                                  ? "" :
                                  <FaTimes className='text-gray-400
                                  hover:cursor-pointer hover:text-pink-700 hover:rotate-180
                                  transition-all duration-300'
                                  title="Eliminar entrada"
                                  onClick={e=>eliminarMicroscrap(key)}
                                  />}

                                </div>
                                <div className="flex w-full justify-left items-center gap-4 flex-wrap
                                border-t border-t-gray-300 py-4"
                                >
                                  <div className='w-full lg:w-1/3'>

                                  <ReactSelectList
                                  options={productos}
                                  placeholder={{
                                    en:'Products',
                                    es:'Productos'
                                  }}
                                  form={scrapt}
                                  setForm={setScrapt}
                                  target='productId'
                                  index ={key}
                                  listName='microscrap'
                                  toReplace='@'
                                  />
                                  </div>
                                  
                                  <div className='w-full lg:w-1/3'>
                                    <Input size="lg" label="Número de piezas" color="indigo" type="number"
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
                        onClick={e=> agregarMicroscrap()}
                        title="Añadir producto"
                        />
                      </div>
                    </fieldset>

                  </div>

                </form>
              </div>
              <Card className="gray-50 px-5 py-5 lg:fixed lg:right-5 lg:top-40 lg:z-10" shadow={true}>
              <Typography variant="h5" className="text-pink-700 w-1/2">
                Resumen de Scrap
              </Typography>

              <div className="border-b border-b-gray-300">
              <Typography variant="h6" className="text-indigo-900">
                Piezas totales
              </Typography>
              <Typography variant="h6" className="text-indigo-700">
                {scrapt.totalScrap}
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
                 {loading ? <Spinner/> : 'Registrar Scrap'}
                </Button>
              </div>

            </Card>
        </div>
        <Dialog open={loading}>
          <DialogHeader className='flex gap-2'>
            <Typography variant='h6' color='indigo'>
              {languaje.value === 'En' ? 'Updating products' : 'Cargando productos'}
            </Typography>
            <FaCloudDownloadAlt color='gray' className=' animate-pulse' />
          </DialogHeader>
          <DialogBody>
            {
              languaje.value === 'En' ?
              'Updating products, please wait':
              'Actualizando los productos, este proceso puede tardar algunos minutos. Gracias por esperar.'
            }
          </DialogBody>
        </Dialog>
      </div>
    );
  }