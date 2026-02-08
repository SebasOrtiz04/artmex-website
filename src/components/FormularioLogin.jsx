import { actionTypes } from '@/redux/constants/action-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logIn } from '../redux/actions/users/userActions';


// Importaciones de material-tailwind
import {
  Button,
  Card,
  Input,
  Spinner,
  Typography
} from "@material-tailwind/react";

import {
  FaEyeSlash,
  FaRegEye
} from "react-icons/fa";

import { handlerEnter } from '@/helpers/helpersForm';

export default function FormularioLogin() {

  const [credenciales, setCredenciales] = useState({
    "userName": "",
    "password": ""
  });

  const [alerta, setAlerta] = useState(<div></div>)
  const [enviado, setEnviado] = useState(false);

  const status = useSelector(state => state.status);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  let handleInput = e => {

    let formConstruct = {
      ...credenciales,
      [e.target.name]: e.target.value
    }

    setCredenciales(formConstruct)
  }

  const [loader, setLoader] = useState("")

  const loading = useSelector(state => state.loading)

  useEffect(() => {
    loading ? setLoader(<Spinner color="indigo" className="w-4 h-4" />) : setLoader("Iniciar Sesión");
  }, [loading]);




  const validacion = () => {

    if (Object.values(credenciales).includes(""))
      setAlerta(
        <Typography className="mt-2" variant="paragraph" color="red">
          Todos los campos son obligatorios
        </Typography>
      )
    else {
      setAlerta(<div></div>);
      dispatch(logIn(credenciales));
      setEnviado(true);
    }
  }

  useEffect(() => {

    if (enviado && status >= 200 && status <= 300) {

      setAlerta(
        <Typography variant="paragraph" color="green">
          Inicio de sesión correcto.
        </Typography>
      );
      setEnviado(false);
      navigate('/admin'); // Redirección a la ruta '/admin/welcome';

      dispatch({ type: actionTypes.SET_STATUS, payload: 0 });

    } else if (enviado && status >= 400 && status <= 500) {
      setAlerta(
        <Typography color="red">
          Usuario o contraseña incorrecta
        </Typography>
      );
      setEnviado(false);
      dispatch({ type: actionTypes.SET_STATUS, payload: 0 });
    }
  }, [enviado, status]);


  const [viewPass, setViewPass] = useState(false);

  const handlerView = () => setViewPass(!viewPass);
  // Obtener referencia al elemento del campo de contraseña
  const [passwordInput, setPasswordInput] = useState(null);

  useEffect(() => {
    setPasswordInput(document.getElementById('password'));
  }, []);

  // Resto del código del componente ...

  const isPasswordAutocompleted = () => {
    // Manejar el caso en que el elemento aún no está disponible
    if (!passwordInput) {
      return false;
    }
    return passwordInput.autocomplete === 'current-password';
  };

  return (

    <Card className="gray-50 px-5 py-10 flex flex-col itemes-center justify-evenly" shadow={true}>
      <Typography variant="h4" className="text-pink-700">
        Art•Mex Imports Corp
      </Typography>

      <Typography color="gray" className="mt-1 text-indigo-900 font-normal">
        Inicio de sesión
      </Typography>

      <div className="my-2 border-y-gray-300 border-y py-5">
        <form className="mb-6 flex flex-col gap-2 w-full">
          <Input
            size="lg"
            label="Usuario"
            name="userName"
            value={credenciales.userName}
            className='mb-2'
            onChange={e => handleInput(e)}
            color="indigo"
            onKeyDown={e => handlerEnter(e, validacion)}
            autoComplete="userName"
          />

          <Input
            type={viewPass ? "text" : "password"}
            size="lg"
            label="Contraseña"
            name="password"
            value={credenciales.password}
            onChange={e => handleInput(e)}
            className="w-1/2"
            onKeyDown={e => handlerEnter(e, validacion)}
            color="indigo"
            icon={
              <Button
                variant="text"
                className="p-0 px-2 text-xl text-gray-500/50"
                onClick={handlerView}
                disabled={isPasswordAutocompleted()} // Deshabilitar el botón si la contraseña está siendo autocompletada
              >
                {!viewPass ? <FaEyeSlash /> : <FaRegEye />}
              </Button>
            }
            autoComplete="current-password" // Agregar el atributo autocomplete aquí
          />
        </form>

        <Button
          className="mt-6 bg-indigo-900 text-indigo-50 
                  hover:bg-pink-900 hover:text-pink-50
                  transition-all duration-300 flex items-center justify-center"
          fullWidth disabled={loading}
          onClick={validacion}
        >
          {loader}
        </Button>

        <div className="w-full h-8 mt-2">
          {alerta}
        </div>

      </div>
    </Card>

  );
}
