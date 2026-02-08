//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { getAllDescargas } from '@/redux/actions/traspaleos/traspaleosActions';
import { getAllStores } from '@/redux/actions/stores/storesActions';

import BoxDetail from './BoxDetail';
import { FaFileDownload } from "react-icons/fa";

//Importamos los componentes de material tailwind
import {
    Typography,
    Button,
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
    Avatar,
    List,
    ListItem,
    ListItemPrefix,
    Spinner
} from '@material-tailwind/react'
import PropTypes from 'prop-types';
import { GetTarimaReport } from '@/redux/actions/tarimas/tarimasActions';

const TarimaDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const createdDescarga = useSelector(state => state.createdDescarga);
    const {isLoading} = useSelector(state => state.tarimaControl)

    const [enviado, setEnviado] = useState(false)

    useEffect(()=>{
        dispatch(getAllStores());
    },[])

    useEffect(()=>{


        if(enviado && !loading && createdDescarga.message){

            // setMsg('Ha ocurrido un error al añadir la exportación, intentelo nuevamente');

            // setStartAlert(true);

            handlerClose();

            setEnviado(false);

            dispatch(getAllDescargas({}));
            
        } 

        

    },[loading,createdDescarga,enviado])


    const [detalles, setDetalles] = useState([]);


    const alt = "No asignado"

    useEffect(()=>{

        // console.log(props.obj)

        if(props.obj.id){

            const date = new Date(props.obj.date)

            setDetalles([
                {
                    label:'Fecha Tarima',
                    value:
                        props.obj.date  
                        ? `${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`
                        : alt,
                    type:'text'
                },
                {
                    label:'Hora Tarima',
                    value: 
                            props.obj.date 
                            ? `${date.getHours()}:${date.getMinutes()}`
                            : alt,
                    type:'text'
                },
                {
                    label:'Usuario',
                    value:props.obj.User ? props.obj.User.firstName : alt,
                    type:'text'
                },
                {
                    label:'Subalmacen',
                    value:props.obj.Substore ? `SST${props.obj.Substore.id}` : alt,
                    type:'text'
                },
                {
                    label:'Nombre Subalmacen',
                    value:props.obj.Substore ? `${props.obj.Substore.name}` : alt,
                    type:'text'
                },
                {
                    label:'Almacen',
                    value:props.obj.Substore ? `STO${props.obj.Substore.Store.id}` : alt,
                    type:'text'
                },
                {
                    label:'Nombre Almacen',
                    value:props.obj.Substore ? `${props.obj.Substore.Store.name}` : alt,
                    type:'text'
                },
                {
                    label:'Etiqueta',
                    value:props.obj.isImpress && props.obj.isImpress === "complete" ?  `Impresa`  : 'Pendiente',
                    type:'text'
                },
                {
                    label:'Altura',
                    value:props.obj.height && props.obj.height !== 0 ?  `${props.obj.height} cm`  : alt,
                    type:'text'
                },
                {
                    label:'Peso',
                    value:props.obj.weight ?  `${props.obj.weight}` : alt,
                    type:'text'
                },
                {
                    label:'Etiqueta',
                    value:props.obj.isImpress === "pending" ?  `Pendiente` :  'Impresa',
                    type:'text'
                },
                {
                    label:'Escaneo',
                    value:props.obj.isScaned === "pending" ?  `Pendiente` :  'Escaneado',
                    type:'text'
                },
                {
                    label:'Reimpresiones',
                    value:props.obj.reimpressionAmmount ?  `${props.obj.reimpressionAmmount} kg` : 0,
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
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`;

//INICIA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

    //Se crea un estado para abriri el cuadro de dialogo
    const [openDetail, setopenDetail] = useState(false);

    //Se crea el manejador para abrir el formulario del chofer
    const handlerOpenDetail = () => setopenDetail(!openDetail)

    //Al cerrarce el dialogo de choferes se actualizan los choferes
    useEffect(()=>{
        // if(!openDetail)dispatch(allTrailers())
    },[openDetail])

    const [selectedObject, setSelectedObject] = useState({});

    const handlerDetail = key => {
      console.log(props.obj.Boxes[key]);
      setSelectedObject(props.obj.Boxes[key]);
      handlerOpenDetail();

    }

//TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................


return (

    //Contenedor principal
    <main>

    

      {/* Formulario dialogo */}
      <Dialog open={props.open} className=' md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>

        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}
        <BoxDetail open={openDetail} handlerOpen={handlerOpenDetail} obj={selectedObject}/>

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                Detalle TAR{props.obj.id}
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

                    

                    <div className={ `${contenedorStyle}`}>
                        <Typography className={parametrosStyle} variant="paragraph">
                            Descripcion:
                        </Typography>

                        <Typography className={nombreParametroStyle}variant="small">
                            {props.obj.detailOrder ? props.obj.detailOrder : alt}
                        </Typography>
                    </div>

                </article>

                <article className="w-full mb-20">
                    <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                    Lista de Cajas
                    </Typography>
                    <ul className="flex w-full items-start justify center flex-wrap gap-6">
                    {
                        props.obj.Boxes
                        
                        &&

                        props.obj.Boxes.map(({id,Boxammounts},key)=>(
                            <li key={key} className="flex items-center gap-2 p-4 bg-indigo-500/5 rounded-md shadow-lg max-w-[300px] oveflow-x-scroll
                            transition-all duration-200 hover:bg-pink-500/5 hover:cursor-pointer hover:text-pink-900/80 hover:scale-110"
                            onClick={ () => handlerDetail(key)}>

                                <div className="flex items-center gap-2" >
                                    <List>

                                        <ListItem className='w-full flex justify-center gap-4'>
                                            
                                            <Avatar src={Boxammounts[0] && Boxammounts[0].Product.imageProduct}/>
                                            
                                            <Typography className={''} variant="h6">
                                                {`BOX${id}`}
                                            </Typography>
                                        </ListItem>
                                    
                                        {
                                            Boxammounts[0]
                                            
                                            &&

                                            Boxammounts.map(({Product},key)=>(
                                                <ListItem key={key}>
                                                    <ListItemPrefix>
                                                    #{Product.id}
                                                    </ListItemPrefix>

                                                    <Typography variant="small">
                                                        {Product.name && Product.name.replaceAll('@',' ')}
                                                    </Typography>
                                                     
                                                </ListItem>
                                            ))
                                        }
                                    </List>



                                </div>

                            </li>
                        ))

                    }
                    </ul>
                </article>

               

            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='fixed bg-indigo-50 w-full bottom-0 flex flex-row gap-4 md:gap-2 items-end justify-end'>

            <Button disabled={isLoading.getTarimaReport} onClick={() => dispatch(GetTarimaReport(props.obj.id))} variant="outlined" className='text-indigo-900 border-indigo-900 flex items-center gap-2' color='transparent'>
                {
                    isLoading.getTarimaReport
                    ? <Spinner color="indigo" className="h-4 w-4"/>
                    : <FaFileDownload/>
                }
                Descargar PDF
            </Button>
            <Button onClick={handlerClose} variant="outlined" className='text-pink-700 border-pink-700' color='transparent'>
                Salir
            </Button>

        </DialogFooter>
      </Dialog>
    </main>
  )
}

TarimaDetail.propTypes = {
    open: PropTypes.bool.isRequired,
    obj: PropTypes.object.isRequired,
    handlerOpen: PropTypes.func.isRequired,
    boxesAmmount: PropTypes.number.isRequired
}

export default TarimaDetail
