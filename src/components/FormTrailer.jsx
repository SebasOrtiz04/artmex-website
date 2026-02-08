//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importamos las action creates
import { createTrailer } from '@/redux/actions/trailers/trailersActions';

//Importación funciones helpers
import {
    handlerInputText,
    handlerReplace,
    testLicense,
    testPlaca,
    testName
} from '../helpers/helpersForm'

//Importamos los componentes de material tailwind
import {
    Typography,
    Input,
    Button,
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter
} from '@material-tailwind/react'

const FormTrailer = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const status = useSelector(state => state.status);

    //Se declara un state para el trailer
    const [trailer, setTrailer] = useState({
        "placaCode":undefined,
        "colour":undefined,
        "boxNumber": undefined,
        "company":undefined
    })

    //Se declara un estado para la validación
    const [validated, setValidated] = useState({
        placaCode:null,
        colour:null,
        boxNumber: null,
        company:null
    })

    //Se declara un estado para hanilitar el botón
    const [ready, setReady] = useState(false)

    //Se valida el nombre
    useEffect(()=>{

        if(trailer.placaCode !== undefined){
            const result = (testPlaca(trailer.placaCode));

            setValidated(handlerReplace(validated,'placaCode', result))
        }

    },[trailer.placaCode])

    //Se valida el apellido
    useEffect(()=>{
    
        if(trailer.colour !== undefined){
            const result = (testLicense(trailer.colour ));

            setValidated(handlerReplace(validated,'colour', result))
        }

    },[trailer.colour ])

    //Se valida el número de caja
    useEffect(()=>{
    
        if(trailer.boxNumber !== undefined){
            const result = (testLicense(trailer.boxNumber ));

            setValidated(handlerReplace(validated,'boxNumber', result))
        }

    },[trailer.boxNumber ])

    //Se valida la comapñia
    useEffect(()=>{
    
        if(trailer.company !== undefined){
            const result = (testName(trailer.company ));

            setValidated(handlerReplace(validated,'company', result))
        }

    },[trailer.company ])

    //Validamos para hablitiar el submit
    useEffect(()=>{

        const hasNullorFalse = Object.values(validated).some((value) => value === null || value === false);

        setReady(!hasNullorFalse)
    },[validated])

    //Manejador para enviar
    const handlerSend = () =>{

        dispatch(createTrailer(trailer));

        setTrailer({
            placaCode:undefined,
            colour:undefined 
        })

        setValidated({
            placaCode:null,
            colour:null          
        })

        props.handlerOpen();
    }
    
    const styleInputs = `w-[95%] sm:w-4/5 md:w-[45%] lg:w-1/3`
  return (

    //Contenedor principal
    <main>

      {/* Formulario dialogo */}
      <Dialog open={props.open} handler={props.handlerOpen} className=' md:w-1/2' size='xl'>

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h6">
                Crear Trailer
            </Typography>

        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center'>
            
            {/* Contenedor del formulario */}
            <div className='w-full'>
                
                <Typography variant="h5" className="text-pink-700 text-left w-full">
                    Art•Mex Imports Corp
                </Typography>

                {/* Formulario trailer */}
                <form className="text-left w-full my-10">

                    <fieldset>
                        <legend>
                            Datos del Trailer
                        </legend>

                        <div className='mt-5 w-full flex flex-wrap justify-center md:justify-start gap-4'>

                            <div className={styleInputs}>
                                <Input label="Placas del trailer" name="placaCode"
                                error={ validated.placaCode !== null ? !validated.placaCode : false}
                                success={ validated.placaCode !== null ? validated.placaCode : false}
                                onChange={e =>  setTrailer(handlerInputText(trailer,e))} value={trailer.placaCode}
                                />
                                {
                                    validated.placaCode || validated.placaCode === null
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            La placa puede contener letras, numeros, espacios intermedios y guiones.
                                        </Typography>
                                    )
                                }
                                
                            </div>

                            <div className={styleInputs}>
                                <Input label="Color del trailer"  name="colour"
                                error={ validated.colour !== null ? !validated.colour : false}
                                success={ validated.colour !== null ? validated.colour : false}
                                onChange={e =>  setTrailer(handlerInputText(trailer,e))} value={trailer.colour}
                                />
                                {
                                    validated.colour || validated.colour === null
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            El Color debe ser una palabra.
                                        </Typography>
                                    )
                                }
                                
                            </div>

                            <div className={styleInputs}>
                                <Input label="Número de caja"  name="boxNumber"
                                error={ validated.boxNumber !== null ? !validated.boxNumber : false}
                                success={ validated.boxNumber !== null ? validated.boxNumber : false}
                                onChange={e =>  setTrailer(handlerInputText(trailer,e))} value={trailer.boxNumber}
                                />
                                {
                                    validated.boxNumber || validated.boxNumber === null
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            el número de cajapuede contener letras, numeros, espacios intermedios y guiones.
                                        </Typography>
                                    )
                                }
                                
                            </div>

                            <div className={styleInputs}>
                                <Input label="Compañia" name="company"
                                error={ validated.company !== null ? !validated.company : false}
                                success={ validated.company !== null ? validated.company : false}
                                onChange={e =>  setTrailer(handlerInputText(trailer,e))} value={trailer.company}
                                />
                                {
                                    validated.company || validated.company === null
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            El nombre solo puede contener letras mayúsculas minúsculas.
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

            <Button onClick={props.handlerOpen} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
            >
                
                <span>
                    Cancelar
                </span>

            </Button>

            <Button onClick={handlerSend} variant="text"
            color="indigo" className='text-indigo-900' disabled={!ready}
            >
                <span>
                    Crear Trailer
                </span>

            </Button>

        </DialogFooter>
      </Dialog>
    </main>
  )
}

export default FormTrailer
