//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { createDescarga, getAllDescargas } from '@/redux/actions/traspaleos/traspaleosActions';
import { getAllStores } from '@/redux/actions/stores/storesActions';

//Importamos los componentes de material tailwind
import {
    Typography,
    Button,
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
    Spinner,
    List,
    ListItem,
    Avatar,
    ListItemPrefix
} from '@material-tailwind/react'
import BoxDetail from './BoxDetail';

const PayDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const createdDescarga = useSelector(state => state.createdDescarga);
    const stores = useSelector(state => state.allStores);
    const languaje = useSelector(state => state.languaje)

    const [enviado, setEnviado] = useState(false);

    const date = new Date();

    useEffect(()=>{


        if(enviado && !loading && createdDescarga.message){

            // console.log(createdDescarga.message);
            // setMsg('Ha ocurrido un error al añadir la exportación, intentelo nuevamente');

            // setStartAlert(true);

            handlerClose();

            setEnviado(false);

            dispatch(getAllDescargas({}));
            
        } 

        

    },[loading,createdDescarga,enviado])

    //Se declara un state para el Costo
    const [descarga, setDescarga] = useState({
        "boxes": [],
        "tarimas": [],
        "userId": "",
        "choferId": "",
        "trailerId": "",
        "storeId": "",
        "depositId": "",
        "date": "",
        "cargasId": "",
        "tarimasAmmount": "",
        "boxesAmmount": props.boxesAmmount
    });

    const [detalles, setDetalles] = useState([]);

    const [subStoreId, setSubstoreId] = useState(-1);

    useEffect(()=>{

        console.log(descarga);

        let index = -1;

        stores.forEach(({id},key)=>{
            if( id === descarga.storeId) index = key;
        })

        setSubstoreId(index);

    },[descarga])


    const alt = "No asignado"

    useEffect(()=>{

        // console.log(props.obj)

        if(props.obj.id){

            console.log(props.obj)

            const date = new Date(props.obj.date)

            setDetalles([
                {
                    label: languaje.value === 'En' ? 'Pay Date' : 'Fecha Abono',
                    value:
                        props.obj.date  
                        ? `${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`
                        : alt,
                    type:'text'
                },
                {
                    label:languaje.value === 'En' ? 'Pay Hour' : 'Hora Abono',
                    value: 
                            props.obj.date 
                            ? `${date.getHours()}:${date.getMinutes()}`
                            : alt,
                    type:'text'
                },
                // {
                //     label:languaje.value === 'En' ? 'Client' : 'Cliente',
                //     value:props.obj.Client ? props.obj.Client.tiendaNombre : alt,
                //     type:'text'
                // },
                // {
                //     label:languaje.value === 'En' ? 'Client Phone' : 'Telefono Cliente',
                //     value:props.obj.Client ? props.obj.Client.telefono : alt,
                //     type:'text'
                // },
                // {
                //     label:languaje.value === 'En' ? 'Client Email' : 'Email Cliente',
                //     value:props.obj.Client ? props.obj.Client.email : alt,
                //     type:'text'
                // },
                // {
                //     label:languaje.value === 'En' ? 'Client TaxId' : 'Tax Id Cliente',
                //     value:props.obj.Client ? props.obj.Client.taxID : alt,
                //     type:'text'
                // },
                // {
                //     label:languaje.value === 'En' ? 'Client State' : 'Estado Cliente',
                //     value:props.obj.Client ? props.obj.Client.city : alt,
                //     type:'text'
                // },
                // {
                //     label:languaje.value === 'En' ? 'Client Adress' : 'Dirección Cliente',
                //     value:props.obj.Client ? props.obj.Client.direccion : alt,
                //     type:'text'
                // },
                {
                    label:languaje.value === 'En' ? 'Payment' : 'Abono',
                    value:props.obj.id ? `# ${ props.obj.id}` : alt,
                    type:'text'
                },
                {
                    label:languaje.value === 'En' ? 'Total Pay' : 'Total Abonado',
                    value:props.obj.payAmmount ? `$ ${ parseFloat(props.obj.payAmmount).toFixed(2)} Usd` : alt,
                    type:'text'
                },
                {
                    label:languaje.value === 'En' ? 'Total Payed' : 'Total Pagado',
                    value:props.obj.Payment ? `$ ${ props.obj.Payment.totalAmmountPay.toFixed(2)} Usd` : alt,
                    type:'text'
                },
                {
                    label:languaje.value === 'En' ? 'Pending' : 'Pendiente',
                    value:props.obj.Payment ? `$ ${ props.obj.Payment.debtAmmount > .5 ? props.obj.Payment.debtAmmount.toFixed(2) : 0 } Usd` : alt,
                    type:'text'
                },

            ])
        }


    },[props])

    const [inputDate, setInputDate] = useState('');

    //Manejador para enviar
    const handlerSend = () =>{

        dispatch(createDescarga(descarga));

        setEnviado(true);

    }
    
    const styleInputs = `w-full sm:w-4/5 md:w-[45%] lg:w-1/3`

    const [checked, setChecked] = useState(false);

        //Se declara un estado para hanilitar el botón
        const [ready, setReady] = useState(false)


    const handlerClose = () => {
        // setCost({
        //     "userId": login.id,
        //     "aduanalCost": "",
        //     "arrivalDate": "",
        //     "montacargasCost": "",
        //     "otherCost": "",
        //     "shovelchargeId":props.embId
        // })

        setInputDate('')

        setChecked(false)

        props.handlerOpen();
    }

    const contenedorStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5` ;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`;
    

let handleOption = (e, propiedad) => {
  
    let newConfig = {
      ...descarga,
      [propiedad]: e,
    };

    setDescarga(newConfig);
  };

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

      setSelectedObject(props.obj.Microsales[key].Box);
      handlerOpenDetail();

    }

//TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................


return (

    //Contenedor principal
    <main>



      {/* Formulario dialogo */}
      <Dialog open={props.open} className='z-50 md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>
        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}
        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                {languaje.value === 'En' ? 'Payment to Sale' : 'Abono a Venta'} #{props.obj.Payment && props.obj.Payment.SaleId}
            </Typography>

        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center px-5 md:px-10 h-[80vh] overflow-x-scroll'>
            
            {/* Contenedor del formulario */}
            <div className='w-full'>
                
                <Typography variant="h5" className="text-pink-700 text-left w-full">
                    Art•Mex Imports Corp
                </Typography>

                {/* <div className="w-full flex flex-col items-center p-10">
                    <img
                    src={props.obj.imageProduct}
                    alt={props.obj.name}
                    className="w-48 object-cover bg-center"
                    />
                    
                    <Typography className={`${parametrosStyle} text-center w-48`} variant="h5">
                        {props.obj.name}
                    </Typography>
                </div> */}



                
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

export default PayDetail
