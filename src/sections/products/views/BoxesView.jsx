//Seimportan los hooks
import {useState, useEffect} from 'react';
import { useSelector } from 'react-redux';

//importamos los componentes
import BoxesTable from '../../../components/Products/BoxesTable'
import Boton from '../../../components/BotonLink'

import NoView from '@/components/NoView';
export function BoxesView() {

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
    <div className="flex flex-col">

      <div className="w-full border-b border-pink-900 mb-5 pb-0">
        <h1 className="text-pink-900 font-semibold text-2xl">
          {languaje.value === "En" ? "Packing" : "Empaque"}
        </h1>
      </div>

      {
        login?.permission?.createBoxes
        && (
          <div className={style}>
            <Boton ruta="/admin/caja" etiqueta="Crear Caja"/>
          </div>
        )
      }

      {
        login?.permission?.seeBoxes
        ? (
          <div className={style}>
            <BoxesTable/>
          </div>
        )
        : <NoView/>
      }

    </div>
  );
}

export default BoxesView;