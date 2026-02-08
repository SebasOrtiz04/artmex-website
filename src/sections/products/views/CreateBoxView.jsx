//importamos los hooks
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

//Importamos los componentes
import Boton from '@/components/BotonLink'
import Derechos from '@/components/Derechos'
import Formulario from '@/sections/products/box/FormBox'

const CreateBoxView = () => {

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
    <div className=' w-full flex flex-col items-center gap-10'>
      
      <div className={`w-full flex justify-start ${style}`}>
        <Boton
          ruta="/admin/empaque"
          etiqueta={languaje.value === 'En' ? 'Back' : 'Atras'}
        />
      </div>
      
      <Formulario/>
     
      <Derechos/>

    </div>
  )
}

export default CreateBoxView
