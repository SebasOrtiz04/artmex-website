//Importación de los hooks
import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux'

import FormEtiqueta from './FormEtiquetas';

//Importación de material tailwind
import {
    Card,
    CardHeader,
    CardBody,
    Typography,
    Accordion,
    AccordionHeader,
    AccordionBody,
  } from "@material-tailwind/react";

const InfoLabels = () => {

  //COMIENZA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------
    //Se declara un state para setear animación
    const [getIn, setGetIn] = useState(false);

    //Se setea la animación al renderizarse
    useEffect(()=>{
        setTimeout(() => {
            setGetIn(true)
        }, 150);
    },[]);

    // Se declara el estilo de entrada
    const style = `opacity-0 transition-all duration-1000 ease-in-out ${getIn ? 'opacity-100 ' : 'opacity-0 translate-y-32'}`;

  //TERMINA LÓGICA PARA LA ENTRADA CON ANIMACIÓN----------------------------


  
    const [open, setOpen] = useState(1);
   
    const handleOpen = (value) => {
      setOpen(open === value ? 0 : value);
    };

    const acronimos = useSelector(state => state.acronimos)

  return (

    // Componente padre
    <div className='w-full m-10 flex flex-col-reverse items-center lg:items-start lg:flex-row justify-evenly gap-14 '>

        {/* Card de información */}
        <Card
        shadow={false}
        className={`relative grid h-[40rem] w-full max-w-[28rem] items-end justify-center overflow-hidden text-center
        ${style}`}
        >

        
            <CardHeader
            floated={false}
            shadow={false}
            color="transparent"
            className="absolute inset-0 m-0 h-full w-full rounded-none bg-[url('../img/calaveras.jpg')] bg-cover bg-center"
            >
                <div className="to-bg-black-10 absolute inset-0 h-full w-full bg-gradient-to-t from-black/95 via-black/70" />
            </CardHeader>


      <CardBody className="relative py-14 px-6 md:px-12 flex flex-col items-center gap-10">
        <img src="../img/qr.jpg" alt="Código Qr" className=" w-8/12" />
        <Typography
          variant="h2"
          color="white"
          className="mb-6 font-medium leading-[1.5] text-xl"
        >
          ¿Qué debo de saber acerca de las etiquetas?
        </Typography>
        <Typography variant="h5" className="mb-4 text-gray-400">
            Art•Mex Imports Corp
        </Typography>

      </CardBody>
    </Card>
    <Card className='h-max'>
        <CardBody>
        <Accordion open={open === 1}>
            <AccordionHeader onClick={() => handleOpen(1)}
            className='text-pink-900'
            >
                Reimprimir
            </AccordionHeader>

            <AccordionBody>

              <FormEtiqueta/>

            </AccordionBody>
      </Accordion>
      <Accordion open={open === 2}>
        <AccordionHeader onClick={() => handleOpen(2)}
        className='text-pink-900'
        >
            Tabla de Acrónimos
        </AccordionHeader>
        <AccordionBody>
        <ul>
                    <li className=' text-2xl flex text-indigo-900'>
                        <h6 className='font-bold'>Acrónimo:</h6>
                        Descripción
                    </li>
                    {
                        acronimos.map(({acronimo, descripcion},key)=>(
                            <li className=' text-2xl flex text-gray-700 my-2 gap-2'>
                                <span className='font-black'>{acronimo}</span>
                                {descripcion}
                            </li>
                        ))
                    }
                </ul>
          
        </AccordionBody>
      </Accordion>
      <Accordion open={open === 3}>
        <AccordionHeader onClick={() => handleOpen(3)}
        className='text-pink-900'
        >
          ¿Que significan las letras y números en el Qr?
        </AccordionHeader>
        <AccordionBody
        
        >
          <Typography varian="small" className="flex flex-col items-left">

            El Código Qr es un identificador único Para cajas, tarimas, embarques y álmacenes, gracias a ellos podrás tener acceso a la información relacionada con este producto
            <br/>
          </Typography>
        </AccordionBody>
      </Accordion>
        </CardBody>
    </Card>

    </div>
  )
}

export default InfoLabels
