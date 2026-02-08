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

const FormDescargas = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const status = useSelector(state => state.status);
    const login = useSelector(state => state.login);
    const createdDescarga = useSelector(state => state.createdDescarga);
    const stores = useSelector(state => state.allStores);
    const languaje = useSelector(state => state.languaje)

    const [loader, setLoader] = useState('');
    const [enviado, setEnviado] = useState(false);
    const [carga, setCarga] = useState({})

    //Se declara un state para el Costo
    const [descarga, setDescarga] = useState({});

    useEffect(()=>{
        dispatch(getAllStores());

        let storage = localStorage.getItem('descarga');
        let storageObj = JSON.parse(storage);

        if(storageObj && storageObj.cargasId){

            setDescarga(storageObj);

            storage = localStorage.getItem('carga');
            storageObj = JSON.parse(storage);
            console.log(storageObj)
            setCarga(storageObj);

            storage = localStorage.getItem('scannedBoxes');
            storageObj = JSON.parse(storage);
            setScannedBoxes(storageObj);

            storage = localStorage.getItem('scannedTarimas');
            storageObj = JSON.parse(storage);
            setScannedTarimas(storageObj);

            storage = localStorage.getItem('boxes');
            storageObj = JSON.parse(storage);
            setBoxes(storageObj);

            storage = localStorage.getItem('tarimas');
            storageObj = JSON.parse(storage);
            setTarimas(storageObj);

            storage = localStorage.getItem('carga');
            storageObj = JSON.parse(storage);
            setCarga(storageObj);

            props.handlerOpen();

            return;
        }

    },[])

    const [msg,setMsg] = useState('');

    const date = new Date();

    useEffect(()=>{

        console.log(createdDescarga.message);

        if(enviado && !loading && createdDescarga.message === "Descarga creada exitosamente"){

            
            setMsg(
                <Typography color="greem" variant="small">
                    {
                    languaje.value === 'En'
                    
                    ?
                    
                    'Unload Succesfully'
                    
                    :
                    
                    'Descarga Éxitosa'
                    }
                </Typography>
            )

            localStorage.removeItem("descarga");
            localStorage.removeItem("scannedBoxes");
            localStorage.removeItem("scannedTarimas");
            localStorage.removeItem("boxes");
            localStorage.removeItem("tarimas");

            setEnviado(false);

            dispatch(getAllDescargas({}));

            setTimeout(()=>{
                handlerClose();
            },1000)
            
        } 

        if(enviado && !loading && createdDescarga.message !== "Descarga creada exitosamente"){

            setMsg(
                <Typography color="red" variant="small">
                    Ha ocurrido un error al añadir la exportación, intentelo nuevamente
                </Typography>
            )

            setEnviado(false);
            
        } 

        

    },[loading,createdDescarga,enviado])

    const [subStoreId, setSubstoreId] = useState(-1);


    const [boxes, setBoxes] = useState([]);
    const [scannedBoxes, setScannedBoxes] = useState([]);
    const [tarimas, setTarimas] = useState([]);
    const [scannedTarimas, setScannedTarimas] = useState([]);

    useEffect(()=>{

        if (scannedBoxes.length || scannedTarimas.length) {
            localStorage.setItem("descarga", JSON.stringify(descarga));
            localStorage.setItem("scannedBoxes", JSON.stringify(scannedBoxes));
            localStorage.setItem("scannedTarimas", JSON.stringify(scannedTarimas));
            localStorage.setItem("boxes", JSON.stringify(boxes));
            localStorage.setItem("tarimas", JSON.stringify(tarimas));
          }

        let index = -1;

        stores.forEach(({id},key)=>{
            if( id === descarga.storeId) index = key;
        })

        setSubstoreId(index);

    },[descarga,scannedTarimas,scannedBoxes,carga])

    useEffect(()=>{

        console.log()

        if(scannedBoxes.length || scannedTarimas.length) return

            const descarga = localStorage.getItem('descarga');

            if(!descarga){
                localStorage.setItem("carga", JSON.stringify(props.carga));
                setCarga(props.carga)
            }

        
            if( props.carga.ChoferId){
                const carga = props.carga;

                let boxesArray = [];
                let tarimasArray = [];

                carga.Boxes.forEach(({id})=>{
                    boxesArray.push({"id":id})
                });

                carga.Tarimas.forEach(({id})=>{
                    tarimasArray.push({'id':id})
                })

                setDescarga({
                    "boxes": boxesArray,
                    "tarimas": tarimasArray,
                    "userId": login.id,
                    "choferId": carga.ChoferId,
                    "trailerId": carga.TrailerId,
                    "storeId": carga.depositStoreId,
                    "depositId": "",
                    "date": date,
                    "cargasId": carga.id ,
                    "tarimasAmmount": carga.tarimasAmmount,
                    "boxesAmmount": props.carga.boxesAmmount
                })
    
                setBoxes(carga.Boxes);

                setTarimas(carga.Tarimas);

                setScannedBoxes([]);

                setScannedTarimas([]);
            }


    },[props])

    useEffect(()=>{
        
        setLoader( 
                    loading
                    ?(<Spinner color="indigo"/>)
                    :(languaje.value === 'En' ? 'Confirm Unload' : 'Confirmar Descarga')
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

        useEffect(()=>{
    
            if(boxes.length ===  0 && tarimas.length === 0 && checked){
                setReady(true);
            } else {
                setReady(false);
            }
    
        },[scannedBoxes, scannedTarimas, checked])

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

    const [alertMsg, setAlertMsg] = useState('');

    useEffect(()=>{
        
        if(alertMsg !== ""){

            setTimeout(()=>{
                setAlertMsg('');
            },5000)

        }

    },[alertMsg])

    const contenedorStyle = `w-full sm:w-2/3 lg:w-1/4 2xl:w-1/5` ;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`;
    
//LÓGICA PARA FILTRAR ETIQUETAS......................................
const [inputToFind, setInputToFind] = useState('');
    
const acronimos = useSelector(state => state.acronimos);

//Manejador de filtrado de acrónimos
const handleFilterLabels = () =>{
  let count = 0;

  acronimos.forEach(({acronimo})=>{
    
    const regex = new RegExp(`\\b${acronimo}\\d+\\b`, 'i');
    
    const isThisLabel = regex.test(inputToFind)
    
    let digitsRegex;
    let digitsMatch ;
            

      if(isThisLabel){
        count++
        switch(acronimo){
          case 'BOX':
            digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
            digitsMatch = inputToFind.match(digitsRegex);

            const digitInt = isNaN(digitsMatch[1]) ? 0 : parseInt(digitsMatch[1]);
            
            let boxIndex = -1;
            
            scannedBoxes.forEach(({id},key)=>{

              if(digitInt === id) boxIndex = key;
            })


            if(boxIndex !== -1 ){
              setAlertMsg(`BOX${digitInt} Ya ha sido escanneada`);
              return;
            }
            
            boxIndex = -1;
            
            boxes.forEach(({id},key)=>{

              if(digitInt === id) boxIndex = key;
            })


            if(boxIndex === -1 ){
              setAlertMsg(`BOX${digitInt} NO se encuentra en esta Carga`);
              return;
            }
            


            let newArray = [...scannedBoxes];

            newArray.unshift(boxes[boxIndex]);

            setScannedBoxes(newArray);

            newArray = [...boxes];

            newArray.splice(boxIndex, 1);

            setBoxes(newArray);

          return;
          case 'TAR':
            digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
            digitsMatch = inputToFind.match(digitsRegex);

            let digitInt2 = isNaN(digitsMatch[1]) ? 0 : parseInt(digitsMatch[1]);
            
            let tarIndex = -1;
            
            scannedTarimas.forEach(({id},key)=>{

              if(digitInt2 === id) tarIndex = key;
            })


            if(tarIndex !== -1 ){
              setAlertMsg(`TAR${digitInt2} Ya ha sido escanneada`);
              return;
            }
            
            tarIndex = -1;
            
            tarimas.forEach(({id},key)=>{

              if(digitInt2 === id) tarIndex = key;
            })


            if(tarIndex === -1 ){
              setAlertMsg(`TAR${digitInt2} NO se encuentra en esta Carga`);
              return;
            }
            


            let newArray2 = [...scannedTarimas];

            newArray2.push(tarimas[tarIndex]);

            setScannedTarimas(newArray2);

            newArray2 = [...tarimas];

            newArray2.splice(tarIndex, 1);

            setTarimas(newArray2);

          return;
          case 'EMB':



            setAlertMsg(`Esta etiqueta pertenece a un Embarque`)
          return;
          case 'STO':
            setAlertMsg(`Esta etiqueta pertenece a un Almacén`)
          return;
          case 'SST':
            setAlertMsg(`Esta etiqueta pertenece a un Sub Almacen`)
          return;
        }
      }

  })

  if(count === 0){
    setAlertMsg(`Etiqueta o código incorrecto`)
  }

  setInputToFind('')
  
}

const [changeStore, setChangeStore] = useState('');

const [alertStore, setAlertStore] = useState('');

useEffect(()=>{

    if(alertStore !== ''){
        setTimeout(()=>{
            setAlertStore('')
        },5000)
    }

},[alertStore])

//Manejador de filtrado de acrónimos
const handleFilterLabels2 = () =>{
  let count = 0;

  acronimos.forEach(({acronimo})=>{
    
    const regex = new RegExp(`\\b${acronimo}\\d+\\b`, 'i');
    
    const isThisLabel = regex.test(changeStore)
    
    let digitsRegex;
    let digitsMatch ;
            

      if(isThisLabel){
        count++
        switch(acronimo){
          case 'BOX':
            setAlertStore(`Esta etiqueta pertenece a una Caja`)
          return;
          case 'TAR':
            setAlertStore(`Esta etiqueta pertenece a una Tarima`)
          return;
          case 'EMB':
            setAlertStore(`Esta etiqueta pertenece a un Embarque`)
          return;
          case 'STO':
            
            digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
            digitsMatch = changeStore.match(digitsRegex);

            const digitInt = isNaN(digitsMatch[1]) ? 0 : parseInt(digitsMatch[1]);

            const newConfig = handlerReplace(descarga,'storeId',digitInt);

            setDescarga(newConfig);
            
          return;
          case 'SST':
            setAlertStore(`Esta etiqueta pertenece a un Sub Almacen`)
          return;
        }
      }

  })

  if(count === 0){
    setAlertStore(`Etiqueta o código incorrecto`)
  }

  setChangeStore('');
  
}
//TERMINA LÓGICA PARA FILTRAR ETIQUETAS.................................................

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
                Descargar EMB{carga && carga.id}
            </Typography>

        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center px-5 md:px-10'>
            
            {/* Contenedor del formulario */}
            <div className='w-full'>
                
                <Typography variant="h5" className="text-pink-700 text-left w-full">
                    Art•Mex Imports Corp
                </Typography>

                
                <article className="w-full my-5 flex flex-wrap gap-2 justify-between">

                    
                    <div className={contenedorStyle}>
                        <Typography className={parametrosStyle} variant="h4">
                            STO{carga && carga.StoreId}
                        </Typography>

                        <Typography className={nombreParametroStyle} variant="small">
                            Almacacén de origen.
                        </Typography>
                    </div>
                    
                    <div className={contenedorStyle}>
                        <Typography className={parametrosStyle} variant="h4">
                            STO{descarga.storeId}
                        </Typography>

                        <Typography className={nombreParametroStyle} variant="small">
                            Almacacén de descarga.
                        </Typography>
                    </div>

                    <div className={`flex flex-col my-2 ${contenedorStyle}`}>

                        <div className={styleInputs}>

                            <Input label="Cambiar Almacén destino" color="indigo"
                            size='lg' onChange={e => setChangeStore(e.target.value)}
                            onKeyDown={ e => handlerEnter(e,handleFilterLabels2)} value={changeStore}
                            />
                            
                        </div>
                        {
                            alertStore !== ""
                            ? (
                                <Typography variant="small" color="red" className="w-full text-left">
                                    {alertStore}
                                </Typography>
                            )
                            :('')
                        }
                    </div>

                    <div className={`flex flex-col my-2 ${contenedorStyle}`}>
                            
                            <Select success={descarga.depositId !== ""}
                            error = { subStoreId === -1 || descarga.depositId === ""}
                            onChange={(e)=>handleOption(e,'depositId')}
                            label="Subalmacen"
                            >
                              {
                                subStoreId === -1
                                ? <Option disabled>Elija Almacen</Option>
                                : 

                                stores[subStoreId].Substores.map(({id,name},key)=>(
                                  <Option key={key} value={id}>{name}</Option>
                                ))
                              }
                            </Select>
                            {
                            subStoreId === -1
                            ?(                              
                                <Typography color="red" variant="small" className="text-left">
                                    Almacén incorrecto
                                </Typography>
                            )
                            :
                            
                            descarga.depositId === ""
                            ?(
                              <Typography color="red" variant="small" className="text-left">
                                El Subalmacén es obligatorio
                              </Typography>
                            )

                            :('')
                          }
                      </div>

                    <div className={contenedorStyle}>
                        <Typography className={parametrosStyle} variant="h4">

                            {
                                carga && carga.Chofer
                                ? carga.Chofer.firstName + " "+ carga.Chofer.lastName 
                                : ''
                            }
                        </Typography>

                        <Typography className={nombreParametroStyle}variant="small">
                            Chofer.
                        </Typography>
                    </div>

                    <div className={contenedorStyle}>
                        <Typography className={parametrosStyle} variant="h4">
                            {
                                carga && carga.Trailer
                                ? carga.Trailer.placaCode
                                : ''
                            }
                        </Typography>

                        <Typography className={nombreParametroStyle}variant="small">
                            Placa del trailer.
                        </Typography>
                    </div>

                    <div className={contenedorStyle}>
                        <Typography className={parametrosStyle} variant="h4">
                            {
                                carga && carga.Trailer
                                ? carga.Trailer.boxNumber
                                : ''
                            }
                        </Typography>

                        <Typography className={nombreParametroStyle}variant="small">
                            Caja del trailer.
                        </Typography>
                    </div>

                    <div className={contenedorStyle}>
                        <Typography className={parametrosStyle} variant="h4">
                            {
                                carga && carga.Trailer
                                ? carga.tarimasAmmount
                                : ''
                            }
                        </Typography>

                        <Typography className={nombreParametroStyle}variant="small">
                            Número de tarimas.
                        </Typography>
                    </div>

                    <div className={contenedorStyle}>
                        <Typography className={parametrosStyle} variant="h4">
                            {
                                carga && carga.Trailer
                                ? carga.boxesAmmount
                                :''
                            }
                        </Typography>

                        <Typography className={nombreParametroStyle}variant="small">
                            Número de cajas.
                        </Typography>
                    </div>

                    <div className={ `${contenedorStyle}`}>
                        <Typography className={parametrosStyle} variant="paragraph">
                            Observaciones:
                        </Typography>

                        <Typography className={nombreParametroStyle}variant="small">
                            {
                                carga && carga.Trailer
                                ? carga.observations
                                :''
                            }
                        </Typography>
                    </div>

                </article>

                {/* Formulario Costo */}


                    <section className="my-5">
                        <Typography className="w-full text-left">
                            Costos
                        </Typography>

                        <div className='mt-5 w-full flex flex-col md:flex-row justify-center md:justify-start gap-4'>

                            <div className={styleInputs}>

                                <Input label="Escanné el Qr " color="indigo"
                                size='lg' onChange={e => setInputToFind(e.target.value)}
                                onKeyDown={ e => handlerEnter(e,handleFilterLabels)} value={inputToFind}
                                />
                                
                            </div>
                            {
                                    alertMsg !== ""
                                    ? (
                                        <Typography variant="small" color="red" className="w-full md:w-1/3 text-left">
                                            {alertMsg}
                                        </Typography>
                                    )
                                    :('')
                                }
                        </div>
                    </section>

                <div className="w-full">
                    
                    <Typography className="text-left w-full border-b border-b-gray-700/80">
                        Cajas escaneadas
                    </Typography>

                    <section className="w-full max-h-[20vh] flex flex-wrap overflow-y-scroll gap-2 py-5 justify-start">
                            {
                                scannedBoxes.map( ({id},key)=>(
                                    <div className={`${key === 0 ? 'bg-green-600' : 'bg-brown-600'}
                                    w-[150px] p-5 rounded-md shadow-xl`}>
                                        <Typography color="white" variant="paragraph">
                                            BOX{id}
                                        </Typography>
                                    </div>
                                ))
                            }

                    </section>
                    
                    <Typography className="text-left w-full border-b border-b-gray-700/80">
                        Tarimas escaneadas
                    </Typography>

                    <section className="w-full max-h-[20vh] flex flex-wrap overflow-y-scroll gap-2 py-5 justify-start">

                            {
                                scannedTarimas.map( ({id},key)=>(
                                    <div className={`${key === 0 ? 'bg-green-600' : 'bg-amber-200'} w-[150px] 
                                    p-5 rounded-md shadow-xl`}>
                                        <Typography color={key === 0 ? "white" : "indigo" } variant="paragraph">
                                            TAR{id}
                                        </Typography>
                                    </div>
                                ))
                            }

                    </section>

                    <Typography className="text-left w-full border-b border-b-gray-700/80">
                        Tarimas y Cajas pendientes
                    </Typography>

                    <section className="w-full max-h-[20vh] flex flex-wrap overflow-y-scroll gap-2 py-5 justify-start">
                            {
                                boxes.map( ({id},key)=>(
                                    <div className='bg-brown-600 w-[150px] p-5 rounded-md shadow-xl'>
                                        <Typography color="white" variant="paragraph">
                                            BOX{id}
                                        </Typography>
                                    </div>
                                ))
                            }

                            {
                                tarimas.map( ({id},key)=>(
                                    <div className='bg-amber-200 w-[150px] p-5 rounded-md shadow-xl'>
                                        <Typography color="indigo" variant="paragraph">
                                            TAR{id}
                                        </Typography>
                                    </div>
                                ))
                            }

                    </section>

                </div>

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
            

            {/* <Button onClick={handlerClose} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
            >
                
                <span>
                    Cancelar
                </span>

            </Button> */}

                {msg}


            <Button onClick={e => handlerSend()} variant="text"
            color="indigo" className='text-indigo-900 flex items-center justify-center' disabled={!ready || descarga.depositId === ""}
            >
                <span>
                    {loader}
                </span>

            </Button>

        </DialogFooter>
      </Dialog>
    </main>
  )
}

export default FormDescargas
