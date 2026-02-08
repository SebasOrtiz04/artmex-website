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

const LoteDetail = (props) => {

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

            const date = new Date(props.obj.Viatico.date);
            const dateLote = new Date(props.obj.date)

            setDetalles([
                {
                    label:'Fecha Lote',
                    value:
                        props.obj.Viatico  
                        ? `${dateLote.getDate()} / ${dateLote.getMonth() + 1} / ${dateLote.getFullYear()}`
                        : alt,
                    type:'text'
                },
                {
                    label:'Hora Lote',
                    value: 
                            props.obj.date 
                            ? `${dateLote.getHours()}:${dateLote.getMinutes()}`
                            : alt,
                    type:'text'
                },
                {
                    label:'Usuario',
                    value:props.obj.User ?  `${props.obj.User.firstName}` : alt,
                    type:'text'
                },
                {
                    label:'Correo Usuario',
                    value:props.obj.User ? `${props.obj.User.email}` :alt,
                    type:'text'
                },
                {
                    label:'Tel. Usuario',
                    value:props.obj.User ? props.obj.User.phone : alt,
                    type:'text'
                },
                {
                    label:'Fecha Viaticos',
                    value:
                        props.obj.Viatico  
                        ? `${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`
                        : alt,
                    type:'text'
                },
                {
                    label:'Viaticos Casetas',
                    value:props.obj.Viatico ? `$${props.obj.Viatico.casetas} MNX` : alt,
                    type:'text'
                },
                {
                    label:'Viaticos Gasolina',
                    value:props.obj.Viatico ? `$${props.obj.Viatico.fuel} MNX` : alt,
                    type:'text'
                },
                {
                    label:'Viaticos Alimentos',
                    value:props.obj.Viatico ? `$${props.obj.Viatico.meal} MNX` : alt,
                    type:'text'
                },
                {
                    label:'Otros Viaticos',
                    value:props.obj.Viatico ? `$${props.obj.Viatico.other} MNX` : alt,
                    type:'text'
                },
                {
                    label:'Total Viaticos',
                    value:props.obj.Viatico ? `$${props.obj.Viatico.total} MNX` : alt,
                    type:'text'
                },
                {
                    label:'Total Piezas',
                    value:props.obj.totalAmmount ? `${props.obj.totalAmmount} PZS` : alt,
                    type:'text'
                },

            ])
        }


    },[props])


    const handlerClose = () => {

        props.handlerOpen();
    }

    const contenedorStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5` ;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-[25%] text-left p-0 text-gray-600/90`;

return (

    //Contenedor principal
    <main>



      {/* Formulario dialogo */}
      <Dialog open={props.open} className=' md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>

        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                Detalle Lote #{props.obj.id}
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
                            <div className={contenedorStyle} key={key}>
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
                    Microlotes
                    </Typography>
                    <ul className="flex w-full items-start justify center flex-wrap gap-6">
                    {
                        props.obj.id
                        ?
                        props.obj.MicroLots.map(({Artisan,Box,Product,productMicroLotAmmount},key)=>(
                            <li key={key} className="flex items-start flex-col justify-left gap-2 flex-wrap p-4 bg-indigo-500/5 rounded-md shadow-lg w-full sm:max-w-[45%]">

                                <div className="flex items-center gap-2 justify-start w-full">
                                    <Typography className={parametrosStyle} variant="h6">
                                        Micro Lote {`#${key+1}`}
                                    </Typography>

                                </div>
                                <div className="flex items-center gap-2 justify-start w-full">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Artesano:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {Artisan.firstName}
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2 justify-start w-full">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Telefono :
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {Artisan.phone}
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2 justify-start w-full">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Cajas:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {Box.ammount}
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2 justify-start w-full">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Producto:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                       #{Product?.id} - {Product.name.replaceAll("@"," ")}
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2 justify-start w-full">
                                    <Typography className={`${nombreParametroStyle}`} variant="small">
                                        Cantidad:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {productMicroLotAmmount} Pzs
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2 justify-start w-full">
                                    <Typography className={`${nombreParametroStyle}`} variant="small">
                                        Costo unitario:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        ${Product.averageCost} MXN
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

        </DialogFooter>
      </Dialog>
    </main>
  )
}

LoteDetail.propTypes = {
    open: PropTypes.bool.isRequired,
    obj: PropTypes.object.isRequired,
    handlerOpen: PropTypes.func.isRequired,
    boxesAmmount: PropTypes.number.isRequired
}

export default LoteDetail
