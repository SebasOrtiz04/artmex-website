//Seimportan los hooks
import {useState, useEffect} from 'react';

//Se importan los componentes
import CardLabels from '../components/InfoLabels';
import Boton from '../components/BotonLink'
import FormEtiqueta from '@/components/FormEtiquetas';

export function Labels() {

  //COMIENZA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------
    //Se declara un state para setear animación
    const [getIn, setGetIn] = useState(false);

    //Se setea la animación al renderizarse
    useEffect(()=>{
        setGetIn(true);
    },[]);

    // Se declara el estilo de entrada
    const style = `opacity-0 transition-all duration-1000 ease-in-out ${getIn ? 'opacity-100 ' : 'opacity-0 translate-y-32'}`

  //TERMINA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------
  
  return (
    <div className="flex flex-col px-8 items-center w-full">

      <div
      className="w-full border-b border-pink-900 mb-5 pb-0"
      >
        <h1
        className="text-pink-900 font-semibold text-2xl"
        >
          Etiquetas
        </h1>
      </div>

      <div className={`w-full ${style}`}>
        {/* <Boton
        ruta="/admin/cliente"
        etiqueta="Reimpresión"
        /> */}
      </div>


      <CardLabels/>
    </div>
  );
}

export default Labels;