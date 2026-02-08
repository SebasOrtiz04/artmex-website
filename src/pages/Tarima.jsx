// importas hooks de react
import {useState, useEffect} from 'react';
import { useSelector } from 'react-redux';

//Se importan los componentes
import Formulario from '../components/FormTarima';
import Boton from '../components/BotonLink';
import Derechos from '@/components/Derechos';

const Tarima = () => {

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

    // Componente Padre
    <div className={`w-full flex flex-col items-center ${style}`}>
      
      {/* Contenedor del boton */}
      <div className={`w-full flex justify-start `}>

        {/* boton       */}
        <Boton
        ruta="/admin/tarimas"
        etiqueta={ languaje.value === "En" ? "Back" : 'Atras'}
        />
      </div>


      <Formulario/>

      <div className="w-[95%]">
        <Derechos/>
      </div>
    </div>
  )
}

export default Tarima
