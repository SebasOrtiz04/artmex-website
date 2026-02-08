//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { getAllStores, modifyStores } from '@/redux/actions/stores/storesActions';

import BoxByStore from './BoxByStore';
import TarimasByStore from './TarimasByStore';

//Importación funciones helpers
import {
    handlerReplace,
    testName,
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
    Spinner,
} from '@material-tailwind/react'

import {FaPlusCircle} from 'react-icons/fa'
import PropTypes from 'prop-types';

const StoreDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const login = useSelector(state => state.login);
    const storeUpdated = useSelector(state => state.storeUpdated);
    const languaje = useSelector(state => state.languaje)

    const [loader, setLoader] = useState('');
    const [enviado, setEnviado] = useState(false);

    const [store, setStore] = useState({});

    const [validated, setValidated] = useState({
        substoreName:false
    })

    
    useEffect(()=>{

        const newConfig = {...validated}

        if(store.substoreName)
            newConfig.substoreName = testName(store.substoreName);
        else 
            newConfig.substoreName = false

            setValidated(newConfig)

    },[store])

    useEffect(()=>{
        dispatch(getAllStores());
    },[])

    useEffect(()=>{

        setLoader( 
            enviado && loading
            ?(<Spinner color="indigo"/>)
            :(
                <span className="flex items-center gap-2 capitalize" >
                    {languaje.value === 'En' ? 'Add' : 'Agregar'}
                    <FaPlusCircle/>
                </span>
            )
        )


        if(enviado && !loading && storeUpdated){

            // setMsg('Ha ocurrido un error al añadir la exportación, intentelo nuevamente');

            // setStartAlert(true);

            handlerClose();

            setEnviado(false);

            dispatch(getAllStores({}));
            
        } 
        

    },[loading,storeUpdated,enviado])

    const [detalles, setDetalles] = useState([]);

    const alt = "No asignado"

    useEffect(()=>{

        // console.log(props.obj)

        if(props.obj.id){

            setDetalles([
                {
                    label:languaje.value === "En" ? "Name" : "Nombre",
                    value: props.obj.name ? props.obj.name : alt,
                    type:'text'
                },
                {
                    label:languaje.value === "En" ? "Country" : 'País',
                    value: props.obj.country ? props.obj.country : alt,
                    type:'text'
                },
                {
                    label:languaje.value === "En" ? "State" : 'Estado',
                    value:props.obj.state ? props.obj.state : alt,
                    type:'text'
                },

            ])
        }

        
        if( props.obj.id){

            setStore({
                "storeId": props.obj.id,
                "substoreName":""
            })

        }


    },[props])



    const handlerClose = () => props.handlerOpen();

    const contenedorStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5` ;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`;


const handlerAdd = () => {

    setEnviado(true)

    dispatch(modifyStores(store));

    const newConfig = handlerReplace(store, "substoreName","");

    setStore(newConfig);
}



return (

    //Contenedor principal
    <main>



      {/* Formulario dialogo */}
      <Dialog open={props.open} className=' md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>

        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                {languaje.value === 'En' ? 'Detail' : 'Detalle'} STO{props.obj.id}
            </Typography>

        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center px-5 md:px-10'>
            
            {/* Contenedor del formulario */}
            <div className='w-full mb-12'>
                
                <Typography variant="h5" className="text-pink-700 text-left w-full">
                    Art•Mex Imports Corp
                </Typography>

                <article className="w-full my-5 flex flex-wrap gap-2 justify-left">

                    {
                        detalles.map(({label,value},key)=>(
                            <div className={contenedorStyle} key={key} >
                                <Typography className={parametrosStyle} variant="h6">
                                    {value}
                                </Typography>
        
                                <Typography className={nombreParametroStyle} variant="small">
                                    {label}.
                                </Typography>
                            </div>
                        ))
                    }

                    

                    <div className={ `${contenedorStyle}`}>
                        <Typography className={parametrosStyle} variant="paragraph">
                            {languaje.value === 'En' ? 'Direction:' : 'Dirección:'}
                        </Typography>

                        <Typography className={nombreParametroStyle}variant="small">
                            {props.obj.address ? props.obj.address : alt}
                        </Typography>
                    </div>

                </article>

                <article className="w-full">
                    <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                        {languaje.value === 'En' ? 'Sub Stores:' : 'Sub Almacenes:'}
                    </Typography>
                    <ul className="flex w-full items-start justify center flex-wrap gap-6">
                    {
                        props.obj.Substores
                        ?
                        props.obj.Substores.map(({id, name},key)=>(
                            <li key={key} className="flex w-fit items-center justify-left gap-2 flex-wrap p-4 bg-indigo-500/5 rounded-md shadow-lg">

                                <div className="flex items-center gap-2">
                                    <Typography className={parametrosStyle} variant="h6">
                                        {`SST${id}`}
                                    </Typography>

                                </div>
                                <div className="flex justify-center items-center gap-2">
                                    <Typography className={`${nombreParametroStyle} w-fit`} variant="small">
                                        {languaje.value === 'En' ? 'Name:' : 'Nombre:'}
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {name}
                                    </Typography>
                                </div>


                            </li>
                        ))
                        :('')
                    }
                    </ul>
                </article>

                {
                    login?.permission?.addSubStore

                    ?
                    <article className="w-full mt-10">

                        <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                            {languaje.value === 'En' ? 'Add Sub Store' : 'Agregar Sub Almacén'}
                        </Typography>

                        <div className="flex flex-col sm:flex-row flex-grap w-full">
                            <div className={contenedorStyle}>
                                <Input label= {languaje.value === 'En' ? 'Sub Store Name' : 'Nombre Sub Almacén'} color="indigo" name="substoreName"
                                value ={store.substoreName} error={ store.substoreName && !validated.substoreName}
                                success={validated.substoreName}
                                onChange={ e => setStore( handlerReplace( store, e.target.name,e.target.value))}
                                />
                                {
                                    store.substoreName && !validated.substoreName
                                    ?

                                    <Typography variant="small" className="w-full text-left" color="red">

                                        {
                                        languaje.value === 'En'
                                        
                                        ?
                                        
                                        "Sub Store´s name just can contain uppercase and lowercase letters."
                                        
                                        :
                                        
                                        'El nombre del Subbalmacén solo puede contener letras mayusculas y minúsculas.'
                                        }
                                         
                                    </Typography>

                                    : ""
                                }
                            </div>

                            <div className={contenedorStyle}>
                                <Button variant="text" disabled={!validated.substoreName}
                                className='text-pink-70' color='transparent' onClick={handlerAdd}
                                >
                                    <Typography variant="small">
                                        {loader}
                                        
                                    </Typography>
                                
                                </Button>
                            </div>
                        </div>
                    
                    </article>

                    : ""

                }


                <article className="w-full mt-10">
                    <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                        {languaje.value === 'En' ? 'Boxes in this Store' : 'Cajas en este almacén'}
                    </Typography>

                    <BoxByStore storeId={props.obj.id}/>
                </article>

                <article className="w-full mt-10">
                    <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                        {languaje.value === 'En' ? 'Pallets in this Store' : 'Tarimas en este almacén'}
                    </Typography>

                    <TarimasByStore storeId={props.obj.id}/>
                </article>

            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='fixed bg-indigo-50 w-full bottom-0 flex flex-col gap-4 md:gap-2 items-end justify-end'>

            <Button onClick={handlerClose} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
            >
                    {languaje.value === 'En' ? 'exit' : 'salir'}
            </Button>

        </DialogFooter>
      </Dialog>
    </main>
  )
}

StoreDetail.propTypes = {
    open: PropTypes.bool.isRequired,
    obj: PropTypes.object.isRequired,
    handlerOpen: PropTypes.func.isRequired,
    boxesAmmount: PropTypes.number.isRequired
}

export default StoreDetail
