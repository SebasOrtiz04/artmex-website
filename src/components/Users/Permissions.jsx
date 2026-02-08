//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { deleteUser, getAllUsers , updatePermisos} from '@/redux/actions/users/userActions';

import { handlerReplace } from '@/helpers/helpersForm';
//Importamos los componentes de material tailwind
import {
    Typography,
    Button,
    Dialog,
    DialogHeader,
    DialogBody,
    DialogFooter,
    Spinner,
    Switch
} from '@material-tailwind/react'

import DialogDelete from '../DialogDelete';

import { actionTypes } from '@/redux/constants/action-types';
import PropTypes from 'prop-types';

const Permissions = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const updated = useSelector(state => state.permisosUpdated);

    const [enviado, setEnviado] = useState(false);

    const [loader, setLoader] = useState('Guardar Cambios');
    const [msg, setMsg] = useState('')

    useEffect(()=>{
        dispatch({type:actionTypes.UPDATE_PERMISSIONS, payload:{}})
    },[])

    useEffect(()=>{

        setLoader( 
            loading
            ?(<Spinner color="pink"/>)
            :('Guardar Cambios')
        )

        if(enviado && !loading && updated.actUser){


            setMsg(
                <Typography variant="small" color="green">
                    Permiso actualizado correctamente
                </Typography>
            )

            setEnviado(false)

            dispatch({
                type:actionTypes.UPDATE_PERMISSIONS,
                payload:{}            
            })

            dispatch(getAllUsers());


            setTimeout(()=>{
                handlerClose();
            },1500)


        }

    },[loading,enviado,updated])


    // const date = new Date();

    const [usuario, setUsuario] = useState({         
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


    useEffect(()=>{


        if(props.obj.Permissions){
            const newConfig = {
                ...usuario,
                permissionStack:props.obj.Permissions[0]
            }
            
            setUsuario(newConfig);

        }



    },[props])


    const handlerClose = () => {

        setMsg('')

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

//INICIA LA LÓGICA PARA MOSTRAR MODAL DEL DELETE.................................

   
const [openDelete, setOpenDelete] = useState(false);

   
const handlerOpenDelete = () => setOpenDelete(!openDelete)


useEffect(()=>{
  
},[openDelete])

const handlerDelete = () =>{
    dispatch(deleteUser(props.obj.id))
    handlerOpenDelete();
    setEnviado(true)
}

const handlerUpdate = ()=>{
    
    dispatch(updatePermisos({
        id:props.obj.id,
        permisos: usuario.permissionStack
    }))

    setEnviado(true)
}

//TERMINA LA LÓGICA PARA MOSTRAR PARA MOSTRAR MODAL DEL DELETE.................................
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


  const handlerCheckBox = e =>{

    let newPermition = {...usuario.permissionStack};

    newPermition[e.target.name] = e.target.checked

    const newConfig = handlerReplace(usuario,"permissionStack",newPermition);

    setUsuario(newConfig);
  }

return (

    //Contenedor principal
    <main>

      {/* Formulario dialogo */}
      <Dialog open={props.open} className=' md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>

        <DialogDelete open={openDelete} handlerOpen={handlerOpenDelete}
        label={`${props.obj ? `${props.obj.firstName} ${props.obj.lastName}` : ""}`}
        handlerCreate={handlerDelete}/>

        {/* <MyAlert err={true} msg={msg} startAlert={startAlert}/> */}

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                Permisos {props.obj.firstName} {props.obj.lastName}
            </Typography>

        </DialogHeader>

        {/* Cuerpo del dialogo */}
        <DialogBody divider className='mb-20 w-full flex justify-center flex-col items-center'>


                      <div className = "w-3/4 flex flex-col justify-center ">
                      <Typography variant="h5" className="text-pink-700 text-left w-full">
                          Art•Mex Imports Corp
                      </Typography>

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

                      <article>
                        <Button onClick={handlerUpdate} variant="text"
                        className='text-indigo-700/80' color='transparent'
                        >
                            
                            <span>
                                {loader}
                            </span>

                        </Button>

                        
                    </article>

                    {msg}

        </DialogBody>
        {/* Footer del dialogo */}
        <DialogFooter className='fixed bg-indigo-50 w-full bottom-0 flex flex-row gap-4 md:gap-2 items-end justify-end'>

            <Button onClick={handlerClose} variant="outlined" className='text-pink-700 border-pink-700' color='transparent'>
                    Salir
            </Button>
        </DialogFooter>
      </Dialog>
    </main>
  )
}

Permissions.propTypes = {
    open: PropTypes.bool.isRequired,
    handlerOpen: PropTypes.func.isRequired,
    obj: PropTypes.object
}

export default Permissions
