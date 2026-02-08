//Importamos los hooks
import {useState, useEffect} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { actionTypes } from '@/redux/constants/action-types';

import Derechos from './Derechos';

//Importamos las Action Creates

import { createReimpresion } from '@/redux/actions/printer/printersActions';
import { downloadCsv } from '@/redux/actions/csv/csvActions';
//Importamos los helpers de los forms
import { 
  handlerReplace,
  handlerInputText,
  testNumber ,
  testName,
  testDate
} from '@/helpers/helpersForm';

//Importamos componentes de material tailwind
import {
  Input,
  Select,
  Option,
  Button,
  Typography,
  Checkbox,
  Card,
  CardHeader,
  CardBody,
  CardFooter
} from '@material-tailwind/react'

import {FaFileDownload} from 'react-icons/fa'

const FormReports = () => {

  //Asignamos el dispatch
  const dispatch = useDispatch();

  //Asignamos el estado de redux
  const login = useSelector(state => state.login);
  const status = useSelector(state => state.status);
  const reimpresionCreated = useSelector(state => state.reimpresion);
  const loading = useSelector(state => state.loading);
  const file = useSelector(state => state.downloaded);
  const languaje = useSelector(state => state.languaje);

  const [msg, setMsg] = useState('')

  //Se asigna un estado para el estado seleccionado
  const [enviado, setEnviado] = useState(false);

  //Asignamos un estado para el form
  const [reimpresion, setReimpresion] = useState({
    "dateStart":"",
    "dateEnd":""
  });

  const [validated, setValidated] = useState({
    "dateStart":true,
    "dateEnd":true
  })

  const [tipo, setTipo] = useState('');

  const [ready, setReady] = useState(false)

  useEffect(()=>{
    dispatch({
        type: actionTypes.CSV_USERS,
        payload:{size:-1}
    })
  },[])

  useEffect(()=>{


    const newConfig = {...validated};
    
    if(reimpresion.dateStart !== "")
        newConfig.dateStart = testDate(reimpresion.dateStart);
    else
        newConfig.dateStart = true
    
    if(reimpresion.dateEnd !== "")
        newConfig.dateEnd = testDate(reimpresion.dateEnd);
    else
        newConfig.dateEnd = true

    setValidated(newConfig)

  },[reimpresion])
  
  useEffect(()=>{

    const reimpresionReady = !Object.values(validated).includes(false);
    console.log()
    setReady(reimpresionReady && tipo )
    
  },[validated,tipo])

  const handlerCreate = () =>{

    dispatch(downloadCsv(
                {
                    type:tipo,
                    dates:reimpresion
                }
            ))

    setEnviado(true);
  }

  useEffect(()=>{

    if(enviado){
      if( !loading &&  file.size > 0){

        setMsg(
            <Typography variant="small" color="green">
                { languaje.value === "En" ? "File downloaded successfully" : "Arvhivo descargado con éxito"}
            </Typography>
        )

        setReimpresion({
            "dateStart":"",
            "dateEnd":""
        })
    
        setValidated({
            "dateStart":false,
            "dateEnd":false,
        });

        dispatch({ type: actionTypes.SET_STATUS, payload: 0 });
        setEnviado(false);

        dispatch({type: actionTypes.CSV_USERS, payload: -1})

      } else if(status !== 0){
        setMsg(
            <Typography variant="small" color="red">
                Ha Ocurrido un error al descargar
            </Typography>
        )

        dispatch({ type: actionTypes.SET_STATUS, payload: 0 });
        setEnviado(false);

        dispatch({type: actionTypes.CSV_USERS, payload: -1})
      }
    }

      
  },[enviado, status,loading,file])


  useEffect(()=>{

    if(msg !== "")
        setTimeout(() => {
            setMsg('')
        }, 10000);

  },[msg])



  return (

    <Card className='flex flex-col gap-4 items-center 2xl:justify-start
    w-[95%] max-w-[600px] bg-gray-50/50 px-6 py-10 mb-10'
    >
        <CardHeader className="w-full bg-transparent shadow-none">
        <Typography variant="h4" className="text-pink-700">
                Art•Mex Imports Corp
              </Typography>

              <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
                { languaje.value === "En" ? "Excel Reports" : "Reportes  Excel"}
              </Typography>
        </CardHeader>

        <CardBody className="w-full bg-transparent p-0">
        <article className="w-full mb-4">
            <Select onChange={ e=> setTipo(e)}
          label={ languaje.value === "En" ? "Select Type" : "Seleccciona Tipo"}
          success={tipo !== ""} value={tipo}
          > 
            {
                [
                  languaje.value === "En" ? "Users" : "Usuarios",
                  languaje.value === "En" ? "Lots" : "Lotes",
                  languaje.value === "En" ? "Boxes" : "Cajas",
                  languaje.value === "En" ? "Scrap" : "Scrap",
                  languaje.value === "En" ? "Returns" : "Devoluciones",
                  languaje.value === "En" ? "Loads" : "Cargas",
                  languaje.value === "En" ? "Unloads" : "Descargas",
                  languaje.value === "En" ? "Orders" : "Pedidos",
                  languaje.value === "En" ? "Tarimas" : "Pallets"
                ].map((el,key)=>(
                  <Option key={key} value={el}>{el}</Option>
                ))
            }
          </Select>

          {
            tipo === ""
            ?(
                <Typography varian="small" className="text-red-500/90">
                    { languaje.value === "En" 
                    
                    ? "the type of report is required" 
                    
                    : "El tipo de reporte es obligatorio"
                    
                    }
                </Typography>
            )
            :('')
          }
        </article>
        <article className="w-full flex flex-col gap-2">
            <div>
                <Input type="date" label={ languaje.value === "En" ? "Select start date " : "Seleccione Fecha Inicial"} value={reimpresion.id}
                success={validated.dateStart}
                onChange={e => setReimpresion(handlerReplace(reimpresion,"dateStart",e.target.value))}
                />
                    {
                    !validated.dateStart
                    ?(
                        <Typography varian="small" color="red">
                            El Id de etiqueta es obligatorio
                        </Typography>
                    )
                    :('')
                }
            </div>

            <div>
                <Input type="date" label={ languaje.value === "En" ? "Select end date " : "Seleccione Fecha Final"} value={reimpresion.id}
                success={validated.dateEnd}
                onChange={e => setReimpresion(handlerReplace(reimpresion,"dateEnd",e.target.value))}
                />
                {
                !validated.dateEnd
                ?(
                    <Typography varian="small" color="red">
                        El Id de etiqueta es obligatorio
                    </Typography>
                )
                :('')
                }
            </div>


        </article>
        </CardBody>

        <CardFooter className=" w-full">
        <article className=" w-full items-center flex justify-center">

            <Button className={`w-full flex justify-center
            items-center transition-all duration-300 bg-indigo-900
            ${loading && enviado ? 'w-20 h-20 rounded-full animate-pulse' : ''}`}
            onClick={ e => handlerCreate()} color="indigo" 
            disabled={!ready || enviado}
            >
                {
                    loading && enviado
                    
                    ? 
                        <FaFileDownload className="text-3xl"/>

                    :
                        <Typography>
                            {  languaje.value === "En" ? "Download" : "Descargar"}
                        </Typography>
                }
              
            </Button>
        </article>
        </CardFooter>

        
        {
            msg
        }

    </Card>
  )
}

export default FormReports
