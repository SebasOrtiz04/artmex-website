import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import NoView from '@/components/NoView';
import ReturnsTable from '../components/ReturnsTable'
import Boton from '../components/BotonLink'

export function Devoluciones() {

const login = useSelector(state => state.login)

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
  return (
    <div className={`flex flex-col ${style}`}>

      <div
      className="w-full border-b border-pink-900 mb-5 pb-0"
      >
        <h1
        className="text-pink-900 font-semibold text-2xl"
        >
          Devoluciones
        </h1>
      </div>

      {
        login?.permission?.createReturns
        ? (
          <Boton
          ruta="/admin/devolucion"
          etiqueta="Nueva Devolución"
          />
        )
        : ('')
      }

      {
        login?.permission?.seeReturns
        ? <ReturnsTable/>
        : <NoView/>
      }

      
    </div>
  );
}

export default Devoluciones;
