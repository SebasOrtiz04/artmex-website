//Se importan los hooks de react
import {useState, useEffect} from 'react';
import { useSelector } from 'react-redux';

import NoView from '@/components/NoView';

//se importan los componentes
import TarimasTable from '../components/TarimasTable';
import Boton from '../components/BotonLink';

export function Tarimas() {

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

    //Contenedor padre
    <div className={`flex flex-col ${style}`}>

      {/* Contenedor del titulo */}
      <div
      className="w-full border-b border-pink-900 mb-5 pb-0"
      >
        {/* Titulo */}
        <h1
        className="text-pink-900 font-semibold text-2xl"
        >
          {languaje.value === "En" ? 'Parquet' : 'Entarimado'} 
        </h1>
      </div>

      <div className='flex gap-4'>
        {
          login?.permission?.createTarimas
          ? (
            <Boton
            ruta="/admin/tarima"
            etiqueta={languaje.value === "En" ? 'Create Pallet' : 'Crear Tarima'} 
            />
          )
          : ('')
        }
        {
          login?.permission?.uncreateTarimas
          ? (
            <Boton
            ruta="/admin/desentarimar"
            etiqueta={languaje.value === "En" ? 'Unravel' : 'Desentarimar'} 
            />
          )
          : (""
          )
        }


      </div>

      {
        login?.permission?.seeTarimas
        ? <TarimasTable/>
        : <NoView/>
      }

      
    </div>
  );
}

export default Tarimas;