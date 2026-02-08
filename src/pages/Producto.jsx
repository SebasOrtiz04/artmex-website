//IMportación de componentes
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import Formulario from '../components/Products/FormularioProductos'
import Boton from '../components/BotonLink'
import Derechos from '../components/Derechos'


const Producto = () => {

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
    <div className={`w-full flex flex-col items-center gap-10 ${style}`}>
      
      <div className="w-full flex justify-start">
      <Boton
      ruta="/admin/productos"
      etiqueta={languaje.value === "En" ? "Back" : "Atrás"}
      />
      </div>


      <Formulario/>
      <div className="w-10/12">
        <Derechos/>
      </div>
    </div>
  )
}

export default Producto;
