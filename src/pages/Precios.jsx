import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import NoCreate from '@/components/NoCreate';
import NoView from '@/components/NoView';
import PreciosTable from '../components/PreciosTable'
import Form from '../components/FormPrecio';

export function Precios() {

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
          Precios
        </h1>
      </div>

      {
        login?.permission?.createPrices
        ? <Form/>
        : ('')
      }

      {
        login?.permission?.seePrices
        ? <PreciosTable/>
        : <NoView/>
      }
  
    </div>
  );
}

export default Precios;