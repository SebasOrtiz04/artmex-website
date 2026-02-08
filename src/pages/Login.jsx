import Formulario from '../components/FormularioLogin'
import Derechos from '../components/Derechos'
import { useInView } from 'react-intersection-observer';
const Login = () => {



  const [ref, inView] = useInView({
    triggerOnce: true,
  });

  return (
    <div 
    className='flex flex-col items-center justify-center h-screen w-full'
    >
      <div
      className="absolute top-0 w-full h-full bg-cover"
      style={{
        backgroundImage:
          'url("../img/newHero.jpg")'
      }}>

        
        <div
        className="bg-gradient-to-r from-indigo-900 to-pink-900 
        opacity-60 absolute top-0 w-full h-full bg-center bg-cover"
        /> 
        <div className="fixed flex items-center justify-center z-20 bottom-0 w-full bg-[rgba(255,255,255,.4)]">
          <Derechos/>
        </div>
      </div>
      <div ref={ref} className={`w-[95%] sm:w-[70%] transition-all duration-500
      md:w-[60%] lg:w-[45%] xl:w-[30%] ${ inView ? 'opacity-100 ' : 'opacity-0 translate-y-32'} `}
      >
        <Formulario/>
      </div>
      

    </div>
  )
}

export default Login
