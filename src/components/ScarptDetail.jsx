//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { getAllDescargas } from '@/redux/actions/traspaleos/traspaleosActions';
import { getAllStores } from '@/redux/actions/stores/storesActions';

//Importamos los componentes de material tailwind
import {
    Typography,
    Button,
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
} from '@material-tailwind/react'
import PropTypes from 'prop-types';

const ScraptDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const createdDescarga = useSelector(state => state.createdDescarga);

    const [enviado, setEnviado] = useState(false)

    useEffect(()=>{
        dispatch(getAllStores());
    },[])

    useEffect(()=>{

        if(enviado && !loading && createdDescarga.message){

            handlerClose();

            setEnviado(false);

            dispatch(getAllDescargas({}));
            
        } 

    },[loading,createdDescarga,enviado])

    const [detalles, setDetalles] = useState([]);

    const alt = "No asignado"

    useEffect(()=>{

        if(props.obj.id){

            const date = new Date(props.obj.createdAt)

            setDetalles([
                {
                    label:'Usuario',
                    value:props.obj.User.firstName ,
                    type:'text'
                },
                {
                    label:'Telefono Usuario',
                    value: props.obj.User ? props.obj.User.phone : alt,
                    type:'text'
                },  
                {
                    label:'Email Usuario',
                    value: props.obj.User ? props.obj.User.email : alt,
                    type:'text'
                },
                {
                    label:'Fecha',
                    value: 
                            props.obj.date 
                            ? `${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`
                            : alt,
                    type:'text'
                },
                {
                    label:'Hora',
                    value: 
                            props.obj.date 
                            ? `${date.getHours()}:${date.getMinutes()}`
                            : alt,
                    type:'text'
                },
                {
                    label:'No. productos',
                    value: props.obj.MicroScraps ? props.obj.MicroScraps.length : alt,
                    type:'text'
                },
            ])
        }

    },[props])

    const handlerClose = () =>  props.handlerOpen();

    const contenedorStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5` ;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`;


return (

    //Contenedor principal
    <main>



      {/* Formulario dialogo */}
      <Dialog open={props.open} className=' md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>

        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                Detalle scrapt #{props.obj.id}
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
                            <div key={key} className={contenedorStyle}>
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

                <article className="w-full">
                    <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                    Lista de productos
                    </Typography>
                    <ul className="flex w-full items-start justify center flex-wrap gap-6">
                    {
                        props.obj.id
                        ?
                        props.obj.MicroScraps.map(({productScrapAmmount,Products},key)=>(
                            <li key={key} className="flex items-center gap-2 p-4 bg-indigo-500/5 rounded-md shadow-lg">

                                <div className="flex items-center gap-2">
                                    <Typography className={parametrosStyle} variant="h6">
                                        {`${key+1}. ${Products[0].name}`}
                                    </Typography>

                                </div>
                                <div className="flex items-center gap-2">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Cantidad:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {productScrapAmmount}
                                    </Typography>
                                </div>

                            </li>
                        ))
                        :('')
                    }
                    </ul>
                </article>

               

            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='flex flex-col gap-4 md:gap-2 items-end justify-end'>

            <Button onClick={handlerClose} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
            >
                
                <span>
                    Salir
                </span>

            </Button>

            {/* <Button onClick={e => handlerSend()} variant="text"
            color="indigo" className='text-indigo-900' disabled={!ready || descarga.depositId === ""}
            >
                <span>
                    {loader}
                </span>

            </Button> */}

        </DialogFooter>
      </Dialog>
    </main>
  )
}

ScraptDetail.propTypes = {
    open: PropTypes.bool.isRequired,
    handlerOpen: PropTypes.func.isRequired,
    obj: PropTypes.object.isRequired,
    boxesAmmount: PropTypes.number.isRequired,
}

export default ScraptDetail
