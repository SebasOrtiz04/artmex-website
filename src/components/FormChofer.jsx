//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importamos las action creates
import { createChofer } from '@/redux/actions/choferes/choferesActions';

//Importación funciones helpers
import {
    testName,
    handlerInputText,
    handlerReplace,
    testLicense
} from '../helpers/helpersForm'

//Importamos los componentes de material tailwind
import {
    Typography,
    Input,
    Button,
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter
} from '@material-tailwind/react'

import Dropzone from 'react-dropzone';//Se importa drop zone

const FormChofer = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const status = useSelector(state => state.status);

    const [formData, setFormData] = useState(new FormData());

    //Se declara un estado para la validación
    const [validated, setValidated] = useState({
        firstName:false,
        lastName:false,
        license:false,
        company:false,
        image:false
    })

    useEffect(()=>{
        const newFormData = new FormData(); // Crear una nueva instancia de FormData

        // Iterar sobre las entradas de la instancia original
        for (const [nombre, valor] of formData.entries()) {
          // Agregar las entradas a la nueva instancia
          newFormData.append(nombre,valor);
        }
  
        newFormData.delete("dateRegister"); // Eliminar el valor existente si ya existe
        newFormData.append("dateRegister", new Date()); // Agregar los datos al FormData
  
        setFormData(newFormData);

    },[props])



    //Se declara un state para el chofer
    const [chofer, setChofer] = useState({
        "dateRegister": new Date(),  
        "firstName": undefined,
        "lastName": undefined,
        "license": undefined,
        "company":undefined
    })

    //Se declara un estado para hanilitar el botón
    const [ready, setReady] = useState(false)

    //Se valida el nombre
    useEffect(()=>{

        if(chofer.firstName !== undefined){
            const result = (testName(chofer.firstName));

            setValidated(handlerReplace(validated,'firstName', result))
        }


    },[chofer.firstName])

    //Se valida el apellido
    useEffect(()=>{
    
        if(chofer.lastName !== undefined){
            const result = (testName(chofer.lastName));

            setValidated(handlerReplace(validated,'lastName', result))
        }


    },[chofer.lastName])

    //Se valida el apellido
    useEffect(()=>{
    
        if(chofer.company !== undefined){
            const result = (testName(chofer.company));

            setValidated(handlerReplace(validated,'company', result))
        }


    },[chofer.company])

    //Se valida la licencia
    useEffect(()=>{

        if(chofer.license !== undefined){
            const result = (testLicense(chofer.license));

            setValidated(handlerReplace(validated,'license', result))
        }

    },[chofer.license])

    //Validamos para hablitiar el submit
    useEffect(()=>{

        const hasNullorFalse = Object.values(validated).some((value) => value === null || value === false);

        setReady(!hasNullorFalse)
        
    },[validated])

    //Manejador para enviar
    const handlerSend = () =>{

        dispatch(createChofer(formData));

        setChofer({
            "dateRegister": new Date(),  
            "firstName":undefined,
            "lastName":undefined,
            "license":undefined
        })

        setValidated({
            firstName:false,
            lastName:false,
            license:false,
            company:false,
            image:false
        })

        setImage([])

        setFormData( new FormData())

        props.handlerOpen();
    }
    const styleInputs = `w-[95%] sm:w-4/5 md:w-[45%] lg:w-1/3`
//HANDLERS FORMDATA......................................................
const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = new FormData(); // Crear una nueva instancia de FormData
  
    // Iterar sobre las entradas de la instancia original
    for (const [nombre, valor] of formData.entries()) {
      
      // Agregar las entradas a la nueva instancia
      newFormData.append(nombre,
        valor);
    }
    newFormData.delete(name); // Eliminar el valor existente si ya existe
    newFormData.append(name, value); // Agregar los datos al FormData
    setFormData(newFormData); // Actualizar el estado con el nuevo FormData
  };
  
  const handleSelect = (e,prop) => {
        
    const newFormData = new FormData(); // Crear una nueva instancia de FormData
  
    // Iterar sobre las entradas de la instancia original
    for (const [nombre, valor] of formData.entries()) {
      // Agregar las entradas a la nueva instancia
      newFormData.append(nombre,valor);
    }
  
    newFormData.delete(prop); // Eliminar el valor existente si ya existe
    newFormData.append(prop, e); // Agregar los datos al FormData
  
    setFormData(newFormData); // Actualizar el estado con el nuevo FormData
  };
  
  //TERMINAN HANDLERS FORM DATA ............................................
      
  //COMIENZA LÓGICA DEL DROP ..............................................
  
  const [image, setImage] = useState([]);
  
  const handleDrop = (acceptedFiles) => {

    const newFormData = new FormData();
  
    for (const [nombre, valor] of formData.entries()) {
        newFormData.append(nombre, valor);
    }
  
    acceptedFiles.forEach((file, index) => {
        newFormData.append("image", file, file.name);
      });
  
    setFormData(newFormData);
  
    setImage((prevImages) => [...prevImages, ...acceptedFiles.map((file) => URL.createObjectURL(file))]);
  };
  //TERMINA LÓGICA DEL DROP..........................................

  useEffect(()=>{
    const entries = Array.from(formData.entries());
    const formDataObject = Object.fromEntries(entries);

    // console.log(formDataObject)

    let newConfig = {...validated}

    if(formData.get('firstName'))
      newConfig.firstName = testName(formData.get('firstName'));
    else
      newConfig.firstName = false

    if(formData.get('lastName'))
      newConfig.lastName = testName(formData.get('lastName'));
    else
      newConfig.lastName = false

    if(formData.get('license'))
      newConfig.license = testLicense(formData.get('license'));
    else
      newConfig.license = false

    if(formData.get('company'))
      newConfig.company = testName(formData.get('company'));
    else
      newConfig.company = false

    if(image.length !== 0)
      newConfig.image = true
    else
      newConfig.image = false

    setValidated(newConfig);
    
  },[formData])

  return (

    //Contenedor principal
    <main>

      {/* Formulario dialogo */}
      <Dialog open={props.open} handler={props.handlerOpen} className='h-full overflow-y-scroll' size="xxl">

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h6">
                Crear Chofer
            </Typography>

        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='flex flex-col items-center gap-3 text-center'>
            
            {/* Contenedor del formulario */}
            <div className='w-full'>
                
                <Typography variant="h5" className="text-pink-700 text-left w-full">
                    Art•Mex Imports Corp
                </Typography>

                {/* Formulario chofer */}
                <form className="text-left w-full my-10">

                    <fieldset>
                        <legend>
                            Datos del chofer
                        </legend>

                        <div className='mt-5 w-full flex flex-wrap justify-left gap-4'>

                            <div className={styleInputs}>
                                <Input label="Nombre(s) del Chofer" name="firstName"
                                error={ !validated.firstName }
                                success={validated.firstName}
                                onChange={handleChange} value={formData.get('firstName')}
                                />
                                {
                                    validated.firstName
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            El Nombre solo debe contener letras mayúsculas y minúsculas 
                                            sin espacios al inicio ni al final.
                                        </Typography>
                                    )
                                }
                                
                            </div>

                            <div className={styleInputs}>
                                <Input label="Apellidos(s) del Chofer" name="lastName"
                                error={ !validated.lastName }
                                success={ validated.lastName }
                                onChange={handleChange} value={formData.get("lastName")}
                                />
                                {
                                    validated.lastName 
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            El Apellido solo debe contener letras mayúsculas y minúsculas 
                                            sin espacios al inicio ni al final.
                                        </Typography>
                                    )
                                }
                                
                            </div>

                            <div className={styleInputs}>
                                <Input label="Número de licencia" name="license"
                                error={ !validated.license }
                                success={ validated.license }
                                onChange={handleChange} value={formData.get('licence')}
                                />
                                {
                                    validated.license 
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            El Número de licencia solo puede contener letras y numeros sin espacios.
                                        </Typography>
                                    )
                                }
                                
                            </div>

                            <div className={styleInputs}>
                                <Input label="Compañia" name="company"
                                error={ !validated.company }
                                success={ validated.company }
                                onChange={handleChange} value={formData.get('company')}
                                />
                                {
                                    validated.company 
                                    ? ('')
                                    :(
                                        <Typography variant="paragraph" color="red" className="text-sm">
                                            El Nombre de la Compañia solo puede contener letras y numeros sin espacios.
                                        </Typography>
                                    )
                                }
                                
                            </div>
                            
                        </div>
                    </fieldset>

                    <fieldset>
                      <legend className="text-indigo-900 w-full mb-4">
                        Imagen Tax Id
                      </legend>

                      <div className="flex flex-col items-center lg:flex-row hover:cursor-grab
                      justify-center gap-2 md:justify-start md:items-start lg:gap-10"
                      > 


                        <Dropzone onDrop={handleDrop} maxFiles={2}>
                        {({ getRootProps, getInputProps }) => (
                            <section className="w-full border flex flex-col items-center border-blue-gray-300 p-2 rounded-xl">
                            <div className="p-4 border text-center rounded-xl border-dashed w-full border-blue-gray-200" {...getRootProps()}>
                                <input {...getInputProps()} draggable multiple />

                                <Typography variant="small" className="font-bold text-indigo-900">
                                Arrastre y suelte la imagen del ID Card
                                </Typography>

                                <div className="flex flex-wrap gap-4 justify-center">
                                {image.map((imageUrl, index) => (
                                <img key={index} src={imageUrl} className="max-w-64" alt={`Imagen ${index + 1}`} />
                                ))}
                            </div>
                                
                            </div>
                            </section>
                        )}
                        </Dropzone>
                                                
                      </div>

                        {
                            !validated.image
                            ?(
                              <Typography variant="small" color="red">
                                La imagen es obligatoria
                              </Typography>
                            )
                            :('')
                        }
                    </fieldset>
                </form>
            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='flex flex-col gap-4 md:gap-2 items-end justify-end'>

            <Button onClick={props.handlerOpen} variant="outlined"
            className='text-pink-700 border-pink-700' color='transparent'
            >
                
                <span>
                    Cancelar
                </span>

            </Button>

            <Button onClick={handlerSend} variant="text"
            color="indigo" className='text-indigo-900' disabled={!ready}
            >
                <span>
                    Crear Chofer
                </span>

            </Button>

        </DialogFooter>
      </Dialog>
    </main>
  )
}

export default FormChofer
