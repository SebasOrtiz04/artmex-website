import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import NoCreate from '@/components/NoCreate';
import NoView from '@/components/NoView';
import LotesTable from '../components/StoresTable'
import Boton from '../components/BotonLink'

export function Almacenes() {

  const login = useSelector(state => state.login);
  const languaje = useSelector(state => state.languaje);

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
          {languaje.value === 'En' ? 'Stores' : 'Almacenes'}
        </h1>
      </div>

      {
        login?.permission?.createStore
        ? (
          <Boton
          ruta="/admin/almacen"
          etiqueta={languaje.value === 'En' ? 'New Stores' : 'Nuevo Almacén'}
          />
        )

        : ('')
      }

      {
        login?.permission?.seeStore
        ? <LotesTable/>
        : <NoView/>
      }

      
    </div>
  );
}

export default Almacenes;
