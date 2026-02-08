// importas hooks de react
import {useState, useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actionTypes } from '@/redux/constants/action-types';

//Se importan los componentes
import Formulario from '../components/FormDesentarimar';
import Boton from '../components/BotonLink';
import Derechos from '@/components/Derechos';
const Desentarimar = () => {


  const dispatch = useDispatch()

//COMIENZA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------

  //Se declara un state para setear animación
  const [getIn, setGetIn] = useState(false);

  //Se setea la animación al renderizarse
  useEffect(()=>{
      setGetIn(true);
  },[]);

  // Se declara el estilo de entrada
  const style = `opacity-0 transition-all duration-700 ease-in-out ${getIn ? 'opacity-100 ' : 'opacity-0 translate-y-32'}`

//TERMINA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------

const handlerReset = () =>{

  dispatch({
    type: actionTypes.FIND_TARIMA,
    payload: {},
  })
}

  return (

    // Componente Padre
    <div className={`w-full flex flex-col items-center ${style}`}>
      
      {/* Contenedor del boton */}

        <div onClick={handlerReset} className={`w-full flex justify-start `}>
        {/* boton       */}
        <Boton
        ruta="/admin/tarimas"
        etiqueta="Atras"
        />

      </div>

      <Formulario/>

      <div className="w-[95%]">
        <Derechos/>
      </div>
    </div>
  )
}

export default Desentarimar
