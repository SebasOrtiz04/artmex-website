import { useState, useEffect } from 'react';
import Table from '../components/Artisans/ArtisansTable'
import Boton from '../components/BotonLink'
import { useSelector } from 'react-redux';

import NoView from '@/components/NoView';

export function Artesanos() {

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
          { languaje.value === "En" ? "Artisans" : "Artesanos"}
        </h1>
      </div>

      {
        login?.permission?.createArtisans
        ?(
          <Boton
          ruta="/admin/artesano"
          etiqueta={ languaje.value === "En" ? "New Artisan" : "Nuevo Artesano"}
          />
        )
        : ('')
      }

      {
        login?.permission?.seeArtisans
        ? <Table/>
        : <NoView/>
      }
      
    </div>
  );
}

export default Artesanos;
