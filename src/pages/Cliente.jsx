import { useState, useEffect } from 'react'
//Importación de componentes
import Formulario from '../components/FormClients'
import Boton from '../components/BotonLink'
import Derechos from '../components/Derechos'
import styles from '@/helpers/styles'
const Cliente = () => {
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
    <div className={`${styles.formSection} ${style}`}>
      
      <div className={styles.formButton}>
      <Boton
      ruta="/admin/clientes"
      etiqueta="Atras"
      />
      </div>


      <Formulario/>

      <Derechos/>

    </div>
  )
}

export default Cliente
