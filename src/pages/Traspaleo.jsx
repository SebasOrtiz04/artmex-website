import {useEffect, useState} from 'react';
import { useSelector } from 'react-redux';
import NoView from '@/components/NoView';
import TraspaleoTable from '../components/TraspaleosTable'
import Boton from '../components/BotonLink'

export function Traspaleo() {

  const login = useSelector(state => state.login);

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
          Cargas realizadas
        </h1>
      </div>

      {
        login?.permission?.createCharges
        ? (
          <Boton
          ruta="/admin/singletraspaleo"
          etiqueta="Transferir"
          />
        )
        : ('')
      }

      {
        login?.permission?.seeCharges
        ? <TraspaleoTable/>
        : <NoView/>
      }
      
    </div>
  );
}

export default Traspaleo;