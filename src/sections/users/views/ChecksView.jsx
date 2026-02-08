import Boton from '@/components/BotonLink';
import ChecksFilter from '@/components/Users/ChecksFilter';
import ChecksTable from '@/components/Users/ChecksTable';
import MissingClocksList from '@/components/Users/MissingClocksList';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

export function ChecksView() {

  const login = useSelector(state => state.login);
  const languaje = useSelector(state => state.languaje)

  //COMIENZA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------

  //Se declara un state para setear animación
  const [getIn, setGetIn] = useState(false);

  //Se setea la animación al renderizarse
  useEffect(() => {
    setGetIn(true);
  }, []);

  // Se declara el estilo de entrada
  const style = `opacity-0 transition-all duration-700 ease-in-out ${getIn ? 'opacity-100 ' : 'opacity-0 translate-y-32'}`

  //TERMINA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------

  return (
    <div className={`flex flex-col ${style}`}>

      <div className="w-full border-b border-pink-900 mb-5 pb-0">
        <h1 className="text-pink-900 font-semibold text-2xl">
          {languaje.value === "En" ? "Registration Assistance" : "Registro Asistencia"}
        </h1>
      </div>

      <div className="mb-10">
        <Boton
          ruta="/admin/checador"
          etiqueta={languaje.value === "En" ? "Back" : "Atras"}
        />
      </div>


      {login?.permission?.editUsers && <MissingClocksList />}

      <ChecksFilter />

      <ChecksTable />


    </div>
  );
}

export default ChecksView;