//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { createDescarga, getAllDescargas } from '@/redux/actions/traspaleos/traspaleosActions';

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
    Spinner,
    Select,
    Option
} from '@material-tailwind/react'

import {
    FaEdit,
    FaTimes 
} from 'react-icons/fa'
import styles from '@/helpers/styles';

const ClientsDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const languaje = useSelector(state => state.languaje);
    const login = useSelector(state => state.login);
 

    const [loader, setLoader] = useState('');

    const [editing, setEditing] = useState(false)

    const [boxes, setBoxes] = useState([]);
    const [scannedBoxes, setScannedBoxes] = useState([]);
    const [tarimas, setTarimas] = useState([]);
    const [scannedTarimas, setScannedTarimas] = useState([]);

    useEffect(()=>{
        
        setLoader( 
                    loading
                    ?(<Spinner color="pink"/>)
                    :('Editar')
                )

    },[loading])

    const [inputDate, setInputDate] = useState('');

    //Manejador para enviar
    const [checked, setChecked] = useState(false);

        //Se declara un estado para hanilitar el botón
        const [ready, setReady] = useState(false)

        useEffect(()=>{
    
            if(boxes.length ===  0 && tarimas.length === 0 && checked){
                setReady(true);
            } else {
                setReady(false);
            }
    
        },[scannedBoxes, scannedTarimas, checked])

    const handlerClose = () => {

        setInputDate('')

        setChecked(false)

        props.handlerOpen();
    }

    const [alertMsg, setAlertMsg] = useState('');

    useEffect(()=>{
        
        if(alertMsg !== ""){

            setTimeout(()=>{
                setAlertMsg('');
            },5000)

        }

    },[alertMsg])

    const contenedorPhoto = `w-full sm:w-1/2 lg:w-2/4 2x1:w-3/5`;
    const contenedorStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5` ;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`; 

const [detalles, setDetalles] = useState([]);

const alt = "No asignado"

useEffect(()=>{

    console.log(props.obj)

    if(props.obj.id){

        const date = new Date(props.obj.createdAt)

        setDetalles([
            {
                label: languaje.value === 'En' ? 'Contact Name' : 'Representante legal',
                value: props.obj.nombreDueño ? props.obj.nombreDueño : alt,
                type:'text'
            },
            {
                label: languaje.value === 'En' ? 'Contact name' : 'Nombre del contacto',
                value:props.obj.NombreDelEncargado ? props.obj.NombreDelEncargado : alt,
                type:'text'
            },
            {
                label: languaje.value === 'En' ? 'City' : 'Ciudad',
                value: props.obj.city ? props.obj.city : alt,
                type:'text'
            },
            {
                label: languaje.value === 'En' ? 'Address' : 'Direccion',
                value: props.obj.direccion ? props.obj.direccion : alt,
                type:'text'
            },
            {
                label: languaje.value === 'En' ? 'Email' : 'Email',
                value: props.obj.email ? props.obj.email : alt,
                type:'text'
            },
            {
                label: languaje.value === 'En' ? 'Tax Id' : 'Taxid',
                value: props.obj.taxID ? props.obj.taxID : alt,
                type:'text'
            },
            {
                label: languaje.value === 'En' ? 'Phone' : 'Telefono',
                value: props.obj.telefono ? props.obj.telefono : alt,
                type:'text'
            },
            {
                label: languaje.value === 'En' ? 'Store´s name' : 'Nombre de la tienda',
                value: props.obj.tiendaNombre ? props.obj.tiendaNombre : alt,
                type:'text'
            }, 
        ])
    }

},[props])




return (

    //Contenedor principal
    <main>

      {/* Formulario dialogo */}
      <Dialog open={props.open} className={styles.detailDialog} size='xxl'>

        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                {languaje.value === 'En' ? 'Customer Detail' : 'Detalle Cliente'} #{props.obj.id}
            </Typography>

        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center px-5 md:px-10'>
            
            {/* Contenedor del formulario */}
            <div className='w-full'>
                
                <Typography variant="h5" className="text-pink-700 text-left w-full">
                    Art•Mex Imports Corp
                </Typography>

                
                <article className="w-full my-5 flex flex-wrap gap-2 justify-left">

                {
                        detalles.map(({label,value},key)=>(
                            <div className={contenedorStyle}>
                            <Typography className={parametrosStyle} variant="h6">
                                {value}
                            </Typography>
    
                            <Typography className={nombreParametroStyle} variant="small">
                                {label}.
                            </Typography>
                        </div>
                        ))
                    }
                      <div className={ `${contenedorPhoto} mt-10`}>
                        <img src={props.obj.imageTaxId} alt="Tax Id" className='w-72 bg-cover bg-center' />
                        <Typography className={nombreParametroStyle} variant="small">
                                Foto tax id
                            </Typography>
                      </div>
                </article>

            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='flex flex-col gap-4 md:gap-2 items-end justify-end'>

        {/* {
                login?.permission?.editClients

                ?

                <Button onClick={ e=> setEditing( !editing)} variant="text"
                className='text-pink-70' color='transparent'
                >
                        <Typography className="flex items-center gap-2 capitalize" varianl="small">
                            { languaje.value === "En" ? "Edit" : "Editar"}

                            {
                                editing
                                ? <FaTimes/>
                                : <FaEdit/>
                            }
                            
                        </Typography>
                        
                        
    
                </Button>

                : ""


            } */}

            <Button onClick={handlerClose} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
            >
                
                <span>
                    Salir
                </span>

            </Button>
        </DialogFooter>
      </Dialog>
    </main>
  )
}

export default ClientsDetail
