//Importación de hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom';

//Importación de componentes
import Loader from '../Loader'

//Importación acciones de redux
import {getAllCountries} from '../../redux/actions/countries/countriesActions'
import {createUser} from '../../redux/actions/users/userActions'

import { 
  handlerReplace,
  testName,
  testNumber,
  testEmail,
  testPhone,
  testUserName
} from '@/helpers/helpersForm';

// Importaciones de material-taildwind
import {
    Card,
    Input,
    Button,
    Typography,
    Select,
    Option,
    Textarea,
    Switch
  } from "@material-tailwind/react";

  import {FaEyeSlash, FaRegEye} from 'react-icons/fa'

  export default function FormWorker() {

    const [usuario, setUsuario] = useState({    
      "firstName":"",
      "lastName": "",
      "userName": "",
      "civilSituation": "",
      "phone": "",
      "email": "",
      "password": "",
      "image": "url",
      "country": "",
      "state": "",
      "zipCode": "",
      "address": "",
      "satId":"",
      "schedule":"Completo",
      "emergencyPhone":"",
      "roleStack": "",
      "sons":"",
      "inDate":"",
      "outDate":null,      
      "permissionStack": {
        "seeUsers": false,
        "createUsers": false,
        "editUsers": false,
        "deleteUsers": false,
        "seeArtisans": false,
        "createArtisans": false,
        "editArtisans": false,
        "deleteArtisans": false,
        "seeProducts": false,
        "createProducts": false,
        "editProducts": false,   
        "seeLotes": false,
        "createLotes": false,
        "seeBoxes": false,
        "createBoxes": false,
        "seeTarimas": false,
        "createTarimas": false,
        "uncreateTarimas": false,
        "seeScrapt": false,
        "createScrapt": false,
        "seeReturns": false,
        "createReturns": false,
        "seeStore": false,
        "createStore": false,
        "addSubStore": false,   
        "deleteStore": false,  
        "seeCharges": false,  
        "createCharges": false,
        "seeTransits": false,
        "createExport": false,
        "seeUnCharges": false,
        "createUnCharges": false,
        "seeSales": false,
        "createSales": false,
        "seePays": false,
        "createPays": false,
        "seePrices": false,
        "createPrices": false,
        "seeClients": false,
        "createClients": false,
        "editClients": false,    
        "seeDashboard": false,
        "createReprint": false,
      }
    });

    const [validated, setValidated] = useState({
      "firstName":false,
      "lastName": false,
      "userName": false,
      // "civilSituation": false,
      "phone": false,
      "email": false,
      // "password": false,
      // "image": "url",
      // "country": false,
      // "state": false,
      // "zipCode": false,
      // "address": false,
      // "satId":false,
      // "emergencyPhone":false,
      // "roleStack": false,
      "sons":false,
      // "inDate":false,
    })

    const [ready, setReady] = useState(false)

    // eslint-disable-next-line no-unused-vars
    const [permisos, setPermisos] = useState([
      {
        etiqueta :'Usuarios',
        tipo:[
          {
            label:"Ver",
            name:"seeUsers"
          },
          {
            label:"Crear",
            name:"createUsers"
          },
          {
            label:"Editar",
            name:"editUsers"
          },
          {
            label:"Eliminar",
            name:"deleteUsers"
          },
        ]
      },
      {
        etiqueta :'Artesanos',
        tipo:[
          {
            label:"Ver",
            name:"seeArtisans"
          },
          {
            label:"Crear",
            name:"createArtisans"
          },
          {
            label:"Editar",
            name:"editArtisans"
          },
          {
            label:"Eliminar",
            name:"deleteArtisans"
          },
        ]
      },
      {
        etiqueta :'Productos',
        tipo:[
          {
            label:"Ver",
            name:"seeProducts"
          },
          {
            label:"Crear",
            name:"createProducts"
          },
          {
            label:"Editar",
            name:"editProducts"
          },
        ]
      },
      {
        etiqueta :'Lotes',
        tipo:[
          {
            label:"Ver",
            name:"seeLotes"
          },
          {
            label:"Crear",
            name:"createLotes"
          }
        ]
      },
      {
        etiqueta :'Cajas',
        tipo:[
          {
            label:"Ver",
            name:"seeBoxes"
          },
          {
            label:"Crear",
            name:"createBoxes"
          }
        ]
      },
      {
        etiqueta :'Tarimas',
        tipo:[
          {
            label:"Ver",
            name:"seeTarimas"
          },
          {
            label:"Entarimar",
            name:"createTarimas"
          },
          {
            label:"Desentarimar",
            name:"uncreateTarimas"
          },
        ]
      },
      {
        etiqueta :'Scrapt',
        tipo:[
          {
            label:"Ver",
            name:"seeScrapt"
          },
          {
            label:"Crear",
            name:"createScrapt"
          }
        ]
      },
      {
        etiqueta :'Devoluciones',
        tipo:[
          {
            label:"Ver",
            name:"seeReturns"
          },
          {
            label:"Crear",
            name:"createReturns"
          }
        ]
      },
      {
        etiqueta :'Almacenes',
        tipo:[
          {
            label:"Ver",
            name:"seeStore"
          },
          {
            label:"Crear",
            name:"createStore"
          },
          {
            label:"Agregar Substore",
            name:"addSubStore"
          },
          // {
          //   label:"Eliminar",
          //   name:"deleteStore"
          // },
        ]
      },
      {
        etiqueta :'Cargas',
        tipo:[
          {
            label:"Ver",
            name:"seeCharges"
          },
          {
            label:"Crear",
            name:"createCharges"
          }
        ]
      },
      {
        etiqueta :'Transitos',
        tipo:[
          {
            label:"Ver",
            name:"seeTransits"
          },
          {
            label:"Asignar Costo",
            name:"createExport"
          }
        ]
      },
      {
        etiqueta :'Descargas',
        tipo:[
          {
            label:"Ver",
            name:"seeUnCharges"
          },
          {
            label:"Crear",
            name:"createUnCharges"
          }
        ]
      },
      {
        etiqueta :'Ventas',
        tipo:[
          {
            label:"Ver",
            name:"seeSales"
          },
          {
            label:"Crear",
            name:"createSales"
          }
        ]
      },
      {
        etiqueta :'Pagos',
        tipo:[
          {
            label:"Ver",
            name:"seePays"
          },
          {
            label:"Crear",
            name:"createPays"
          }
        ]
      },
      {
        etiqueta :'Pedidos',
        tipo:[
          {
            label:"Ver",
            name:"seePedidos"
          },
          {
            label:"Crear",
            name:"createPedidos"
          }
        ]
      },
      {
        etiqueta :'Precios',
        tipo:[
          {
            label:"Ver",
            name:"seePrices"
          },
          {
            label:"Crear",
            name:"createPrices"
          }
        ]
      },
      {
        etiqueta :'Clientes',
        tipo:[
          {
            label:"Ver",
            name:"seeClients"
          },
          {
            label:"Crear",
            name:"createClients"
          },
          {
            label:"Editar",
            name:"editClients"
          },
        ]
      },
      {
        etiqueta :'Dashboard',
        tipo:[
          {
            label:"Ver",
            name:"seeDashboard"
          },
        ]
      },
      {
        etiqueta :'Etiquetas',
        tipo:[
          {
            label:"Reimprimir",
            name:"createReprint"
          },
        ]
      },
    ])

    const [confirmPass, setConfirmPass] = useState('');
    const [idCountry, setIdCountry] = useState('');
    const [alerta, setAlerta] = useState(<div></div>);
    const dispatch = useDispatch();
    const status = useSelector(state => state.status);
    const [enviado, setEnviado] = useState(false);
    const [loader, setLoader] = useState(null);

    const loading = useSelector(state => state.loading)
    useEffect(()=>{
      loading ? setLoader(<Loader/>) : setLoader(null);
    },[loading]);

    const navigate = useNavigate();

    let handlerInputText = e=>{
      let formConstruct = {
        ...usuario,
        [e.target.name]:e.target.value
      }

      setUsuario(formConstruct)
    }

    let handleOption = (e, propiedad) => {
  
      let newConfig = {
        ...usuario,
        [propiedad]: e,
      };
  
      setUsuario(newConfig);
    };

    const paises = useSelector(state => state.allCountries);

    useEffect(()=>{
      dispatch(getAllCountries())
    },[dispatch])

    useEffect(()=>{

      paises.forEach((pais)=>{
        if(pais.name === usuario.country)
        setIdCountry(parseInt(pais.id,10)-1)
      })

      let newConfig = {...validated}

      if(usuario.firstName !== "")
        newConfig.firstName = testName(usuario.firstName)
      else
        newConfig.firstName = false

      if(usuario.lastName !== "")
        newConfig.lastName = testName(usuario.lastName)
      else
        newConfig.lastName = false

      if(usuario.sons !== "")
        newConfig.sons = testNumber(usuario.sons)
      else
        newConfig.sons = true

      if(usuario.email !== "")
        newConfig.email = testEmail(usuario.email)
      else
        newConfig.email = false

      if(usuario.phone !== "")
        newConfig.phone = testPhone(usuario.phone)
      else
        newConfig.phone = false
      
      setValidated(newConfig);
      
    },[usuario])


    const validacion = e => {
      e.preventDefault(); 
      if (Object.values(usuario).includes("")) {
        setAlerta(      
          <Typography variant="paragraph" color="red">
            Todos los campos son obligatorios
          </Typography>
        );
      } else if(usuario.password !== confirmPass) {
        setAlerta(      
          <Typography variant="paragraph" color="red">
            Las contraseñas no coinciden
          </Typography>
        );
      } else{
        setAlerta(<div></div>);
        dispatch(createUser(usuario));
        setEnviado(true);
      }
    };

    useEffect(() => {
      setTimeout(() => {
        if (enviado && status >= 200 && status <= 299) { 
          setUsuario({    
            "firstName":"",
            "lastName": "",
            "userName": "",
            "civilSituation": "",
            "phone": "",
            "email": "",
            "password": "",
            "image": "url",
            "country": "",
            "state": "",
            "zipCode": "",
            "address": "",
            "satId":"",
            "schedule":"Completo",
            "emergencyPhone":"",
            "roleStack": "",
            "sons":"",
            "inDate":"",
            "outDate":null,      
            "permissionStack":{
              "seeUsers": false,
              "createUsers": false,
              "editUsers": false,
              "deleteUsers": false,
              "seeArtisans": false,
              "createArtisans": false,
              "editArtisans": false,
              "deleteArtisans": false,
              "seeProducts": false,
              "createProducts": false,
              "editProducts": false,   
              "seeLotes": false,
              "createLotes": false,
              "seeBoxes": false,
              "createBoxes": false,
              "seeTarimas": false,
              "createTarimas": false,
              "uncreateTarimas": false,
              "seeScrapt": false,
              "createScrapt": false,
              "seeReturns": false,
              "createReturns": false,
              "seeStore": false,
              "createStore": false,
              "addSubStore": false,   
              "deleteStore": false,  
              "seeCharges": false,  
              "createCharges": false,
              "seeTransits": false,
              "createExport": false,
              "seeUnCharges": false,
              "createUnCharges": false,
              "seeSales": false,
              "createSales": false,
              "seePays": false,
              "createPays": false,
              "seePrices": false,
              "createPrices": false,
              "seeClients": false,
              "createClients": false,
              "editClients": false,    
              "seeDashboard": false,
              "createReprint": false,
            }
          })
          setAlerta(
            <Typography variant="paragraph" color="green">
              El usuario ha sido creado exitosamente.
            </Typography>
          );
          setTimeout(() => {
            navigate('/admin/usuarios')
          },1000);
        } else if (enviado && status) { 
          setAlerta(
            <Typography variant="paragraph" color="red">
              Ha ocurrido un error al crear el usuario.
            </Typography>
          );
        } 
      }, 100);

    }, [enviado, status]);    
  
    const handlerCheckBox = e =>{

      let newPermition = {...usuario.permissionStack};

      newPermition[e.target.name] = e.target.checked

      const newConfig = handlerReplace(usuario,"permissionStack",newPermition);

      setUsuario(newConfig);
    }

    const [viewPass, setViewPass] = useState(false);
    const [viewConfirmPass, setViewConfirmPass] = useState(false);

    const handlerView = () => setViewPass(!viewPass);
    const handlerConfirmView = () => setViewConfirmPass(!viewConfirmPass);

    const [userName, setUserName] = useState('');
    
    useEffect(()=>{
      
      const newConfig = {...validated};

      if(userName !== "")
        newConfig.userName = testUserName(userName);
      else 
        newConfig.userName = false;
      
      setValidated(newConfig);

    },[userName])

    useEffect(()=>{

      if(validated.userName && usuario.userName !== userName){
        const newConfig = handlerReplace(usuario ,"userName",userName);
        setUsuario(newConfig)

      }

      const areAllPropertiesTrue = Object.values(validated).every(value => value === true);
      setReady(areAllPropertiesTrue);

    },[validated])

    return (
      <div className="w-full">
        {loader}
        <div className=" 
        flex justify-center items-center w-full"
        >
          
          <Card className="gray-50 px-5 py-5 mt-10 w-full" shadow={true}>
              <Typography variant="h4" className="text-pink-700">
                Art•Mex Imports•Corp
              </Typography>

              <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
                Nuevo Usuario
              </Typography>

              <div className="my-2 border-y-gray-300 border-y py-3">

                <form 
                className=" mb-2 w-full "

                >
                
                  <div className="mb-4 w-full flex flex-col gap-6">

                    <fieldset>
                      <legend className="text-indigo-900 w-full mb-4">
                        Datos Personales
                      </legend>

                        <div
                          className="flex flex-col items-center sm:flex-row justify-center gap-2 sm:justify-start sm:items-baseline sm:gap-10"
                          >
                            <div className="flex w-full sm:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                              
                              <div className="w-full flex flex-col">
                                <Input size="lg" label="Nombre(s)"  
                                name="firstName" error={!validated.firstName}   
                                success={validated.firstName}               
                                value={usuario.firstName} onChange={e=>handlerInputText(e)}
                                />
                                {
                                  !validated.firstName
                                  ?(
                                    <div className="flex items-center text-sm text-red-700">
                                    <Typography variant="small">
                                      El nombre es obligatorio y solo puede contener Letras Mayúsculas y Minúsculas
                                    </Typography>
                                    </div>
                                  ):
                                  ('')
                                }
                              </div>

                              <div className="w-full flex flex-col">
                                <Input size="lg" label="Apellido(s)"  
                                name="lastName" error ={!validated.lastName}
                                success={validated.lastName}
                                value={usuario.lastName} onChange={e=>handlerInputText(e)}
                                /> 
                                {
                                  !validated.lastName
                                  ?(
                                    <div className="flex items-center text-sm text-red-700">
                                    <Typography variant="small">
                                    El nombre es obligatorio y solo puede contener Letras Mayúsculas y Minúsculas
                                    </Typography>
                                    </div>
                                  ):
                                  ('')
                                }
                              </div>
                              <div className="w-full flex flex-col">
                                <Input size="lg" 
                                label="Número de hijos"  error={!validated.sons}
                                name="sons" min="0" max="15" success={validated.sons}
                                value={usuario.sons} onChange={e=>handlerInputText(e)}
                                /> 
                                {
                                  !validated.sons
                                  ?(
                                    <div className="flex items-center text-sm text-red-700">
                                    <Typography variant="small">
                                      El número de hijos debe ser un número entero
                                    </Typography>
                                    </div>
                                  ):
                                  ('')
                                }
                              </div>



                            </div>

                            <div className="flex w-full sm:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                              <div className="w-full flex flex-col">

                                <Input size="lg" label="Email" 
                                name="email" error={!validated.email}
                                success={validated.email}
                                value={usuario.email} onChange={e=> handlerInputText(e)}
                                />
                                {
                                  !validated.email
                                  ?(
                                    <div className="flex items-center text-sm text-red-700">
                                    <Typography variant="small">
                                      El email es obligatorio y debe tener la siguiente forma : correo@dominio.ejm
                                    </Typography>
                                    </div>
                                  ):
                                  ('')
                                }
                              </div>

                              <div className="w-full flex flex-col">
                                <Input size="lg" label="Número telefónico"  
                                name="phone" error={!validated.phone}
                                success={validated.phone}
                                value={usuario.phone} onChange={e=> handlerInputText(e)}
                                />
                                {
                                  !validated.phone
                                  ?(
                                    <div className="flex items-center text-sm text-red-700">
                                    <Typography variant="small">
                                      El número telefónico debe contener 10 números
                                    </Typography>
                                    </div>
                                  ):
                                  ('')
                                }
                              </div>  

                            </div>
                          </div>
                    </fieldset>

                    <fieldset>
                      <legend className="text-indigo-900 w-full mb-4">
                        Datos de Recidencia
                      </legend>
                      <div className="flex flex-col items-center sm:flex-row justify-center gap-2 sm:justify-start sm:items-start sm:gap-10"> 
                            <div className="flex w-full sm:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                              <Select
                              onChange={(e)=>handleOption(e,'country')} 
                              size="md" label="País" 
                              >
                                {
                                  paises.map(({name},key)=>{
                                    return(
                                      <Option key={key} value={name}>{name}</Option>
                                    )
                                  })
                                }
                              </Select>

                              <Select 
                              onChange={(e)=>handleOption(e,'state')}                               
                              size="md" label="Estado" >
                              {
                                idCountry === '' ? 
                                  <Option disabled>Elija un país</Option>
                                 : paises[idCountry].state.map((key)=>{
                                    return(
                                      <Option key={key} value={key}>{key}</Option>
                                    )

                                 })
                              }
                              </Select>

                              <Input size="lg" 
                              type="number" label="Código Postal"  
                              name="zipCode"
                              value={usuario.zipCode} onChange={e=>handlerInputText(e)}
                              /> 
                            </div>


                            <div className="flex w-full sm:w-2/5 mb-5 justify-betwen flex-col items-center gap-4" >
                              <div className="w-full h-full sm:h-1/2">
                                <Textarea label="Dirección" 
                                name="address" value={usuario.address} 
                                onChange={ e => handlerInputText(e)}/>
                              </div>

                            </div>

                           </div>
                    </fieldset>

                    <fieldset>
                      <legend className="text-indigo-900 w-full mb-4">
                        Datos de la cuenta
                      </legend>

                      <div className="flex flex-col items-center sm:flex-row justify-center gap-2 sm:justify-start sm:items-end sm:gap-10">

                      <div className="flex w-full sm:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                        
                        <div className="w-full flex flex-col">
                          <Input size="lg" label="Nombre de Usuario"  
                          name="userName" error={!validated.userName} success={validated.userName}
                          value={userName} onChange={e => setUserName(e.target.value.toLowerCase())}
                          />
                                                          {
                                  !validated.userName
                                  ?(
                                    <div className="flex items-center text-sm text-red-700">
                                    <Typography variant="small">
                                      El usuario debe contener 6 letras minúsculas sin espacios
                                    </Typography>
                                    </div>
                                  ):
                                  ('')
                                }
                        </div>

                        <Input type={ !viewPass ? "password" : "input" } size="lg" label="Contraseña"  
                        name="password"
                        value={usuario.password} onChange={e=> handlerInputText(e)}
                        icon={                  
                          <Button variant="text" 
                          className="p-0 px-2 text-xl text-gray-500/50"
                          onClick={handlerView}
                          >
                            {
                              !viewPass 
                              ? <FaEyeSlash />
                              : <FaRegEye />
                            }
                          </Button>
                        }
                        />

                      </div>

                      <div className="flex w-full sm:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                      
                        <Input type={ !viewConfirmPass ? "password" : "input" } size="lg" label="Confirmar Contraseña"  
                        value={confirmPass} onChange={e=> setConfirmPass(e.target.value)}
                        icon={                  
                          <Button variant="text" 
                          className="p-0 px-2 text-xl text-gray-500/50"
                          onClick={handlerConfirmView}
                          >
                            {
                              !viewConfirmPass 
                              ? <FaEyeSlash />
                              : <FaRegEye />
                            }
                          </Button>
                        }
                        />

                      </div>

                      </div>
                    </fieldset>

                    <fieldset>
                      
                      <legend className="text-indigo-900 w-full mb-4">
                        Datos como colaborador
                      </legend>
                      
                      <div className="flex flex-col items-center sm:flex-row justify-center gap-2 sm:justify-start sm:items-baseline sm:gap-10"> 
                            
                        <div className="flex w-full sm:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                              
                          <Input size="lg" label="Fecha de ingreso"  type="date"
                          name="inDate"
                          value={usuario.inDate} onChange={e=> handlerInputText(e)}
                          />
                          
                          <Input size="lg" label="RFC"  
                          name="satId"
                          value={usuario.satId} onChange={e=> handlerInputText(e)}
                          /> 

                          <Select 
                          onChange={(e)=>handleOption(e,'roleStack')}
                          size="md" label="Rol" >
                            <Option value="administrador" >Administrador</Option>
                            <Option value="transportista">Transportista</Option>
                            <Option value="gerente">Gerente</Option>
                            <Option value="empacador">Empacador</Option>
                            <Option value="etiquetador">Etiquetador</Option>
                          </Select>
                        </div>

                        <div className="flex w-full sm:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">
                          
                          <Select 
                          onChange={(e)=>handleOption(e,'civilSituation')}
                          size="md" label="Estado civil" >
                            <Option value="Soltero" >Soltero(a)</Option>
                            <Option value="Casado">Casado(a)</Option>
                          </Select>
                        
                          <Input size="lg" label="Número de Emergencia"  
                          name="emergencyPhone"
                          value={usuario.emergencyPhone} onChange={e=> handlerInputText(e)}
                          /> 
                        </div>
                      
                      </div>
                    </fieldset>

                    <fieldset>
                      <legend className="text-indigo-900 w-full mb-4">
                        Permisos
                      </legend>
                      <div className = "w-3/4 flex flex-col justify-center ">

                          {
                            permisos.map(({etiqueta,tipo})=>{
                              return(
                                <div key={etiqueta}>
                                  <div className="w-full border-b border-b-gray-300 mb-3">
                                    <Typography color="gray" className="mt-1 text-indigo-900 text-sm">
                                      {etiqueta}
                                    </Typography>
                                  </div>


                                  <div className="flex w-full items-center gap-3 justify-left mb-3 flex-wrap">

                                  {
                                    tipo.map(({label, name},key)=>(
                                      <div key={key} className="w-full sm:w-1/3 lg:w-1/5">
                                      <Switch color="green" label={label} id={etiqueta+key} name={name}
                                      onChange={handlerCheckBox} checked={usuario.permissionStack[name]}
                                      />
                                    </div>
                                    ))
                                  }
                                  </div>
                                </div>
                              )
                            })
                          }


                      </div>



                    </fieldset>

                  </div>

                </form>
              </div>
              
              <div className="flex justify-between items-baseline w-full">

                {alerta}

                <Button className="mt-6 bg-indigo-900 text-indigo-50 
                hover:bg-pink-900 hover:text-pink-50
                transition-all duration-300" disabled={!ready}
                onClick={e => validacion(e)}
                >
                  Crear usuario
                </Button>
              </div>

            </Card>
        </div>
      </div>
    );
  }