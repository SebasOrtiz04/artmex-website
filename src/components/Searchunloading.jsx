import {useState, useEffect} from 'react'
import {useSelector, useDispatch} from 'react-redux'
import { handlerEnter } from '@/helpers/helpersForm';

import { getAllTransits } from '@/redux/actions/traspaleos/traspaleosActions';
import {
    Input,
    Dialog,
    DialogBody,
    DialogHeader,
    DialogFooter,
    Button
} from '@material-tailwind/react';

//Importación de los componentes
import FormDescargas from './FormDescargas';

const Searchunloading = () => {

    const dispatch = useDispatch();

    const [open, setOpen] = useState(false);
    const [alertMsg, setAlertMsg] = useState('');
    const handleOpen = () => setOpen(!open);
    const transitos = useSelector( state => state.allTransits);

    const [selectedCarga, setSelectedCarga] = useState({});

    useEffect(()=>{
      dispatch(getAllTransits({}));
    },[])

//LÓGICA PARA FILTRAR ETIQUETAS......................................
  const [inputToFind, setInputToFind] = useState('');
    
  const acronimos = useSelector(state => state.acronimos);

  //Manejador de filtrado de acrónimos
  const handleFilterLabels = () =>{
    let count = 0;

    acronimos.forEach(({acronimo})=>{
      
      const regex = new RegExp(`\\b${acronimo}\\d+\\b`, 'i');
      
      const isThisLabel = regex.test(inputToFind)
      
      let digitsRegex;
      let digitsMatch ;
        if(isThisLabel){
          count++
          switch(acronimo){
            case 'BOX':
            setAlertMsg(`Esta etiqueta pertenece a una caja`)
            handleOpen()

            return;
            case 'TAR':
              setAlertMsg(`Esta etiqueta pertenece a una tarima`)
              handleOpen()
            return;
            case 'EMB':

              digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
              digitsMatch = inputToFind.match(digitsRegex);
              const digitInt = isNaN(digitsMatch[1]) ? 0 : parseInt(digitsMatch[1]);

              let transitIndex = -1;
              
              transitos.forEach(({id},key)=>{
                if(digitInt === id) transitIndex = key;
              })

              if(transitIndex === -1 ){
                setAlertMsg(`Carga no válida para descarga`);
                handleOpen();
                return;
              }

              if(transitos[transitIndex].ExportId === null){
                setAlertMsg(`Esta carga no tiene un costo  de exportación asignado`);
                handleOpen();
                return;
              }

                console.log(transitos[transitIndex]);
                setSelectedCarga(transitos[transitIndex]);
                handlerOpenDescarga();


              
            return;
            case 'STO':
              setAlertMsg(`Esta etiqueta pertenece a un Almacén`)
              handleOpen()
            return;
            case 'SST':
              setAlertMsg(`Esta etiqueta pertenece a un Sub Almacen`)
              handleOpen()
            return;
          }
        }

    })

    if(count === 0){
      setAlertMsg(`Etiqueta o código incorrecto`)
      handleOpen()
    }

    setInputToFind('')
    
  }
//TERMINA LÓGICA PARA FILTRAR ETIQUETAS.................................................

//INICIA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................

    //Se crea un estado para abriri el cuadro de dialogo
    const [openDescarga, setopenDescarga] = useState(false);

    //Se crea el manejador para abrir el formulario del chofer
    const handlerOpenDescarga = () => setopenDescarga(!openDescarga)

    //Al cerrarce el dialogo de choferes se actualizan los choferes
    useEffect(()=>{
        // if(!openDescarga)dispatch(allTrailers())
    },[openDescarga])

//TERMINA LA LÓGICA PARA MOSTRAR EL DIALOGO DE CREACIÓN DE LA DESCARGA.................................
  return (
    <section className="sm:w-2/3 md:w-1/2 lg:w-1/3 xl:w-1/4">

        {/* formulario de descarga */}
        <FormDescargas open={openDescarga} handlerOpen={handlerOpenDescarga} carga={selectedCarga}/>
        
        <Input label="Escanné el Qr de la carga"
        size='lg' onChange={e => setInputToFind(e.target.value)}
        onKeyDown={ e => handlerEnter(e,handleFilterLabels)} value={inputToFind}
        />
        {/* Dialogo */}
        <Dialog open={open} size="lg">

          {/* Encabezado del dialogo */}
          <DialogHeader className='text-md'>
            Buscando Etiqueta
          </DialogHeader>

          {/* Cuerpo del dialogo */}
          <DialogBody divider className='flex items-center justify-center
          text-indigo-900 text-xl font-medium py-10 px-5 text-center' 
          >
            {alertMsg}
          </DialogBody>

          {/* Footer del dialogo */}
          <DialogFooter>

            <Button onClick={handleOpen}
            className="mt-6 bg-indigo-900 text-indigo-50 
            hover:bg-pink-900 hover:text-pink-50
            transition-all duration-300"
            >
            
              <span>
                ¡Entendido!
              </span>

            </Button>

          </DialogFooter>
        </Dialog>
    </section>
  )
}

export default Searchunloading
