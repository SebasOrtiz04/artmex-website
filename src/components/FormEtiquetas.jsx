//Importamos los hooks
import {useState, useEffect} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { actionTypes } from '@/redux/constants/action-types';

//Importamos las Action Creates
import { createReimpresion } from '@/redux/actions/printer/printersActions';

//Importamos los helpers de los forms
import { 
  handlerReplace,
  testNumber ,
  testName
} from '@/helpers/helpersForm';

//Importamos componentes de material tailwind
import {
  Input,
  Select,
  Option,
  Button,
  Typography,
  Checkbox
} from '@material-tailwind/react'

const FormEtiqueta = () => {

  //Asignamos el dispatch
  const dispatch = useDispatch();

  //Asignamos el estado de redux
  const login = useSelector(state => state.login);
  const status = useSelector(state => state.status);
  const reimpresionCreated = useSelector(state => state.reimpresion);
  const languaje = useSelector(state => state.languaje);

  const [msg, setMsg] = useState('')

  //Se asigna un estado para el estado seleccionado
  const [enviado, setEnviado] = useState(false);

  //Asignamos un estado para el form
  const [reimpresion, setReimpresion] = useState({
    "tipo": "",
    "id": "",
  });

  const [checked, setChecked] = useState(false);

  const [validated, setValidated] = useState({
    tipo:false,
    id:false
  })

  const [ready, setReady] = useState(false)

  useEffect(()=>{


    const newConfig = {...validated};
    
    if(reimpresion.tipo !== "")
        newConfig.tipo = testName(reimpresion.tipo);
    else
        newConfig.tipo = false;
    
    if(reimpresion.id !== "")
        newConfig.id = testNumber(reimpresion.id);
    else
        newConfig.id = false;

    setValidated(newConfig)

  },[reimpresion])
  
  useEffect(()=>{

    const reimpresionReady = !Object.values(validated).includes(false);

    setReady(reimpresionReady && checked)
  },[validated,checked])

  const handlerCreate = () =>{

    dispatch(createReimpresion(reimpresion));

    setEnviado(true);
  }

  useEffect(()=>{
    if(enviado){
      if( status >= 200 && status < 400){

        dispatch({ type: actionTypes.SET_STATUS, payload: 0 });
        setEnviado(false);
      } else if(status !== 0){
        setMsg(
            <Typography variant="small" color="red">
                Ha Ocurrido un error al reimprimir
            </Typography>
        )
      }
    }
      
  },[enviado, status])
  
  useEffect(()=>{

    if(!reimpresionCreated.impresionDetail) return;

    if(reimpresionCreated.impresionDetail)
    setMsg(
        <Typography variant="small" color="green">
            Reimpresión ordenada con éxito
        </Typography>
    )
    else     
        setMsg(
            <Typography variant="small" color="red">
                Solo se pueden reimprimir una vez cada etiqueta
            </Typography>
        )

    setReimpresion({
        tipo:"",
        id:""
    })

    setValidated({
        tipo:false,
        id:false
    });

    setChecked(false)
    
  },[reimpresionCreated,enviado])


  useEffect(()=>{

    if(msg !== "")
        setTimeout(() => {
            setMsg('')
        }, 10000);

  },[msg])


  const inputStyle = `w-full max-w-[20rem]`

  return (
    <div className='flex flex-col w-full gap-4 items-center 2xl:justify-start'>
        <article className={inputStyle}>
          <Select onChange={ e=> setReimpresion(handlerReplace(reimpresion,"tipo",e))}
          label="Seleccciona Tipo" error ={!validated.tipo} success={validated.tipo}
          > 
            {
                [
                  {
                    label:languaje.value === "En" ? "Box" : "Caja",
                    value:"BOX"
                  },
                  {
                    label:languaje.value === "En" ? "Pallet" : "Tarima",
                    value:"TAR"
                  },
                  {
                    label:languaje.value === "En" ? "Warehouse" : "Almacén",
                    value:"STO"
                  }
                ].map(({label,value},key)=>(
                  <Option key={key} value={value}>{label}</Option>
                ))
            }
          </Select>
          {
            !validated.tipo

            &&
            
            <Typography varian="small" color="red">
                El tipo de etiqueta es obligatorio
            </Typography>
          }
        </article>

        <article className={inputStyle}>
          
          <Input label="Seleccione ID" value={reimpresion.id}
          error = {!validated.id} success={validated.id}
          onChange={e => setReimpresion(handlerReplace(reimpresion,"id",e.target.value))}
          />
            {
              !validated.id
              
              &&

              <Typography varian="small" color="red">
                  El Id de etiqueta es obligatorio
              </Typography>
          }
        </article>

        <article className={inputStyle}>
        
        <Typography variant="h3" className="text-indigo-900/80">
            {`${reimpresion.tipo}${reimpresion.id}`}
        </Typography>

        </article>

        <div className={inputStyle}>
          <Checkbox color="green" checked={checked}
          label={                            
              <span className="text-indigo-900/80 text-xl font-semibold">
                      Acepto
              </span> 
          }
          onChange={ e => setChecked(e.target.checked)}
          />
        </div>

        <Typography varian="small" className={`${inputStyle} text-justify`}

            color={`${checked ? "green" : "red"}`}>
                He revisado que la etiqueta sea la correcta y acepto que he leído la política de reimpresión.
        </Typography>

        <Button variant="outlined" className={inputStyle}
        onClick={ e => handlerCreate()} color="indigo" disabled={!ready}
        >
          <Typography>
              Reimprimir
          </Typography>
        </Button>
      
        
        {msg}

    </div>
  )
}

export default FormEtiqueta
