import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import NoView from '@/components/NoView';
import SalesTable from '../components/SalesTable'
import Boton from '../components/BotonLink'

export function Sales() {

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
          {languaje.value === 'En' ? 'Sales' : 'Ventas'}
        </h1>
      </div>

      {
        login?.permission?.createSales
        ? (
          <Boton
          ruta="/admin/venta"
          etiqueta={languaje.value === 'En' ? 'Sale' : 'Venta'}
          />
        )
        : ('')
      }

      {
        login?.permission?.seeSales
        ? <SalesTable/>
        : <NoView/>
      }

      
    </div>
  );
}

export default Sales;