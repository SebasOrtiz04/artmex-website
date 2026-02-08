
import { useInView } from 'react-intersection-observer';

import Derechos from '@/components/Derechos';
import CheckerHeader from '../Checker/CheckerHeader';
import LocationButton from '@/widgets/buttons/LocationButton';
import CheckForm from '../Checker/CheckForm';

const CheckerView = () => {

  const [ref, inView] = useInView({
      triggerOnce: true,
  });


return (
  <section 
    ref={ref} 
    className={`flex min-h-full flex-col items-center gap-4 transition-all duration-1000 justify-start 
      ${ inView ? 'opacity-100 ' : 'opacity-0 translate-y-32'}`
    }
  >

    <CheckerHeader/>
    
    <CheckForm/>

    <LocationButton/>
    <Derechos/>

  </section>

);
}

export default CheckerView
