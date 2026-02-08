//Seimportan los hooks
import {useState, useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux';

import NoView from '@/components/NoView';
import FormPagos from '@/components/FormPagos';

//importamos los componentes
import PaysTable from '../components/PaysTable'

export function Pagos() {

  const login = useSelector(state => state.login);
  const languaje = useSelector(state => state.languaje)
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
    <div className="flex flex-col px-8">

      <div
      className="w-full border-b border-pink-900 mb-5 pb-0"
      >
        <h1
        className="text-pink-900 font-semibold text-2xl"
        >
          {
          languaje.value === 'En'
          
          ?
          
          'Payments'
          
          :
          
          'Pagos'
          }
        </h1>
      </div>

      {
        login?.permission?.createPays
        ? (
            <FormPagos/>           
        )
        : ('')
      }

      {
        login?.permission?.createPays
        ? (
            <div className={style}>
            <PaysTable/>
            </div>
        )
        : <NoView/>
      }

      
    </div>
  );
}

export default Pagos;