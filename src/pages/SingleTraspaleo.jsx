//Importamos los hooks 
import {useState, useEffect} from 'react'
import { useSelector } from 'react-redux';

//Importamos los componentes
import FomularioInterno from '../components/FormTraspaleoInterno';
import FomularioNacional from '../components/FormTraspaleoNacional';
import Boton from '../components/BotonLink';
import Derechos from '../components/Derechos';

//Importamos los componentes de material tailwind
import {
    Tabs,
    TabsHeader,
    TabsBody,
    Tab,
    TabPanel,
  } from "@material-tailwind/react";


const SingleTraspaleo = () => {

    const languaje = useSelector(state => state.languaje);

    //Se declara el state para el contenedor de los formularios
    const [formularios, setFormularios] = useState([
        {
            title: languaje.value === "En" ? 'Internal' : 'Interno',
            value: 'Interno',
            body: <FomularioInterno/>
        },
        {
            title: languaje.value === "En" ? 'National' : 'Nacional',
            value: 'Nacional',
            body: <FomularioNacional export={false}/>
        },
        {
            title: languaje.value === "En" ? 'Export' : 'Exportación',
            value: 'Exportacion',
            body: <FomularioNacional export={true}/>
        }
    ])

    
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

    // Contendor padre
    <div className=' w-full flex flex-col items-center'>
      
        {/* contenedor del boton atrás */}
        <div 
        className={`w-full flex justify-start ${style}`}
        >
            <Boton 
            ruta="/admin/traspaleo"
            etiqueta={languaje.value === 'En' ? 'Back' : 'Atrás'}
            />
        </div>

        {/* Contenedor de los tash */}
        <Tabs value="Interno" 
        className={`w-full mt-10 p-0 ${style}
        `}
        >
            
            {/* Encabezados */}
            <TabsHeader>
                {
                    formularios.map(({title, value})=>(
                        <Tab key={value} value={value}>
                        <div className="flex items-center gap-2">
                        {title}
                        </div>
                    </Tab>
                    ))
                }
            </TabsHeader>

            {/* Cuerpo de tash */}
            <TabsBody
            animate={{
                initial: { y: 250 },
                mount: { y: 0 },
                unmount: { y: 250 },
            }}
            >
            

            {
                formularios.map(({ body, value }) => (
                    <TabPanel key={value} value={value}>
                        {body}
                    </TabPanel>
                ))
            }
            </TabsBody>
        </Tabs>

        <Derechos/>

    </div>
  )
}

export default SingleTraspaleo
