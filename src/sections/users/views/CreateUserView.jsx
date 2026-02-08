import { useState, useEffect } from 'react'
//Se importan los componentes
import Boton from '@/components/BotonLink'
import Derechos from '@/components/Derechos'
import FormWorker from '@/components/Users/FormWorker';

const CreateUserView = () => {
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
    <div className={`w-full flex flex-col items-center ${style}`}>
      
      <div className="w-full px-4 lg:pl-10 flex justify-start">
      <Boton
      ruta="/admin/usuarios"
      etiqueta="Atras"
      />
      </div>

      <FormWorker/>
      <div className="w-full">
        <Derechos />
      </div>

    </div>
  )
}

export default CreateUserView
