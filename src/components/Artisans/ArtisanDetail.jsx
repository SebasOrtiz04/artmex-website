//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'
import { actionTypes } from '@/redux/constants/action-types';

//Importo las action creates
import DialogDelete from '../DialogDelete';
import { deleteArtisan, getAllArtisans, modifyArtisan } from '@/redux/actions/artisans/artisansActions';
import { handlerReplace } from '@/helpers/helpersForm';
//Importamos los componentes de material tailwind
import {
    Typography,
    Input,
    Button,
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
    Spinner,
    Select,
    Option
} from '@material-tailwind/react'

import {FaTimes, FaEdit, FaSave} from 'react-icons/fa'
import { getAllCountries } from '@/redux/actions/countries/countriesActions';

const ArtisanDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const artisanDelete = useSelector(state => state.deleteArtisan);
    const login = useSelector(state => state.login);
    const countries = useSelector(state => state.allCountries);
    const artisanUpdated  = useSelector( state => state.artisanUpdated);
    const [idSelectedCountry, setIdSelectedCountry] = useState(-1);
    const languaje = useSelector(state => state.languaje);

    const [enviado, setEnviado] = useState(false);

    const [editing, setEditing] = useState(false)

    const [loader, setLoader] = useState('Eliminar Artesano');
    const [msg, setMsg] = useState('')


    useEffect(()=>{
        dispatch({type:actionTypes.DELETE_ARTISAN, payload:{}})
        dispatch({type:actionTypes.MODIFY_ARTISAN, payload:{}})
        dispatch(getAllCountries())
    },[])


    useEffect(()=>{

        setLoader( 
            loading

            ?

            (<Spinner color="indigo"/>)

            : 

            editing 

            ?

            ( 
                languaje.value === "En" 
                
                ? 
                
                <div className="flex items-center gap-2">
                    Save Changes
                    <FaSave/>
                </div> 
                
                : 

                <div className="flex items-center gap-2">
                    Guardar Cambios
                    <FaSave/>
                </div> 
            )

            :

            (languaje.value === "En" ? "Delete Artisan" :  'Eliminar Artesano')
        )

        if(enviado && !loading && artisanDelete.deletedClientDetail){


            setMsg(
                <Typography variant="small" color="green">
                    {
                        languaje.value === "En" ? 
                        
                        "Artisan Deleted Succesfully" 
                        
                        : 
                        
                        "Artesano Eliminado Correctamente"
                    }
                </Typography>
            )

            setEnviado(false)

            dispatch({
                type:actionTypes.DELETE_ARTISAN,
                payload:{}            
            })

            dispatch(getAllArtisans());

            setTimeout(()=>{
                handlerClose();
            },1500)
        }
        if(enviado && !loading && artisanUpdated.message === "Se modificó el artesano correctamente"){


            setMsg(
                <Typography variant="small" color="green">
                    {
                        languaje.value === "En" ? 
                        
                        "Artisan Updated Succesfully" 
                        
                        : 
                        
                        "Artesano Actualizado Correctamente"
                    }
                </Typography>
            )

            setEnviado(false)

            dispatch({
                type:actionTypes.MODIFY_ARTISAN,
                payload:{}            
            })

            dispatch(getAllArtisans());

            setTimeout(()=>{
                handlerClose();
            },1500)
        }

    },[loading,enviado,artisanDelete,editing,artisanUpdated,languaje])

    const date = new Date();

    // Se declara un state para el Costo
    const [artisan, setArtisan] = useState({});

    const [boxes, setBoxes] = useState([]);
    const [scannedBoxes, setScannedBoxes] = useState([]);
    const [tarimas, setTarimas] = useState([]);
    const [scannedTarimas, setScannedTarimas] = useState([]);

    useEffect(()=>{

        if(artisan.country){
            countries.map(({name},key) =>{ 
                if(name === artisan.country )setIdSelectedCountry(key)
            });
    
        }
    
    },[artisan])

    useEffect(()=>{
        let newArray = [...detalles];
    
    
        newArray.forEach(({label},key) => {
            if(label === 'Estado') 
            newArray[key].list = 
                            idSelectedCountry !== -1 
                            ? countries[idSelectedCountry].state.map( el => el) 
                            : ['Elija país']
            
        })
    
        setDetalles(newArray);
    
    },[idSelectedCountry])

    useEffect(()=>{
        
            if( props.obj.id && editing){

                setArtisan({
                    "fiscalName": props.obj.fiscalName,
                    "fiscalAddres": props.obj.fiscalAddres,
                    "phone": props.obj.phone,
                    "email": props.obj.email,
                    "satId": props.obj.satId,
                    "country": props.obj.country,
                    "state": props.obj.state,
                    "direccion": props.obj.direccion,
                    "fiscalType": props.obj.fiscalType,
                })
            }

    },[props, editing])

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

        setMsg('')

        setEditing(false)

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

    const contenedorStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5` ;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`; 
    const contenedorInputStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5 flex items-center justify-left py-2` ;

const [detalles, setDetalles] = useState([]);

const alt = languaje.value === "En" ? "Unasigned" : "No asignado"

useEffect(()=>{

    if(props.obj.id){

        const date = new Date(props.obj.createdAt)

        setDetalles([
            {
                label: languaje.value === "En" ? "First Name" : 'Nombre',
                value: props.obj.firstName ? props.obj.firstName : alt,
                type:'text'
            },
            {
                label: languaje.value === "En" ? "Last Name" : 'Apellido',
                value: props.obj.lastName ? props.obj.lastName : alt,
                type:'text'
            },
            {
                label: languaje.value === "En" ? "Fiscal´s Name or Company" : 'Nombre fiscal o empresa',
                value: props.obj.fiscalName ? props.obj.fiscalName : alt,
                edit: true,
                prop:'fiscalName'
            },
            {
                label: languaje.value === "En" ? "Type of taxpayer" : 'Tipo de contribuyente',
                value: props.obj.fiscalType ? props.obj.fiscalType : alt,
                edit: false,
                select:true,
                prop:"fiscalType",
                list:["Persona Moral","Persona Física"].map( el =>  el)
            },
            {
                label: languaje.value === "En" ? "Phone" : 'Telefono',
                value: props.obj.phone ? props.obj.phone : alt,
                edit: true,
                prop:'phone'
            },
            {
                label: languaje.value === "En" ? "Email" : 'Email',
                value: props.obj.email ? props.obj.email : alt,
                edit: true,
                prop:'email'
            },
            {
                label: languaje.value === "En" ? "RFC" : 'RFC',
                value: props.obj.satId ? props.obj.satId : alt,
                edit: true,
                prop:'satId'
            },
            {
                label: languaje.value === "En" ? "Country" : 'Pais',
                value: props.obj.country ? props.obj.country : alt,
                edit:false,
                select:true,
                prop:"country",
                list:countries.map( el =>  el.name)
            },
            {
                label: languaje.value === "En" ? "State" : 'Estado',
                value: props.obj.state ? props.obj.state : alt,
                edit:false,
                select:true,
                prop:"state",
                list: idSelectedCountry !== -1 ? countries[idSelectedCountry].state.map( el => el) : ['Elija país']
            },     
            {
                label: languaje.value === "En" ? "Address" : 'Direccion',
                value: props.obj.direccion ? props.obj.direccion : alt,
                edit: true,
                prop:'direccion'
            }
        ])
    }

},[props])

//INICIA LA LÓGICA PARA MOSTRAR MODAL DEL DELETE.................................

   
const [openDelete, setOpenDelete] = useState(false);

   
const handlerOpenDelete = () => setOpenDelete(!openDelete)


useEffect(()=>{
  
},[openDelete])

const handlerDelete = () =>{
    dispatch(deleteArtisan(props.obj.id))
    handlerOpenDelete();
    setEnviado(true)
   
}

//TERMINA LA LÓGICA PARA MOSTRAR PARA MOSTRAR MODAL DEL DELETE.................................

const handlerModify = () =>{

    setEnviado(true);

    const config = {
        id:props.obj.id,
        newArtisan:artisan
    }

    dispatch( modifyArtisan(config))
  }
const handlerButton = () => {

    if(editing)
        handlerModify()
    else
        handlerOpenDelete()
}

return (

    //Contenedor principal
    <main>

      {/* Formulario dialogo */}
      <Dialog open={props.open} className=' md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>

        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}

        <DialogDelete open={openDelete} handlerOpen={handlerOpenDelete}
        label={`${props.obj ? `${props.obj.firstName} ${props.obj.lastName}` : ""}`}
        handlerCreate={handlerDelete}/>

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                { 
                    languaje.value === "En" 
                    
                    ?
                    
                    `Artisan #${props.obj.id} Detail`
                    
                    :
                    
                    `Detalle Artesano #${props.obj.id}`
                }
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
                        detalles.map(({label,value,edit,prop, select, list},key)=>(

                            
                                edit && editing

                                ?
                                <div className={contenedorInputStyle}>

                                    <div >
                                        <Input variant="standard" className='' size="md" color="indigo"
                                        label={label} value={artisan[prop]} onChange={e=> setArtisan(handlerReplace(artisan,prop,e.target.value))}/>
                                    </div>

                                </div>

                                :

                                select && editing
                                
                                ?

                                <div className={`${contenedorInputStyle} w-[70%]`}>

                                
                                        <Select value={artisan[prop]} onChange={ e=> setArtisan(handlerReplace(artisan,prop,e))}
                                        label={label} placeholder={`Selecione ${label}`} variant="standard" color="indigo">

                                            {
                                                list.map( el => (
                                                    <Option key={el} value={el}>{el}</Option>
                                                ))
                                            }
                                        </Select>
                            

                                </div>


                                :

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

                </article>

                {
                    !props.obj.state
                    
                    ?

                    <Typography variant="h6" >
                        {
                            languaje.value === "En"
                            
                            ?
                            
                            "Inactive User"
                            
                            :
                            
                            "Usuario Inactivo"
                        }
                    </Typography>

                    :

                    <article>
                        <Button onClick={handlerButton} variant="text"
                        className={ editing ? 'text-indigo-700/80' :'text-pink-700/80'} color='transparent'
                        disabled={!login.permission.deleteArtisans}
                        >
                            
                            <span>
                                {loader}
                            </span>

                        </Button>
                    </article>
                }



                <article>
                    { msg}
                </article>

                

            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='flex flex-col md:flex-row gap-4 md:gap-2 items-end justify-end'>

            <Button onClick={ e=> setEditing( !editing)} variant="text"
            className='text-pink-70' color='transparent'
            >
                    <Typography className="flex items-center gap-2 capitalize" varianl="small">
                    
                    {languaje.value === "En" ? "Edit" : "Editar"}
                    
                        {
                                editing
                                ? <FaTimes/>
                                : <FaEdit/>
                            }
                    </Typography>
                    
                    

            </Button>

            <Button onClick={handlerClose} variant="outlined"
            className='text-pink-700 border-pink-700/80' color='transparent'
            >
                
                <span>
                {languaje.value === "En" ? "Exit" : "SALIR"}
                </span>

            </Button>

        </DialogFooter>
      </Dialog>
    </main>
  )
}

export default ArtisanDetail
