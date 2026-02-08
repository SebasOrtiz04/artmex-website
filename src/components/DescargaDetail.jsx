//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { createDescarga, getAllDescargas } from '@/redux/actions/traspaleos/traspaleosActions';
import { getAllStores } from '@/redux/actions/stores/storesActions';

import MyAlert from './MyAlert';

//Importación funciones helpers
import {
    handlerInputText,
    handlerReplace,
    testLicense,
    testPlaca,
    testName,
    testFloat,
    testDate,
    handlerEnter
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
    Spinner,
    Select,
    Option
} from '@material-tailwind/react'

const DescargaDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const status = useSelector(state => state.status);
    const login = useSelector(state => state.login);
    const createdDescarga = useSelector(state => state.createdDescarga);
    const stores = useSelector(state => state.allStores);

    const [loader, setLoader] = useState('');
    const [enviado, setEnviado] = useState(false)

    useEffect(()=>{
        dispatch(getAllStores());
    },[])

    const date = new Date();

    useEffect(()=>{

        if(enviado && !loading && createdDescarga.message){

            console.log(createdDescarga.message);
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

    const contenedorPhoto = `w-full flex flex-wrap gap-6 justify-center items-center`;
    const alt = "No asignado"

    useEffect(()=>{

        console.log(props.obj)

        if(props.obj.id){

            const date = new Date(props.obj.date);
            // const dateLote = new Date(props.obj.date)

            setDetalles([
                {
                    label:'Fecha Descarga',
                    value:
                        props.obj.date  
                        ? `${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`
                        : alt,
                    type:'text'
                },
                {
                    label:'Hora Descarga',
                    value: 
                            props.obj.date 
                            ? `${date.getHours()}:${date.getMinutes()}`
                            : alt,
                    type:'text'
                },
                {
                    label:'Almacén Destino',
                    value:props.obj.StoreId ? `STO${props.obj.StoreId}` :alt,
                    type:'text'
                },
                {
                    label:'Subalmacén Destino',
                    value:props.obj.SubstoreId ? `SST${props.obj.SubstoreId}` :alt,
                    type:'text'
                },
                {
                    label:'Nombre Subalmacén',
                    value:props.obj.Substore ? `SST${props.obj.Substore.name}` :alt,
                    type:'text'
                },
                {
                    label:'Chofer',
                    value:props.obj.Chofer ? `${props.obj.Chofer.firstName} ${props.obj.Chofer.lastName}` : alt,
                    type:'text'
                },
                {
                    label:'Chofer Compañia',
                    value:props.obj.Chofer ? `${props.obj.Chofer.company}` : alt,
                    type:'text'
                },
                {
                    label:'Licencia',
                    value:props.obj.Chofer ? props.obj.Chofer.license : alt,
                    type:'text'
                },
                {
                    label:'Placa Trailer',
                    value:props.obj.Trailer ? props.obj.Trailer.placaCode : alt,
                    type:'text'
                },
                {
                    label:'Caja Trailer',
                    value:props.obj.Trailer ? props.obj.Trailer.boxNumber : alt,
                    type:'text'
                },
                {
                    label:'Color Trailer',
                    value:props.obj.Trailer ? props.obj.Trailer.colour : alt,
                    type:'text'
                },
                {
                    label:'Compañia Trailer',
                    value:props.obj.Trailer ? props.obj.Trailer.company : alt,
                    type:'text'
                },
                {
                    label:'Usuario',
                    value:props.obj.User ? `${props.obj.User.firstName}` : alt,
                    type:'text'
                },
                {
                    label:'Email Usuario',
                    value:props.obj.User ? props.obj.User.phone : alt,
                    type:'text'
                },
                {
                    label:'Tel. Usuario',
                    value:props.obj.User ? props.obj.User.email : alt,
                    type:'text'
                },
                {
                    label:'Exportación',
                    value:props.obj.ExportId ? `${props.obj.ExportId}` : alt,
                    type:'text'
                },
                {
                    label:'No. Cajas',
                    value:props.obj.boxesAmmount ? `${props.obj.boxesAmmount}` : alt,
                    type:'text'
                },
                {
                    label:'No. Tarimas',
                    value:props.obj.tarimasAmmount ? `${props.obj.tarimasAmmount}` : alt,
                    type:'text'
                },


            ])
        }

        
            // if( props.carga.ChoferId){
            //     const carga = props.carga;

            //     let boxesArray = [];
            //     let tarimasArray = [];

            //     carga.Boxes.forEach(({id})=>{
            //         boxesArray.push({"id":id})
            //     });

            //     carga.Tarimas.forEach(({id})=>{
            //         tarimasArray.push({'id':id})
            //     })

            //     setDescarga({
            //         "boxes": boxesArray,
            //         "tarimas": tarimasArray,
            //         "userId": login.id,
            //         "choferId": carga.ChoferId,
            //         "trailerId": carga.TrailerId,
            //         "storeId": carga.depositStoreId,
            //         "depositId": "",
            //         "date": date,
            //         "cargasId": carga.id ,
            //         "tarimasAmmount": carga.tarimasAmmount,
            //         "boxesAmmount": props.carga.boxesAmmount
            //     })
    
            //     setBoxes(carga.Boxes);

            //     setTarimas(carga.Tarimas);

            //     setScannedBoxes([]);

            //     setScannedTarimas([]);
            // }


    },[props])

    useEffect(()=>{
        
        setLoader( 
                    loading
                    ?(<Spinner color="pink"/>)
                    :('Editar')
                )

    },[loading])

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



return (

    //Contenedor principal
    <main>



      {/* Formulario dialogo */}
      <Dialog open={props.open} className=' md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>

        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                Detalle Descarga #{props.obj.id}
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

                    <div className={ `${contenedorStyle}`}>
                        <Typography className={parametrosStyle} variant="paragraph">
                            Observaciones:
                        </Typography>

                        <Typography className={nombreParametroStyle}variant="small">
                            {props.obj.observations ? props.obj.observations : "No hay observaciones"}
                        </Typography>
                    </div>

                    {
                        !props.obj.Chofer
                        ?
                        ('')
                        :
                        props.obj.Chofer.Chofersphoto
                        ?(
                            <div className={ `${contenedorPhoto} mt-10`}>
                                <img src={props.obj.Chofer.Chofersphoto.path1} alt="Tax Id" className='w-72 bg-cover bg-center' />
                                <img src={props.obj.Chofer.Chofersphoto.path2} alt="Tax Id" className='w-72 bg-cover bg-center' />
                                <Typography className={nombreParametroStyle} variant="small">
                                    Foto Chofer Id Card
                                </Typography>
                            </div>
                        )
                        :('')
                    }


                </article>

                <article className="w-full">
                    <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                    Cajas
                    </Typography>
                    <ul className="flex w-full items-start justify center flex-wrap gap-6">
                    {
                        props.obj.Boxes
                        ?
                        props.obj.Boxes.map(({id,height,high,large,wide},key)=>(
                            <li className="flex items-center justify-left gap-2 flex-wrap p-4 bg-indigo-500/5 rounded-md shadow-lg">

                                <div className="flex items-center gap-2">
                                    <Typography className={parametrosStyle} variant="h6">
                                        {`BOX${id}`}
                                    </Typography>

                                </div>
                                <div className="flex items-center gap-2">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Peso:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {height}Kg
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Alto:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {high}cm
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Ancho:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {wide}cm
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Largo:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {large}cm
                                    </Typography>
                                </div>

                            </li>
                        ))
                        :('')
                    }


                    </ul>
                </article>

                <article className="w-full mt-10">
                    <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                    Tarimas
                    </Typography>
                    <ul className="flex w-full items-start justify center flex-wrap gap-6">
                    {
                        props.obj.Tarimas
                        ?
                        props.obj.Tarimas.map(({id,height,weight},key)=>(
                            <li className="flex items-center justify-left gap-2 flex-wrap p-4 bg-indigo-500/5 rounded-md shadow-lg">

                                <div className="flex items-center gap-2">
                                    <Typography className={parametrosStyle} variant="h6">
                                        {`TAR${id}`}
                                    </Typography>

                                </div>
                                <div className="flex items-center gap-2">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Peso:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {weight}Kg
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        Alto:
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {height}cm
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

export default DescargaDetail
