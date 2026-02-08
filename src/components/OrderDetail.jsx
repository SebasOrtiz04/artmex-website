//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { createDescarga, getAllDescargas } from '@/redux/actions/traspaleos/traspaleosActions';
import { getAllStores } from '@/redux/actions/stores/storesActions';

import MyAlert from './MyAlert';

//Importación funciones helpers
import {
    testObservation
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

import {FaRegHourglass,FaCheckCircle} from 'react-icons/fa'
import { getAllProducts, modifyProduct } from '@/redux/actions/products/productsActions';

import Dropzone from 'react-dropzone';

import {FaSave,FaTimes} from 'react-icons/fa'

const OrderDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const status = useSelector(state => state.status);
    const login = useSelector(state => state.login);
    const [formData, setFormData] = useState(new FormData());
    const languaje = useSelector(state => state.languaje);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newFormData = new FormData(); // Crear una nueva instancia de FormData
  
        // Iterar sobre las entradas de la instancia original
        for (const [nombre, valor] of formData.entries()) {
          
          // Agregar las entradas a la nueva instancia
          newFormData.append(nombre, valor);
        }
        newFormData.delete(name); // Eliminar el valor existente si ya existe
        newFormData.append(name, value); // Agregar los datos al FormData
        setFormData(newFormData); // Actualizar el estado con el nuevo FormData
      };

    const [loader, setLoader] = useState('');
    const [enviado, setEnviado] = useState(false)

    useEffect(()=>{
        dispatch(getAllStores());
    },[])

    const date = new Date();

    useEffect(()=>{

        setLoader( 
            loading && enviado
            ?(<Spinner color="indigo"/>)
            :
            
            <p className="flex items-center gap-2">
                Guardar Cambios
                <FaSave/>
            </p>
        )


        if(enviado && !loading ){

            // setMsg('Ha ocurrido un error al añadir la exportación, intentelo nuevamente');

            // setStartAlert(true);

            handlerClose();

            setEnviado(false);

            dispatch(getAllProducts({}));
            
        } 

        

    },[loading,enviado])

    //Se declara un state para el Costo
    const [product, setProduct] = useState({});

    const [validated, setValidated] = useState({
        tipo:false,
    })

    //Se declara un estado para hanilitar el botón
    const [ready, setReady] = useState(false)

    const [editing, setEditing] = useState(false)

    const [detalles, setDetalles] = useState([]);

    const [subStoreId, setSubstoreId] = useState(-1);

    const alt = "No asignado"

    useEffect(()=>{

        console.log(props.obj)

        if(props.obj.id){

            const date = new Date(props.obj.date)

            setDetalles([
                {
                    label: languaje.value === "En" ? "Create Date" : 'Fecha Creación',
                    value:props.obj.date 
                    ? `${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`
                    : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Create Hour" : 'Hora Creación',
                    value: 
                            props.obj.date 
                            ? `${date.getHours()}:${date.getMinutes()}`
                            : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Client" : 'Cliente',
                    value:props.obj.Client ?  `${props.obj.Client.tiendaNombre}` : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Contact" : 'Contacto',
                    value:props.obj.Client ?  `${props.obj.Client.NombreDelEncargado}` : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Phone" : 'Telefono ',
                    value:props.obj.Client ?  `${props.obj.Client.telefono}` : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Email" : 'Email ',
                    value:props.obj.Client ?  `${props.obj.Client.email}` : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Country" : 'Pais',
                    value:props.obj.Client ?  `${props.obj.Client.state}` : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "State" : 'Estado',
                    value:props.obj.Client ?  `${props.obj.Client.city}` : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Address" : 'Dirección',
                    value:props.obj.Client ?  `${props.obj.Client.direccion}` : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Tax Id" : 'Tax Id',
                    value:props.obj.Client ?  `${props.obj.Client.taxID}` : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Create by" : 'Creado por',
                    value:props.obj.User ? props.obj.User.firstName : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Total Pieces" : 'Total Piezas',
                    value:props.obj.totalAmmount ? props.obj.totalAmmount : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Total Refilled" : 'Total Despachado',
                    value:props.obj.totalDispatch ? props.obj.totalDispatch : alt,
                    type:'text'
                },


            ])
        }

        if(props.obj){
            const newFormData = new FormData(); // Crear una nueva instancia de FormData
  
            // Iterar sobre las entradas de la instancia original
            for (const [nombre, valor] of formData.entries()) {
              
              // Agregar las entradas a la nueva instancia
              newFormData.append(nombre, valor);
            }

            newFormData.delete("tipo"); // Eliminar el valor existente si ya existe
            newFormData.append("tipo", props.obj.tipo); // Agregar los datos al FormData
            setFormData(newFormData); // Actualizar el estado con el nuevo FormData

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


    const handlerClose = () => {

        setInputDate('');

        setChecked(false);

        setEditing(false);

        setImage(null)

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

const [image, setImage] = useState(null);

const handleDrop = (acceptedFiles) => {

    const newFormData = new FormData(); // Crear un nuevo form data

    // Iterar sobre las entradas de la instancia original
    for (const [nombre, valor] of formData.entries()) {
      // Agregar las entradas a la nueva instancia
      newFormData.append(nombre,valor);
    }
  
    newFormData.delete('image'); // Eliminar el valor existente si ya existe
  

    newFormData.append('image', acceptedFiles[0]);

  
    setFormData(newFormData);
  
    setImage(URL.createObjectURL(acceptedFiles[0]));
  };

  useEffect(()=>{

    // Imprimir el objeto JSON en la consola
    const entries = Array.from(formData.entries());
    const formDataObject = Object.fromEntries(entries);

    // console.log(formDataObject)

    // console.log(image)

    let newConfig = {...product};

    if(formData.get('tipo'))
        newConfig.tipo = testObservation(formData.get('tipo'))
    else 
        newConfig.tipo = true
    

        // console.log(newConfig)

    setValidated(newConfig);

  },[formData])


  const handlerModify = () =>{

    setEnviado(true)

    setImage(null)
    const config = {
        id:props.obj.id,
        product:formData
    }

    dispatch( modifyProduct(config))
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
                {
                    languaje.value === "En"

                    ?

                    `Order Detail #${props.obj.id}`

                    :

                    `Detalle Pedido #${props.obj.id}`
                }
                
            </Typography>

            {
                props.obj.status === "pending"

                ?

                <Typography variant="small" className=" text-yellow-500 flex items-center gap-2 mx-5">
                    {
                        languaje.value === "En"

                        ?

                        `Pending`

                        :

                        `Pendiente`
                    }

                    <FaRegHourglass className='text-lg'/>
                
                </Typography>

                :

                <Typography variant="small" color="green" className="flex items-center gap-2 mx-5">
                    {
                        languaje.value === "En"

                        ?

                        `Refilled`

                        :

                        `Despachado`
                    }

                    <FaCheckCircle className='text-lg'/>
                
                </Typography>


            }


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
                    

                </article>

                <article className="w-full">
                    <Typography variant="h6" className="mb-3 w-full text-left text-indigo-900/80">
                        {
                            languaje.value === "En"

                            ?

                            "Products List"

                            :

                            "Lista de Productos"
                        }
                    </Typography>

                    <ul className="flex flex-col items-start gap-6">
                    {
                        props.obj.id
                        ?
                        props.obj.Microorders.map(({Product,ammountDispatch,ammountRequired,imageProduct},key)=>(
                            <li className="flex items-center gap-2 p-4 bg-indigo-500/5 flex-wrap rounded-md shadow-lg">

                                <div className={`w-20 h-20`}>
                                    <img src={Product.imageProduct} alt={Product.name.replaceAll("@"," ")} />
                                </div>

                                <div className="flex items-center gap-2">
                                    <Typography className={parametrosStyle} variant="h6">
                                        {`${key+1}. ${Product.name.replaceAll("@"," ")}`}
                                    </Typography>

                                </div>
                                <div className="flex items-center gap-2">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        {languaje.value === "En" ? "Order Ammount" : "Cantidad Ordenada:"}
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {ammountRequired}
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Typography className={nombreParametroStyle} variant="small">
                                        {languaje.value === "En" ? "Refilled Ammount" : "Cantidad Despachada:"}
                                    </Typography>

                                    <Typography className={parametrosStyle} variant="h6">
                                        {ammountDispatch}
                                    </Typography>
                                </div>

                            </li>
                        ))
                        :('')
                    }
                    </ul>
                </article>

{
                    editing
                    
                    ?

                    <article>
                        <Button variant="text" disabled={!validated.tipo}
                        className='text-indigo-700/80' color='transparent'
                        onClick={handlerModify}
                        >
                            
                            <span>
                                {loader}
                            </span>

                        </Button>
                    </article>

                    : ""



                }


                  <div className="w-full flex flex-col items-center p-10">
                    <img
                    src={props.obj.Client ? props.obj.Client.imageTaxId : ""}
                    alt={props.obj.name}
                    className="w-48 object-cover bg-center"
                    />
                    <Typography variant="small" className="text-indigo-900">
                        {languaje.value === "En" ? "Photo TaxId" : "Foto TaxId"}
                    </Typography>
                  </div>



               

            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='flex flex-col md:flex-row gap-4 md:gap-2 items-end justify-end'>

            <Button onClick={handlerClose} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
            >
                
                <span>
                    {languaje.value === "En" ? "Exit" : "Salir"}
                </span>

            </Button>

        </DialogFooter>
      </Dialog>
    </main>
  )
}

export default OrderDetail
