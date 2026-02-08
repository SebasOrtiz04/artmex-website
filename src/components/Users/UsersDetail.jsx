//Importamos los hooks
import {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux'

//Importo las action creates
import { deleteUser, getAllUsers, modifyUser } from '@/redux/actions/users/userActions';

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
    Select,
    Option
} from '@material-tailwind/react'

import { actionTypes } from '@/redux/constants/action-types';

import {FaEdit, FaTimes, FaEyeSlash, FaRegEye} from 'react-icons/fa'
import { handlerReplace } from '@/helpers/helpersForm';
import PropTypes from 'prop-types';
import DialogDelete from '../DialogDelete';

const UsersDetail = (props) => {

    //Se declara el dispatch
    const dispatch = useDispatch();

    //Se asignan los estados de redux
    const loading = useSelector(state => state.loading);
    const userDelete = useSelector(state => state.deleteUser);
    const login = useSelector(state => state.login);
    const countries = useSelector(state => state.allCountries);
    const userUpdated = useSelector(state => state.userUpdated);
    const {value:languaje} = useSelector( state => state.languaje)

    const [idSelectedCountry, setIdSelectedCountry] = useState(-1);

    const [enviado, setEnviado] = useState(false);

    const [loader, setLoader] = useState('Eliminar Usuario');
    const [msg, setMsg] = useState('')

    const [editing, setEditing] = useState(false)

    useEffect(()=>{
        dispatch({type:actionTypes.DELETE_USER, payload:{}});
        dispatch({type:actionTypes.MODIFY_USER, payload:{}});
    },[])


    useEffect(()=>{

        setLoader( 
            loading
            ? (<Spinner color="pink"/>)
            : editing 
            ? ('Guardar Cambios')
            : ('Eliminar Usuario')
        )

        if(enviado && !loading && userDelete.id){

            setMsg(
                <Typography variant="small" color="green" className="m-5">
                   {languaje === 'Esp' ? 'Usuario Eliminado Correctamente' : 'User Deleted Successfully'}
                </Typography>
            )

            setEnviado(false)

            dispatch({
                type:actionTypes.DELETE_USER,
                payload:{}            
            })

            dispatch(getAllUsers());

            setTimeout(()=>{
                handlerClose();
            },500)
        }

        if(enviado && !loading && userUpdated.message){
            setMsg(
                <Typography variant="small" color="green" className="m-5">
                    {languaje === 'Esp' ? 'Usuario Actualizado Correctamente' : 'User Updated Successfully'   }
                </Typography>
            )

            setEnviado(false)

            dispatch({
                type:actionTypes.MODIFY_USER,
                payload:{}            
            })

            dispatch(getAllUsers());

            setTimeout(()=>{
                handlerClose();
            },500)
        }

    },[loading,enviado,userDelete,editing,userUpdated])

    // Se declara un state para el Costo
    const [user, setUser] = useState({});
    const [validated, setValidated] = useState({pass:false})

    useEffect(()=>{
        
            if( props.obj && editing){

                setUser({
                    "civilSituation": props.obj.civilSituation,
                    "phone":props.obj.phone,
                    "country":props.obj.Address.country,
                    "stateAddress":props.obj.Address.state,
                    "zipCode":props.obj.Address.zipCode,
                    "address":props.obj.Address.address,
                    "satId":props.obj.satId,
                    "emergencyPhone":props.obj.emergencyPhone,
                    "sons":props.obj.sons,
                    "roleStack":props.obj.Role.roleStack,
                    "password":""
                })
            }

    },[props,editing])

    const handlerClose = () => {
        setMsg('')
        setEditing(false)
        props.handlerOpen();
    }

    const [alertMsg, setAlertMsg] = useState('');

    useEffect(()=>{
        if(alertMsg !== "")
            setTimeout(()=>{
                setAlertMsg('');
            },5000)
    },[alertMsg])

    const contenedorStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5` ;
    const contenedorInputStyle = `w-full sm:w-[45%] lg:w-[30%] 2xl:w-1/5 flex items-center justify-left py-2` ;
    const parametrosStyle = `w-full text-left text-indigo-900/70 uppercase`;
    const nombreParametroStyle = `w-full text-left p-0 text-gray-600/90`; 

const [detalles, setDetalles] = useState([]);

const alt = "No asignado"

useEffect(()=>{

    if(props.obj.id){

        const date = new Date(props.obj.inDate)
        const dateOut = new Date(props.obj.outDate)

        setDetalles([
            {
                label:languaje === 'Esp' ? 'Nombre del Encargado' : 'Name of the Employee',
                value:props.obj.firstName ? props.obj.firstName : alt,
                edit:false,
            },
            {
                label:languaje === 'Esp' ? 'Apellido' : 'Last Name',
                value: props.obj.lastName ? props.obj.lastName : alt,
                edit:false
            },
            {
                label:languaje === 'Esp' ? 'Usuario' : 'Username',
                value: props.obj.userName ? props.obj.userName : alt,
                edit:false
            },
            {
                label:'Email',
                value: props.obj.email ? props.obj.email : alt,
                edit:false
            },
            {
                label:languaje === 'Esp' ? 'Telefono' : 'Phone',
                value: props.obj.phone ? props.obj.phone : alt,
                edit:true,
                prop:"phone"
            },
            {
                label:languaje === 'Esp' ? 'Telefono de Emergencia' : 'Emergency Phone',
                value: props.obj.emergencyPhone ? props.obj.emergencyPhone : alt,
                edit:true,
                prop:"emergencyPhone"
            },
            {
                label:languaje === 'Esp' ? 'Fecha de Ingreso' : 'Entry Date',
                value:
                    props.obj.inDate
                    ? `${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`
                    : alt,
                edit:false
            },
            {
                label:'RFC o TAXID',
                value: props.obj.satId ? props.obj.satId : alt,
                edit:true,
                prop:"satId"
            },
            {
                label:languaje === 'Esp' ? 'Pais' : 'Country',
                value: props.obj.Address.country ? props.obj.Address.country : alt,
                edit:false,
                select:true,
                prop:"country",
                list:countries.map( el =>  el.name)
            },
            {
                label:languaje === 'Esp' ? 'Estado' : 'State',
                value: props.obj.Address.state ? props.obj.Address.state : alt,
                edit:false,
                select:true,
                prop:"stateAddress",
                list: idSelectedCountry !== -1 ? countries[idSelectedCountry].state.map( el => el) : ['Elija país']
            },
            {
                label:languaje === 'Esp' ? 'Codigo Postal' : 'Zip Code',
                value: props.obj.Address.zipCode ? props.obj.Address.zipCode : alt,
                edit:true,
                prop:"zipCode"
            },
            {
                label:'Role',
                value: props.obj.Role.roleStack ? props.obj.Role.roleStack  : alt,
                edit:false,
                select:true,
                prop:"roleStack",
                list:["Administrador","Transportista","Gerente","Empacador","Etiquetador"]
            },
            {
                label:languaje === 'Esp' ? 'Situacion Civil' : 'Civil Status',
                value: props.obj.civilSituation ? props.obj.civilSituation : alt,
                edit:false,
                select:true,
                prop:"civilSituation",
                list:['Soltero','Casado']
            },
            {
                label:languaje === 'Esp' ? 'Numero de Hijos' : 'Number of Children',
                value: props.obj.sons ? props.obj.sons : alt,
                edit:true,
                prop:"sons"
            },
            {
                label:languaje === 'Esp' ? 'Fecha de Salida' : 'Exit Date',
                value:
                    props.obj.outDate
                    ? `${dateOut.getDate()} / ${dateOut.getMonth() + 1} / ${dateOut.getFullYear()}`
                    : alt,
                edit:false
            },
        ])
    }

},[props])


useEffect(()=>{
    if(user.country)
        countries.map(({name},key) =>{ 
            if(name === user.country )setIdSelectedCountry(key)
        });
},[user])


useEffect(()=>{
    let newArray = [...detalles];


    newArray.forEach(({label},key) => {
        if(label === 'Estado') 
        newArray[key].list = 
                        idSelectedCountry !== -1 
                        ? countries[idSelectedCountry].state.map( el => el) 
                        : ['Elija país']
        
    })

    setDetalles(newArray);

},[idSelectedCountry])

//INICIA LA LÓGICA PARA MOSTRAR MODAL DEL DELETE.................................
const [openDelete, setOpenDelete] = useState(false);

const handlerOpenDelete = () => setOpenDelete(!openDelete)

const handlerDelete = () =>{
    dispatch(deleteUser(props.obj.id))
    handlerOpenDelete();
    setEnviado(true)
}

//TERMINA LA LÓGICA PARA MOSTRAR PARA MOSTRAR MODAL DEL DELETE.................................

const handlerModify = () =>{

    setEnviado(true);

    const config = {
        id:props.obj.id,
        newUser:user
    }

    dispatch( modifyUser(config))
  }
  

const handlerButton = () => {

    if(editing)
        handlerModify()
    else
        handlerOpenDelete()
}

const [pass, setPass] = useState({
    newPass:"",
    confirmPass:"",
})

const [viewPass, setViewPass] = useState(false);
const [viewConfirmPass, setViewConfirmPass] = useState(false);

const handlerView = () => setViewPass(!viewPass);
const handlerConfirmView = () => setViewConfirmPass(!viewConfirmPass);

useEffect(()=>{

    let newConfig = {...validated};
    let newUser;

    if(pass.newPass && pass.confirmPass && pass.newPass === pass.confirmPass){
        newConfig.pass = true
        newUser = handlerReplace(user,"password",pass.newPass);
    } else{
        newConfig.pass = false
        newUser = handlerReplace(user,"password","");
    }

    setUser(newUser);
    setValidated(newConfig);

},[pass])

return (

    //Contenedor principal
    <main>

      {/* Formulario dialogo */}
      <Dialog open={props.open} className=' md:w-1/2 max-h-[90vh] overflow-y-scroll' size='xxl'>

        <DialogDelete open={openDelete} handlerOpen={handlerOpenDelete}
        label={`${props.obj ? `${props.obj.firstName} ${props.obj.lastName}` : ""}`}
        handlerCreate={handlerDelete}/>

        {/* Encabezado del dialogo */}
        <DialogHeader>

            <Typography variant="h4" className="text-indigo-900/80">
                {languaje === 'Esp' ? 'Detalle de Usuario' : 'Detail of User'} {props.obj.firstName} {props.obj.lastName}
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
                        detalles.map(({label,value,edit,prop, select, list},key)=>(
                                edit && editing
                                ?(
                                    <div key={key} className={contenedorInputStyle}>

                                        <div >
                                            <Input variant="standard" className='' size="md" color="indigo"
                                            label={label} value={user[prop]} onChange={e=> setUser(handlerReplace(user,prop,e.target.value))}/>
                                        </div>

                                    </div>
                                )
                                : select && editing
                                
                                ?

                                <div className={`${contenedorInputStyle} w-[70%]`}>

                                
                                        <Select value={user[prop]} onChange={ e=> setUser(handlerReplace(user,prop,e))}
                                        label={label} placeholder={`Selecione ${label}`} variant="standard" color="indigo">

                                            {
                                                list.map( el => (
                                                    <Option key={el} value={el}>{el}</Option>
                                                ))
                                            }
                                        </Select>
                            

                                </div>


                                :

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

                    {
                        editing

                        ?

                        <div className={contenedorInputStyle}>

                        <div >
                            <Input variant="standard" className='' size="md" color="indigo"
                            label={"Dirección"} value={user.address} onChange={e=> setUser(handlerReplace(user,"address",e.target.value))}/>
                        </div>

                        </div>


                        :

                        <div className={ `${contenedorStyle}`}>
                            <Typography className={parametrosStyle} variant="paragraph">
                                {languaje === 'Esp' ? 'Dirección' : 'Address'}
                            </Typography>

                            <Typography className={nombreParametroStyle}variant="small">
                                {props.obj.Address ? props.obj.Address.address : alt}
                            </Typography>
                        </div>

                    }



                </article>

                {
                    editing
                    
                    && (

                        <article className="w-full my-5 flex flex-wrap gap-2 justify-left">
                            <div className={contenedorInputStyle}>

                                <div >
                                    <Input variant="outlined" className='' size="md" color="indigo"
                                    error={!validated.pass} success={validated.pass}
                                    label={"Contraseña"} value={pass.newPass} type={!viewPass ? "password" : "text"}
                                    onChange={e=> setPass(handlerReplace(pass,"newPass",e.target.value))}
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
                                    }/>
                                </div>

                            </div>
                            <div className={contenedorInputStyle}>

                                <div >
                                    <Input variant="standart" className='' size="md" color="indigo"
                                    error={!validated.pass} success={validated.pass}
                                    label={"Confirmar Contraseña"} value={pass.confirmPass} type={!viewConfirmPass ? "password" : "text"}
                                    onChange={e=> setPass(handlerReplace(pass,"confirmPass",e.target.value))}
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
                                    }/>
                                </div>

                            </div>
                        </article>
                    )

                }

                {
                    !props.obj.state
                    
                    ?

                    <Typography variant="h6" >
                        {languaje === 'Esp' ? 'Usuario Inactivo' : 'User Inactive'}
                    </Typography>

                    :

                    <article>
                        <Button onClick={handlerButton} variant="text" disabled={!login.permission.deleteUsers}
                        className={ editing ? 'text-indigo-700/80' :'text-pink-700'}
                        >
                            
                            <span>
                                {loader}
                            </span>

                        </Button>
                    </article>
                }

                <article>
                    { msg}
                </article>

            </div>

        </DialogBody>

        {/* Footer del dialogo */}
        <DialogFooter className='flex flex-col md:flex-row gap-4 md:gap-2 items-end justify-end'>

            <Button onClick={ ()=> setEditing( !editing)} variant="text"
            className='text-pink-70' color='transparent'
            >
                    <Typography className="flex items-center gap-2 capitalize" varianl="small">
                        {languaje === 'Esp' ? 'Editar' : 'Edit'}
                        {
                                editing
                                ? <FaTimes/>
                                : <FaEdit/>
                            }
                    </Typography>
                    
                    

            </Button>

            <Button onClick={handlerClose} variant="outlined"
            className='text-pink-700 border-pink-700/80' color='transparent'
            >
                    {languaje === 'Esp' ? 'Salir' : 'Exit'}
            </Button>

        </DialogFooter>
      </Dialog>
    </main>
  )
}

UsersDetail.propTypes = {
  obj: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  handlerOpen: PropTypes.func.isRequired,
}

export default UsersDetail
