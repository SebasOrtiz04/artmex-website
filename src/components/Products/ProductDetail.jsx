//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { getAllStores } from '@/redux/actions/stores/storesActions';

import { testDescription } from '../../helpers/helpersForm';

//Importación funciones helpers
import {
    handlerReplace,
} from '../../helpers/helpersForm'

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

import {FaEdit} from 'react-icons/fa'
import { getAllProducts, GetFreeProducts, modifyProduct } from '@/redux/actions/products/productsActions';

import Dropzone from 'react-dropzone';

import {FaSave,FaTimes} from 'react-icons/fa'
import PropTypes from 'prop-types';

const ProductDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const login = useSelector(state => state.login);
    const languaje = useSelector(state => state.languaje);
    const {isLoading,freeProducts} = useSelector(state => state.productControl)

    const [formData, setFormData] = useState(new FormData());

    const [loader, setLoader] = useState('');
    const [enviado, setEnviado] = useState(false)

    //Se declara un state para el Costo
    const [descripcion, setDescripcion] = useState({
        dprimera:"",
        dsegunda:"",
        dtercera:""
      })

    const [validated, setValidated] = useState({
        dprimera:false,
        dsegunda:false,
        dtercera:false,
    })

    const [editing, setEditing] = useState(false)

    const [detalles, setDetalles] = useState([]);
    
    useEffect(()=>{
        dispatch(getAllStores());
    },[])

    useEffect(()=>{

        setLoader( 
            loading && enviado
            ?(<Spinner color="indigo"/>)
            :(
              <p className="flex items-center gap-2">
                  {languaje.value === "En" ? "Save changes" : "Guardar Cambios"}
                  <FaSave/>
              </p>
            )
        )


        if(enviado && !loading ){
            handlerClose();
            setEnviado(false);
            dispatch(getAllProducts());
            
        } 

        

    },[loading,enviado,languaje])


    //Se declara un estado para hanilitar el botón)


    const alt = languaje.value === "En" ? "Unasigned" : "No asignado";

    useEffect(()=>{

        if(props?.obj?.id){

            dispatch(GetFreeProducts(props.obj.id));

            setDetalles([
                {
                    label: languaje.value === "En" ? "Stock" : 'Stock',
                    value:props.obj.ammount ?  `${props.obj.ammount} pzs` : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Pulled Apart" : 'Apartado',
                    value:props.obj.ammountDispatch ? `${props.obj.ammountDispatch} pzs` :alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Cost" : 'Costo',
                    value:props?.obj?.averageCost ? props?.obj?.averageCost?.toFixed(2) : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Primary Color" : 'Color Primario',
                    value:props.obj.colorPrimario ? props.obj.colorPrimario : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Secundary Color" : 'Color Secundario',
                    value:props.obj.colorSecundario ? props.obj.colorSecundario : alt,
                    type:'text'
                },
                {
                    label: languaje.value === "En" ? "Weight" : 'Peso',
                    value:props.obj.peso ?  `${props.obj.peso} kg` : alt,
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
        

    },[props.obj])



    const handlerClose = () => {



        setEditing(false);

        setImage(null)

        props.handlerOpen();
    }

    const contenedorStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5` ;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`;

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


  const handlerModify = () =>{

    setEnviado(true)

    setImage(null)
    const config = {
        id:props.obj.id,
        product:formData
    }

    dispatch( modifyProduct(config))
  }
  
  const handlerDescription = e => {

    const newConfig = handlerReplace(descripcion,e.target.name,e.target.value);

    setDescripcion(newConfig);

  }
  useEffect(()=>{

    const newConfig = {...validated};

    if(descripcion.dprimera !== "")
      newConfig.dprimera = testDescription(descripcion.dprimera);
    else 
      newConfig.dprimera = false;

    if(descripcion.dsegunda !== "")
      newConfig.dsegunda = testDescription(descripcion.dsegunda);
    else 
      newConfig.dsegunda = true;

    if(descripcion.dtercera !== "")
      newConfig.dtercera = testDescription(descripcion.dtercera);
    else 
      newConfig.dtercera = true;

    setValidated(newConfig);


    let concatName = `${descripcion.dprimera}@${descripcion.dsegunda}@${descripcion.dtercera}`;
    const newFormData = new FormData(); // Crear una nueva instancia de FormData

    // Iterar sobre las entradas de la instancia original
    for (const [nombre, valor] of formData.entries()) {
      
      // Agregar las entradas a la nueva instancia
      newFormData.append(nombre,
        valor);
    }

    newFormData.delete("tipo"); // Eliminar el valor existente si ya existe
    newFormData.append("tipo", concatName); // Agregar los datos al FormData
    setFormData(newFormData); // Actualizar el estado con el nuevo FormData

  },[descripcion])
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

                  `Product #${props.obj.id} detail`

                  :

                  `Detalle producto #${props.obj.id}`
                }
            </Typography>

        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center px-5 md:px-10 mb-20'>
            
            {/* Contenedor del formulario */}
            <div className='w-full'>
                
                <Typography variant="h5" className="text-pink-700 text-left w-full">
                    Art•Mex Imports Corp
                </Typography>

                {
                    editing
                    
                    ?

                    <Dropzone onDrop={handleDrop} >
                    {({ getRootProps, getInputProps }) => (
                      <section className="w-full p-10 border flex flex-col items-center border-blue-gray-300 rounded-xl">
                        <div className="p-4 w-60 min-h-[240px] border text-center rounded-xl border-dashed border-blue-gray-200" {...getRootProps()}>
                          <input {...getInputProps()} draggable />

                          <Typography variant="small" className="font-bold text-indigo-900">
                            {
                              languaje.value === "En"
                              ? "Drag and drop product image"
                              : "Arrastre y suelte la imagen del producto"
                            }
                          </Typography>
                          {image && (
                            <div className="flex justify-center">
                              <img src={image} className="max-w-full max-h-64" alt="Imagen cargada" />
                            </div>
                          )}
                        </div>
                      </section>
                    )}
                  </Dropzone>

                  :

                  <div className="w-full flex flex-col items-center p-10">
                  <img
                  src={props.obj.imageProduct}
                  alt={props.obj.name}
                  className="w-48 object-cover bg-center"
                  />
                  

                </div>


                }

                <Typography className={`${parametrosStyle} text-center w-full my-4`} variant="h5">
                      {props.obj.name ? props.obj.name.replaceAll("@"," ") : ""}
                </Typography>



                
                <article className="w-full my-5 flex flex-wrap gap-2 justify-left">

                    <div className={contenedorStyle} >
                        <Typography className={parametrosStyle} variant="h6">
                            {
                              isLoading.getFreeProducts
                              ? <Spinner color="indigo"/>
                              : props?.obj?.ammount - freeProducts?.products || 0
                            }
                        </Typography>
                        <Typography className={nombreParametroStyle} variant="small">
                            {languaje.value === 'En' ? 'Pieces in boxes' : 'Piezas en cajas'}
                        </Typography>
                    </div>

                    <div className={contenedorStyle} >
                        <Typography className={`${parametrosStyle} h-6`} variant="h6"  >
                            {
                              isLoading.getFreeProducts
                              ? <Spinner color="indigo"/>
                              : freeProducts?.products || 0
                            }
                        </Typography>
                        <Typography className={nombreParametroStyle} variant="small">
                            {languaje.value === 'En' ? 'Avalible pieces' : 'Piezas disponibles'}
                        </Typography>
                    </div>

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
                    
                    {
                        editing
                        ?
                        
                        // <div className={ `${contenedorStyle}`}>
                        //     <Textarea label="Descripción" value={formData.get("tipo")}
                        //     onChange={handleChange} name="tipo" error={!validated.tipo}
                        //     success={validated.tipo}/>
                        // </div>
                        <article className="w-full my-5 flex flex-wrap gap-2 justify-left">

                        <div className="flex flex-col md:flex-row justify-start items-start gap-4 md:gap-6">

                        <div className="flex w-full md:w-2/5 flex-col items-center justify-center gap-2"> 

                        <Typography className="text-left w-full text-indigo-900/70 font-bold">
                            { languaje.value === "En" ? "Update Detail" : "Cambiar Descripción"}
                        </Typography>
                        
                          <div className="flex w-full  justify-betwen flex-col items-center">
  
  
                            <Input
                              size="lg"
                              label={ languaje.value === "En" ? "Row 1" : "Fila 1"}
                              color="blue"
                              name="dprimera"
                              success={ validated.dprimera}
                              error={!validated.dprimera && descripcion.dprimera !== ""}
                              value={descripcion.dprimera}
                              onChange={handlerDescription}
                            />
  
  
                          </div>
                          <div className="flex w-full  justify-betwen flex-col items-center">
  
  
                            <Input
                              size="lg"
                              label={ languaje.value === "En" ? "Row 2" : "Fila 2"}
                              color="blue"
                              name="dsegunda"
                              success={ validated.dsegunda}
                              error={!validated.dsegunda && descripcion.dsegunda !== ""}
                              value={descripcion.dsegunda}
                              onChange={handlerDescription}
                              disabled={!descripcion.dprimera}
                            />
  
                          </div>
  
                          <div className="flex w-full  justify-betwen flex-col items-center">
  
  
                            <Input
                              size="lg"
                              label={ languaje.value === "En" ? "Row 3" : "Fila 3"}
                              color="blue"
                              name="dtercera"
                              success={ validated.dtercera}
                              error={!validated.dtercera && descripcion.dtercera}
                              value={descripcion.dtercera}
                              onChange={handlerDescription}
                              disabled={!descripcion.dsegunda}
                            />
  
                            {
                              !validated.dprimera && descripcion.dprimera
                              || !validated.dsegunda
                              || !validated.dtercera
                              ? (
                                <Typography variant="small" color="red">
                                  La descripción solo puede contener letras mayúsculas
                                  , minusculas y espacios intermedios con un máximo de 20 caracteres por renglón.
                                </Typography>
                              )
                              :('')
                            }
  
                          </div>
                          
  
  
                        </div>
  
                        <div className="flex mb-5 mt-3 justify-betwen flex-col items-center gap-4" >
                            <Typography className="w-full text-indigo-900/80 text-center">
                                { languaje.value === "En" ? "Preview Label" : "Vista previa Etiqueta"}
                            </Typography>
  
                            <div className="w-[280px] border-2 border-y-0 border-black min-h-[50px] px-6">
                              <Typography className="w-ful text-right text-lg">
                                {descripcion.dprimera} 
                              </Typography>
                              <Typography className="w-ful text-right text-lg">
                                {descripcion.dsegunda} 
                              </Typography>
                              <Typography className="w-ful text-right text-lg">
                                {descripcion.dtercera} 
                              </Typography>
                              <Typography className="w-ful text-right text-lg">
                                {descripcion.dcuarta} 
                              </Typography>
  
                            </div>
  
                          </div>
  
                        </div>
                        </article>
                        :
                        <div className={ `${contenedorStyle}`}>
                            <Typography className={parametrosStyle} variant="paragraph">
                                { languaje.value === "En" ? "Description:" : "Descripcion:"}
                            </Typography>

                            <Typography className={nombreParametroStyle}variant="small">
                                {props.obj.tipo ? props.obj.tipo.replaceAll("@"," ") : ""}
                            </Typography>
                        </div>


                    }
                    

                </article>

                {
                    editing && (
                    <article>
                        <Button variant="text"
                        className='text-indigo-700/80' color='transparent'
                        onClick={handlerModify}
                        >
                            
                            <span>
                                {loader}
                            </span>

                        </Button>
                    </article>
                    )
                }

            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='fixed bg-indigo-50 w-full bottom-0 flex flex-row gap-4 md:gap-2 items-end justify-end'>

            {
                login?.permission?.editProducts
                && (
                  <Button onClick={ () => setEditing( !editing)} variant="text"  className='text-pink-70' color='transparent'>
                          <Typography className="flex items-center gap-2 capitalize" varianl="small">
                              { languaje.value === "En" ? "Edit" : "Editar"}
                              { editing ? <FaTimes/> : <FaEdit/>}                              
                          </Typography>
                  </Button>
                )
            }

            <Button onClick={handlerClose} variant="outlined" className='text-pink-700 border-pink-700' color='transparent'>
                { languaje.value === "En" ? "Exit" : "Salir"}
            </Button>

        </DialogFooter>
      </Dialog>
    </main>
  )
}

ProductDetail.propTypes = {
    product: PropTypes.object.isRequired,
    obj: PropTypes.object.isRequired,
    handlerOpen: PropTypes.func.isRequired,
    open: PropTypes.bool.isRequired,
}

export default ProductDetail
