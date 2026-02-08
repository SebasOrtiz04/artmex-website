//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { setExportCost } from '@/redux/actions/traspaleos/traspaleosActions';

import MyAlert from './MyAlert';

//Importación funciones helpers
import {
    handlerInputText,
    handlerReplace,
    testFloat,
    testDate
} from '../helpers/helpersForm'

//Importamos los componentes de material tailwind
import {
    Typography,
    Input,
    Button,
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
    Checkbox,
    Spinner
} from '@material-tailwind/react'

const FormCostExports = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const status = useSelector(state => state.status);
    const login = useSelector(state => state.login);
    const exportCreated = useSelector(state => state.createdExportCost);

    const [loader, setLoader] = useState('');
    const [enviado, setEnviado] = useState(false)



    useEffect(()=>{
        
        setLoader( loading
                    ?(<Spinner color="indigo"/>)
                    :('Asignar Costo')
                )
    },[loading])
    //Se declara un state para el Costo
    const [cost, setCost] = useState({
        "userId": login.id,
        "aduanalCost": "",
        "arrivalDate": "",
        "montacargasCost": "",
        "otherCost": "",
        "shovelchargeId":props.embId
    })

    const [inputDate, setInputDate] = useState('');

    //Se declara un estado para la validación
    const [validated, setValidated] = useState({
        "aduanalCost": true,
        "arrivalDate": false,
        "montacargasCost": true,
        "otherCost": true
    })

    useEffect(()=>{
        setCost({
            "userId": login.id,
            "aduanalCost": "",
            "arrivalDate": "",
            "montacargasCost": "",
            "otherCost": "",
            "shovelchargeId":props.embId
        })
        setMsg('')
    },[props])

    //Se declara un estado para hanilitar el botón
    const [ready, setReady] = useState(false)

    //Se validan las entradas al cambiar el estado
    useEffect(()=>{

        let newConfig = {...validated};

        if(cost.aduanalCost !== "")
            newConfig.aduanalCost = testFloat(cost.aduanalCost);
        else
            newConfig.aduanalCost = true;

        if(cost.montacargasCost !== "")
            newConfig.montacargasCost = testFloat(cost.montacargasCost);
        else
            newConfig.montacargasCost = true;

        if(cost.otherCost !== "")
            newConfig.otherCost = testFloat(cost.otherCost);
        else
            newConfig.otherCost = true;
        setValidated(newConfig);
    },[cost])

    useEffect(()=>{

        let newConfig = {...validated};

        if(inputDate !== "")
            newConfig.arrivalDate = testDate(inputDate);
        else
            newConfig.arrivalDate = false;

        setValidated(newConfig);

        const dateObject = new Date(inputDate)

        setCost(handlerReplace(cost,"arrivalDate",inputDate))

    },[inputDate])

    //Validamos para hablitiar el submit
    useEffect(()=>{

        const hasNullorFalse = Object.values(validated).some((value) => value === null || value === false);

        setReady(!hasNullorFalse)

    },[validated])

    //Manejador para enviar
    const handlerSend = () =>{

        dispatch(setExportCost(cost));

        setEnviado(true);

        // handlerClose();
    }
    
    const styleInputs = `w-[95%] sm:w-4/5 md:w-[45%] lg:w-1/3`

    const [checked, setChecked] = useState(false)

    const handlerClose = () => {

        setCost({
            "userId": login.id,
            "aduanalCost": "",
            "arrivalDate": "",
            "montacargasCost": "",
            "otherCost": "",
            "shovelchargeId":props.embId
        })

        setInputDate('')

        setChecked(false);

        props.handlerOpen();
    }

    const [msg, setMsg] = useState('');

    const [startAlert, setStartAlert] = useState(false);

    useEffect(()=>{

        // if(startAlert)setStartAlert(false);

    },[startAlert])

    useEffect(()=>{


        if(enviado && !loading && exportCreated.message === "Exportacion creada con éxito"){

            setEnviado(false);

            setMsg(
                <Typography  variant="small" color="green">
                    Costo asignado con éxito
                </Typography>
            )

            setTimeout(()=>{
                handlerClose();
                return;
            },1000)
            
        } else {
            
        }


        if(enviado && !loading && enviado && !loading && exportCreated.message !== "Exportacion creada con éxito"){
            setMsg(
                <Typography  variant="small" color="red">
                    Ha ocurrido un error al asignar el costo
                </Typography>
                
            )
            setEnviado(false);
        }


    },[loading,exportCreated,enviado])
  return (

    //Contenedor principal
    <main>

        

      {/* Formulario dialogo */}
      <Dialog open={props.open} className=' md:w-1/2 max-h-[80vh] overflow-y-scroll' size='xxl'>

        <MyAlert err={true} msg={"msg"}/>

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h6">
                Costo correspondiente a EMB{props.embId}
            </Typography>

        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center px-10'>
            
            {/* Contenedor del formulario */}
            <div className='w-full'>
                
                <Typography variant="h5" className="text-pink-700 text-left w-full">
                    Art•Mex Imports Corp
                </Typography>

                {/* Formulario Costo */}
                <form className="text-left w-full my-10">

                    <fieldset>
                        <legend>
                            Costos
                        </legend>

                        <div className='mt-5 w-full flex flex-wrap justify-center md:justify-start gap-4'>

                            <div className={styleInputs}>
                                <Input label="Costo Aduanal" name="aduanalCost"
                                error={ validated.aduanalCost !== null ? !validated.aduanalCost : false}
                                success={ validated.aduanalCost !== null ? validated.aduanalCost : false}
                                onChange={e =>  setCost(handlerInputText(cost,e))} value={cost.aduanalCost}
                                />
                                {
                                    validated.aduanalCost || validated.aduanalCost === null
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            El costo aduanal debe ser un número decimal
                                        </Typography>
                                    )
                                }
                                
                            </div>

                            <div className={styleInputs}>
                                <Input label="Fecha de arribo"  name="arrivalDate" type="date"
                                error={ validated.arrivalDate !== null ? !validated.arrivalDate : false}
                                success={ validated.arrivalDate !== null ? validated.arrivalDate : false}
                                onChange={e =>  setInputDate(e.target.value)} value={inputDate}
                                />
                                {
                                    validated.arrivalDate || validated.arrivalDate === null
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            La fecha es obligatoria
                                        </Typography>
                                    )
                                }
                                
                            </div>

                            <div className={styleInputs}>
                                <Input label="Costo de montacargas"  name="montacargasCost"
                                error={ validated.montacargasCost !== null ? !validated.montacargasCost : false}
                                success={ validated.montacargasCost !== null ? validated.montacargasCost : false}
                                onChange={e =>  setCost(handlerInputText(cost,e))} value={cost.montacargasCost}
                                />
                                {
                                    validated.montacargasCost || validated.montacargasCost === null
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            El costo de Montacargas debe ser un número decimal
                                        </Typography>
                                    )
                                }
                                
                            </div>

                            <div className={styleInputs}>
                                <Input label="Otros costos" name="otherCost"
                                error={ validated.otherCost !== null ? !validated.otherCost : false}
                                success={ validated.otherCost !== null ? validated.otherCost : false}
                                onChange={e =>  setCost(handlerInputText(cost,e))} value={cost.otherCost}
                                />
                                {
                                    validated.otherCost || validated.otherCost === null
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            El campo de otros Costos debe ser un número decimal
                                        </Typography>
                                    )
                                }
                                
                            </div>
                            
                        </div>
                    </fieldset>
                </form>
            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='flex flex-col gap-4 md:gap-2 items-end justify-end'>

            <div className="flex flex-col items-end  gap-0 w-full sm:w-2/3">
                <Typography color={checked ? 'green' : 'red'} variant="small" className="text-right">
                    Acepto Expresamente que los datos son correctos y que soy conciente de que estos datos no se pueden modificar
                </Typography>

                <Checkbox color="green" onChange={e => setChecked(e.target.checked)} />
            </div>
            

            <Button onClick={handlerClose} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
            >
                
                <span>
                    Cancelar
                </span>

            </Button>

            <Button onClick={e => handlerSend()} variant="text"
            color="indigo" className='text-indigo-900' disabled={!ready || !checked || loading}
            >
                <span>
                    {loader}
                </span>

            </Button>
            {msg}

        </DialogFooter>
      </Dialog>
    </main>
  )
}

export default FormCostExports
