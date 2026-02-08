//Seimportan los hooks
import {useState, useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux';

import NoCreate from '@/components/NoCreate';
import NoView from '@/components/NoView';

//importamos los componentes
import PedidosTable from '@/components/PedidosTable';
import Boton from '../components/BotonLink'

export function Pedidos() {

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
    <div className="flex flex-col px-8">

      <div
      className="w-full border-b border-pink-900 mb-5 pb-0"
      >
        <h1
        className="text-pink-900 font-semibold text-2xl"
        >
          {languaje.value === "En" ? "Orders" : "Pedidos"}
        </h1>
      </div>

      {
        login?.permission?.createPedidos
        ? (
          <div className={style}>
            <Boton
            ruta="/admin/pedido"
            etiqueta={languaje.value === "En" ? "Create Order" : "Crear Pedido"}
            />
          </div>
        )
        : ('')
      }

      {
        login?.permission?.seePedidos
        ? (
          <div className={style}>
          <PedidosTable/>

          </div>
        )
        : <NoView/>
      }


    </div>
  );
}

export default Pedidos;