import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom';
import {getAllCountries} from '../redux/actions/countries/countriesActions'
import {createClient} from '../redux/actions/clients/clientsActions'
import Loader from '../components/Loader'

import {
  testName,
  testNumber,
  testPhone,
  testPlaca,
  testEmail,
  testObservation
} from '../helpers/helpersForm'

// Importaciones de material-taildwind
import {
    Card,
    Input,
    Button,
    Typography,
    Select,
    Option,
    Textarea,
    CardBody,
    Spinner,
    CardFooter
  } from "@material-tailwind/react";

  import 'react-day-picker/dist/style.css';

  import Dropzone from 'react-dropzone';//Se importa drop zone
import styles from '@/helpers/styles';

  export default function FormWorker() {
    const login = useSelector(state => state.login);
    const languaje = useSelector(state => state.languaje);

    const [formData, setFormData] = useState(new FormData());
    const [validated, setValidated] = useState({
      "NombreDelEncargado" : false,
      "city":false,
      "direccion":false,
      "nombreDueno":false,
      "state":false,
      "taxID":false
,     "telefono":false,
      "tiendaNombre":false,
      "image":false
    })
    const [ready, setReady] = useState(false);

    const [idCountry, setIdCountry] = useState(-1);

    useEffect(()=>{
      const newFormData = new FormData(); // Crear una nueva instancia de FormData

      // Iterar sobre las entradas de la instancia original
      for (const [nombre, valor] of formData.entries()) {
        // Agregar las entradas a la nueva instancia
        newFormData.append(nombre,valor);
      }

      newFormData.delete("UserId"); // Eliminar el valor existente si ya existe
      newFormData.append("UserId", login.id); // Agregar los datos al FormData

      setFormData(newFormData); // Actualizar el estado con el nuevo FormData
    },[])

    useEffect(()=>{
      const entries = Array.from(formData.entries());
      const formDataObject = Object.fromEntries(entries);

      paises.forEach((pais)=>{
        if(pais.name === formData.get("state"))
          setIdCountry(parseInt(pais.id,10)-1)
      })

      let newConfig = {...validated}

      if(formData.get('nombreDueno'))
        newConfig.nombreDueno = testName(formData.get('nombreDueno'));
      else
        newConfig.nombreDueno = false

      if(formData.get('NombreDelEncargado'))
        newConfig.NombreDelEncargado = testName(formData.get('NombreDelEncargado'));
      else
        newConfig.NombreDelEncargado = false

      if(formData.get('telefono'))
        newConfig.telefono = testPhone(formData.get('telefono'));
      else
        newConfig.telefono = false

      if(formData.get('email'))
        newConfig.email = testEmail(formData.get('email'));
      else
        newConfig.email = false

      if(formData.get('tiendaNombre'))
        newConfig.tiendaNombre = testName(formData.get('tiendaNombre'));
      else
        newConfig.tiendaNombre = false

      if(formData.get('taxID'))
        newConfig.taxID = testPlaca(formData.get('taxID'));
      else
        newConfig.taxID = false

      if(formData.get('state'))
        newConfig.state = testName(formData.get('state'));
      else
        newConfig.state = false

      if(formData.get('city'))
        newConfig.city = testName(formData.get('city'));
      else
        newConfig.city = false

      if(formData.get('direccion'))
        newConfig.direccion = testObservation(formData.get('direccion'));
      else
        newConfig.direccion = false

      if(formData.get('image'))
        newConfig.image = true
      else
        newConfig.image = true

      setValidated(newConfig);
      
    },[formData])

    useEffect(()=>{


      const areAllPropertiesTrue = Object.values(validated).every(value => value === true);

      setReady(areAllPropertiesTrue)

    },[validated])


    const [client, setClient] = useState({
      "UserId":login.id,
      "nombreDueno": "",
      "taxID": "",
      "direccion": "",
      "telefono": "",
      "tiendaNombre": "",
      "NombreDelEncargado": "",
      "state": "",
      "city": "",
      "email": ""
      });
    
    
    const [alerta, setAlerta] = useState(<div></div>);
    const dispatch = useDispatch();
    const status = useSelector(state => state.status)
    const [enviado, setEnviado] = useState(false);
    const paises = useSelector(state => state.allCountries);
    const navigate = useNavigate();
    const [loader, setLoader] = useState(null);
    const loading = useSelector(state => state.loading)
    
    useEffect(()=>{
      loading ? setLoader(<Loader/>) : setLoader(null);
    })
    useEffect(()=>{
        dispatch(getAllCountries())
    },[dispatch])

    useEffect(()=>{
      paises.forEach((pais)=>{
        if(pais.name === client.state)
        setIdCountry(parseInt(pais.id,10)-1)
      })
    },[client])

    useEffect(() => {
        setTimeout(() => {
          
          if (enviado && status >= 200 && status <= 299) { 
            setClient({
                "UserId":login.id,
                "nombreDueno": "",
                "taxID": "",
                "direccion": "",
                "telefono": "",
                "tiendaNombre": "",
                "NombreDelEncargado": "",
                "state": "",
                "city": "",
                "email": ""
                })
            setAlerta(
              <Typography variant="paragraph" color="green">
                {
                languaje.value === 'En'
                
                ?
                
                'Customer created succesfully'
                
                :
                
                'Cliente creado correctamente'
                }
              </Typography>
            );
            setTimeout(() => {
              navigate('/admin/clientes')
            },1000);
          } else if (enviado && status) { 
            setAlerta(
              <Typography variant="paragraph" color="red">
                {
                languaje.value === 'En'
                
                ?
                
                'Something went wrong'
                
                :
                
                'Ha ocurrido un error al crear el cliente'
                }
              </Typography>
            );
          } 
        }, 100);
  
      }, [enviado, status]); 

    let handlerInputText = e=>{
      let formConstruct = {
        ...client,
        [e.target.name]:e.target.value
      }

      setClient(formConstruct)
    }

    let handleOption = (e, propiedad) => {
  
      let newConfig = {
        ...client,
        [propiedad]: e,
      };
  
      setClient(newConfig);
    };

    const validacion = e => {
      e.preventDefault(); 
      
        setAlerta(<div></div>);
        dispatch(createClient(formData));
        setEnviado(true);

    };  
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
//TERMINA LÓGICA DEL DROP..........................................

    return (
      <div className="w-full">

          
          <Card className={styles.formCard} shadow={true}>
              <Typography variant="h4" className="text-pink-700">
                Art•Mex Imports Corp
              </Typography>

              <Typography color="gray" className={styles.formTitle}>
                {languaje.value === 'En' ? 'Customer' : 'Cliente'}
              </Typography>

              <CardBody>

                <form className={styles.form}>

                    <fieldset>
                      <legend className={styles.formLegend}>
                        {languaje.value === 'En' ? 'Contact' : 'Contacto'}
                      </legend>

                        <div className={styles.formFieldSet}>
                            

                            <div className={styles.formInput}>
                                
                                <Input size="lg" label={languaje.value === 'En' ? 'Legal representative' : 'Representante legal'}
                                name="nombreDueno" error={!validated.nombreDueno}
                                success={validated.nombreDueno}                 
                                value={formData.get('nombreDueno') || ''} onChange={handleChange}
                                />
                                
                                {
                                  !validated.nombreDueno
                                  ?(
                                    <Typography variant="small" color="red" className="w-full">
                                      {
                                      languaje.value === 'En'
                                      
                                      ?
                                      
                                      `The name is required and must contain only upper or lower case letters`
                                      
                                      :
                                      
                                      `El nombre es obligatorio y debe contener solo letras mayusculas o minúsculas`
                                      }
                                    </Typography>
                                  )
                                  :('')
                                }
                              </div>

                              <div className={styles.formInput}>
                                
                                <Input size="lg" label={languaje.value === 'En' ? 'Contact person' : 'Persona de contacto'}
                                name="NombreDelEncargado" error={!validated.NombreDelEncargado}
                                success={validated.NombreDelEncargado}
                                value={formData.get('NombreDelEncargado') || ''} onChange={handleChange}
                                /> 
                                {
                                  !validated.NombreDelEncargado
                                  ?(
                                    <Typography variant="small" color="red">
                                      {
                                      languaje.value === 'En'
                                      
                                      ?
                                      
                                      `The name is required and must contain only upper or lower case letters`
                                      
                                      :
                                      
                                      'El nombre es obligatorio y debe contener solo letras mayusculas o minúsculas'
                                      }
                                    </Typography>
                                  )
                                  :('')
                                }
                              </div>
                              
                            <div className={styles.formInput}>
                            <Input size="lg" label={languaje.value === 'En' ? 'Phone Number' : 'Número telefónico'}  
                              name="telefono" error={!validated.telefono}
                              success={validated.telefono}
                              value={formData.get('telefono') || ''}onChange={handleChange}
                              /> 
                              {
                                !validated.telefono
                                ?(
                                  <Typography variant="small" color="red">
                                    {
                                    languaje.value === 'En'
                                    
                                    ?
                                    
                                    'The phone is required and must contain 10 integers'
                                    
                                    :
                                    
                                    'El telefono es obligatorio y debe contener 10 números enteros'
                                    }
                                  </Typography>
                                )
                                :('')
                              }
                            </div>
                            <div className={styles.formInput}>
                            <Input size="lg" label="Email"  
                              name="email" error={!validated.email}
                              success={validated.email}
                              value={formData.get('email') || ''} onChange={handleChange}
                              />
                              {
                                !validated.email
                                ?(
                                  <Typography variant="small" color="red">
                                    {
                                    languaje.value === 'En'
                                    
                                    ?
                                    
                                    'The email is mandatory and must have the following form correo@dominio.ejp'
                                    
                                    :
                                    
                                    'El email es obligatorio y debe tener la siguiente forma correo@dominio.ejp'
                                    }
                                  </Typography>
                                )
                                :('')
                              }
                            </div>
                              
                        </div>
                    </fieldset>

                    <fieldset>
                      <legend className={styles.formLegend}>
                        {languaje.value === 'En' ? 'Company Data' : 'Datos de la Empresa'}
                      </legend>
                      <div className={styles.formFieldSet}> 
                            
                            <div className={styles.formInput}>
                              
                            <Input size="lg" 
                                label={languaje.value === 'En' ? 'Comercial Name' : 'Nombre Comercial'}  
                                name="tiendaNombre" error={!validated.tiendaNombre}
                                success={validated.tiendaNombre}
                                value={formData.get('tiendaNombre') || ''} onChange={handleChange}
                                />
                              {
                                !validated.tiendaNombre
                                ?(
                                  <Typography variant="small" color="red">
                                    {
                                    languaje.value === 'En'
                                    
                                    ?
                                    
                                    'The name is required and must contain only upper or lower case letters'
                                    
                                    :
                                    
                                    'El nombre es obligatorio y debe contener solo letras mayusculas o minúsculas'
                                    }
                                  </Typography>
                                )
                                :('')
                              }
                            </div>
                            <div className={styles.formInput}>
                            <Input size="lg" 
                                label="Tax ID"  
                                name="taxID" error={!validated.taxID}
                                success={validated.taxID}
                                value={formData.get('taxID') || ''} onChange={handleChange}
                                />
                              {
                                !validated.taxID
                                ?(
                                  <Typography variant="small" color="red">
                                    {
                                    languaje.value === 'En'
                                    
                                    ?
                                    
                                    'The Tax id can contain dashed numbers and letters'
                                    
                                    :
                                    
                                    'El Tax id pued eontener numeros guines y letras'
                                    }
                                  </Typography>
                                )
                                :('')
                              }
                            </div>

                            <div className={styles.formInput}>
                              <Select
                                onChange={e => handleSelect(e,"state")}
                                size="md" label={languaje.value === 'En' ? 'Country' : 'País'}  error={!validated.state}
                                success={validated.state}
                                >
                                    {
                                    paises.map(({name},key)=>{
                                        return(
                                        <Option value={name}>{name}</Option>
                                        )
                                    })
                                    }
                                </Select>
                              {
                                !validated.state
                                ?(
                                  <Typography variant="small" color="red">
                                    {
                                    languaje.value === 'En'
                                    
                                    ?
                                    
                                    'Country is mandatory'
                                    
                                    :
                                    
                                    'El país es obligatorio'
                                    }
                                  </Typography>
                                )
                                :('')
                              }
                            </div>
                            <div className={styles.formInput}>
                            <Select 
                                onChange={e => handleSelect(e,"city")}                            
                                size="md" label={languaje.value === 'En' ? 'State' : 'Estado'} error={!validated.city}
                                success={validated.city}
                                >
                                {
                                    idCountry === -1
                                    ? (
                                      <Option disabled>{languaje.value === 'En' ? 'Choose Country' : 'Elija un país'}</Option>
                                    )
                                    
                                    : paises[idCountry].state.map((key)=>{
                                        return(
                                        <Option value={key}>{key}</Option>
                                        )

                                    })
                                }
                                </Select>
                              {
                                !validated.city
                                ?(
                                  <Typography variant="small" color="red">
                                    {
                                    languaje.value === 'En'
                                    
                                    ?
                                    
                                    'state is mandatory'
                                    
                                    :
                                    
                                    'El estado es Obligatorio'
                                    }
                                  </Typography>
                                )
                                :('')
                              }
                            </div>
                            <div className={styles.formInput}>
                              <Textarea label={languaje.value === 'En' ? 'Adress' : 'Dirección'} error={!validated.direccion}
                              success={validated.direccion}
                                name="direccion" value={formData.get('direction')} 
                                onChange={handleChange}
                                />
                              {
                                !validated.direccion
                                ?(
                                  <Typography variant="small" color="red">
                                    {
                                    languaje.value === 'En'
                                    
                                    ?
                                    
                                    'The address is required and can contain letters, numbers and some space characters'
                                    
                                    :
                                    
                                    'La dirección es obligatoría y puede contener letras, números y algunos caracteres espaciales'
                                    }
                                  </Typography>
                                )
                                :('')
                              }
                            </div>

                        </div>
                    </fieldset>
                    <fieldset>
                      <legend className={styles.formLegend}>
                        {languaje.value === 'En' ? 'TaxId Image' : 'Imagen Tax Id'}
                      </legend>

                      <div className={styles.formFieldSet}> 


                      <Dropzone onDrop={handleDrop} >
                        {({ getRootProps, getInputProps }) => (
                          <section className="w-full sm:w-2/3 lg:w-1/3 border flex flex-col items-center border-blue-gray-300 p-2 rounded-xl">
                            <div className="p-4 border text-center rounded-xl border-dashed w-full border-blue-gray-200" {...getRootProps()}>
                              <input {...getInputProps()} draggable />

                              <Typography variant="small" className="font-bold text-indigo-900">
                                {
                                languaje.value === 'En'
                                
                                ?
                                
                                'Drag and drop the Tax Id image'
                                
                                :
                                
                                'Arrastre y suelte la imagen del Tax Id'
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
                          
                      </div>
                      {
                                !validated.image
                                ?(
                                  <Typography variant="small" color="red">
                                    {
                                    languaje.value === 'En'
                                    
                                    ?
                                    
                                    'Image is mandatory'
                                    
                                    :
                                    
                                    'La imagen es obligatoria'
                                    }
                                  </Typography>
                                )
                                :('')
                              }
                    </fieldset>

                </form>
              </CardBody>
              
              <CardFooter className={styles.formCardFooter}> 

                <div className={styles.formMsg}>
                  {alerta}
                </div>


                <div className={styles.formFooterContainer}>
                {
                  !loading

                  ?

                  <Button 
                    className={styles.formSubmit} 
                    disabled={!ready || enviado}
                    onClick={e => validacion(e)}
                  >
                    {languaje.value === "En" ? "Create Customer" : "Crear Cliente"}
                  </Button>
                  
                  :


                  <Spinner color="indigo" className=""/>
                }

                </div>


              </CardFooter>

            </Card>
      </div>
    );
  }