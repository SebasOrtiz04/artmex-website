//Importaciones de los hooks
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

//Importaciones de los componentes

//Importaciones de las actioncreates
import { actionTypes } from '@/redux/constants/action-types';
import { getAllStores } from '../redux/actions/stores/storesActions';
import { clearTarima, findTarima, uncreateTarima } from '../redux/actions/tarimas/tarimasActions';

import { handlerEnter, handlerReplace, testNumber } from '@/helpers/helpersForm';
// Importaciones de material-taildwind
import {
  Button,
  Card,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  Input,
  Spinner,
  Typography
} from "@material-tailwind/react";

import 'react-day-picker/dist/style.css';
import ReactSelect from './Helpers/ReactSelect';

export default function FormDesentarimar() {

  const dispatch = useDispatch();
  const login = useSelector(state => state.login);
  const stores = useSelector(state => state.allStores);
  const tarimaId = useSelector(state => state.tarimaById);
  const date = new Date();

  const [tarima, setTarima] = useState({
    "date": date,
    "depositId": "",
    "userId": login.id,
    "boxes": [],
    "boxesAmmount": 0,
  })


  const [renderBoxes, setRenderBoxes] = useState([]);

  const [validated, setValidated] = useState({ "depositId": false })

  const [ready, setReady] = useState(false);

  useEffect(() => {

    const newArray = [...tarima.boxes].reverse();;

    setRenderBoxes(newArray)

    let newConfig = { ...validated };

    if (tarima.depositId !== "")
      newConfig.depositId = testNumber(tarima.depositId)
    else
      newConfig.depositId = false

    setValidated(newConfig);

    if (tarima.boxesAmmount !== tarima.boxes.length) {

      const newConfig = handlerReplace(tarima, "boxesAmmount", tarima.boxes.length)

      setTarima(newConfig);
    }

  }, [tarima])

  useEffect(() => {
    const caracteristicasReady = !Object.values(validated).includes(false);

    setReady(tarima.boxes.length !== 0 ? caracteristicasReady : false);

  }, [validated])

  const [alerta, setAlerta] = useState(<div></div>);

  const status = useSelector(state => state.status);
  const [enviado, setEnviado] = useState(false);
  const [loader, setLoader] = useState("");

  const loading = useSelector(state => state.loading)

  useEffect(() => {

    loading ? setLoader(<Spinner />) : setLoader("Desentarimar");

  }, [loading]);

  const navigate = useNavigate();

  const validacion = e => {
    e.preventDefault();

    setAlerta(<div></div>);
    dispatch(uncreateTarima(tarima));
    setEnviado(true);

  };

  useEffect(() => {

    console.log(`enviado: ${enviado}, status: ${status}`)


    if (enviado && status) {

      if (status >= 200 && status <= 299) {
        setAlerta(
          <Typography variant="paragraph" color="green">
            La tarima se ha desentarimado exitosamente.
          </Typography>
        );

        setSelectedTarima({})

        dispatch({ type: actionTypes.FIND_TARIMA, payload: {} });

        setTimeout(() => {
          navigate('/admin/tarimas');
        }, 1000)

        setEnviado(false);

      } else if (enviado && status) {
        setAlerta(
          <Typography variant="paragraph" color="red">
            Ha ocurrido un error al desentarimar la tarima.
          </Typography>
        );

        setEnviado(false);

      }

      dispatch({ type: actionTypes.SET_STATUS, payload: 0 });

    }


  }, [enviado, status]);

  const handleAddBox = (id => {

    if (!tarima.boxes.find(box => box === id)) {
      // Creamos una copia del array original y agregamos un nuevo elemento
      const nuevoArray = [...tarima.boxes, id];

      // Creamos una nueva copia del objeto de estado y actualizamos el array dentro de él
      const nuevoObjeto = { ...tarima, boxes: nuevoArray };

      // Actualizamos el estado con el nuevo objeto que contiene el nuevo array
      setTarima(nuevoObjeto);

    } else {
      setAlertMsg(`BOX${id} ya se ha escaneado`)
      handleOpen()
    }

  })


  const [open, setOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState('');
  const handleOpen = () => setOpen(!open);
  const [inputToFind, setInputToFind] = useState('')
  const acronimos = useSelector(state => state.acronimos);

  const [tarimaToFind, setTarimaToFind] = useState('');
  const [filterTarima, setFilterTarima] = useState({});

  const [selectedTarima, setSelectedTarima] = useState({});

  useEffect(() => {
    dispatch(getAllStores());
    dispatch(clearTarima());
    dispatch({
      type: actionTypes.FIND_TARIMA,
      payload: {},
    });
    setSelectedTarima({})
  }, [])

  useEffect(() => {

    if (filterTarima.tarimaId) {
      dispatch(findTarima(filterTarima.tarimaId));
      setFilterTarima({});
    }

  }, [filterTarima])

  useEffect(() => {
    console.log(tarimaId);

    if (tarimaId.tarima) {
      if (tarimaId.message === "La tarima no existe") {
        setAlertMsg(`Tarima no encontrada`)
        handleOpen()
      }

      if (tarimaId.tarima.SubstoreId && tarimaId.tarima.SubstoreId !== tarima.depositId && tarima.depositId) {
        setAlertMsg(`Tarima no encontrada en el Sub-Almacén elegido`)
        handleOpen()
      } else if (!tarimaId.message) {
        setSelectedTarima(tarimaId.tarima);
      }
    }

  }, [tarimaId])

  useEffect(() => {
    console.log(selectedTarima)
  }, [selectedTarima])

  //Manejador de filtrado de acrónimos
  const handleFilterLabelsTar = () => {
    let count = 0;

    acronimos.forEach(({ acronimo }) => {

      const regex = new RegExp(`\\b${acronimo}\\d+\\b`, 'i');

      const isThisLabel = regex.test(tarimaToFind)

      let digitsRegex;
      let digitsMatch;
      if (isThisLabel) {
        count++
        switch (acronimo) {
          case 'BOX':
            setAlertMsg(`Etiquieta perteneciente a una caja`)
            handleOpen()
            return;
          case 'TAR':
            digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
            digitsMatch = tarimaToFind.match(digitsRegex);

            if (digitsMatch) {
              const digits = digitsMatch[1];

              setFilterTarima({
                "tarimaId": digits
              })
            }

            return;
          case 'EMB':
            setAlertMsg(`Etiquieta perteneciente a un embarque`)
            handleOpen()
            return;
          case 'STO':
            setAlertMsg(`Etiquieta perteneciente a un Almacén`)
            handleOpen()
            return;
          case 'SST':
            setAlertMsg(`Etiquieta perteneciente a una Sub-Almacén`)
            handleOpen()
            return;
        }
      }

    })

    if (count === 0) {
      setAlertMsg(`Etiqueta o código incorrecto`)
      handleOpen()
    }

    setTarimaToFind('')

  }

  //Manejador de filtrado de acrónimos
  const handleFilterLabels = () => {
    let count = 0;

    acronimos.forEach(({ acronimo }) => {

      const regex = new RegExp(`\\b${acronimo}\\d+\\b`, 'i');

      const isThisLabel = regex.test(inputToFind)

      let digitsRegex;
      let digitsMatch;
      if (isThisLabel) {
        count++
        switch (acronimo) {
          case 'BOX':
            digitsRegex = new RegExp(`\\b${acronimo}(\\d+)\\b`, 'i');
            digitsMatch = inputToFind.match(digitsRegex);

            if (digitsMatch) {

              const digits = digitsMatch[1];

              let foundedId = -1

              selectedTarima.Boxes.forEach(({ id }) => {

                if (id === parseInt(digits))
                  foundedId = id;

              })

              if (foundedId === -1) {
                setAlertMsg(`Box${digits} no se encuentra en TAR${selectedTarima.id}`)
                handleOpen()
              } else {
                handleAddBox(foundedId);
              }

            }

            return;
          case 'TAR':
            setAlertMsg(`No puedes Agregar una Tarima a otra Tarima`)
            handleOpen()
            return;
          case 'EMB':
            setAlertMsg(`No puedes Agregar un Embarque a una Tarima`)
            handleOpen()
            return;
          case 'STO':
            setAlertMsg(`No puedes Agregar un Almacén a una Tarima`)
            handleOpen()
            return;
          case 'SST':
            setAlertMsg(`No puedes Agregar un Sub-Almacén a una Tarima`)
            handleOpen()
            return;
        }
      }

    })

    if (count === 0) {
      setAlertMsg(`Etiqueta o código incorrecto`)
      handleOpen()
    }

    setInputToFind('')

  }

  return (
    <div className="w-full">
      <div className="z-20">

      </div>

      <div className=" 
        flex justify-center items-center w-full"
      >

        <Card className="gray-50 px-5 py-5 w-full lg:w-10/12 mt-10 " shadow={true}>
          <Typography variant="h4" className="text-pink-700">
            Art•Mex Imports Corp
          </Typography>

          <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
            Desentarimar
          </Typography>

          <div className="my-2 border-y-gray-300 border-y py-3">

            <section
              className=" mb-2 w-full "

            >

              <div className="mb-4 w-full flex flex-col gap-6">

                <fieldset>
                  <legend className="text-indigo-900 w-full mb-4">
                    Ubicación
                  </legend>

                  <div
                    className="flex flex-col items-center sm:flex-row justify-center gap-2 lg:justify-start sm:items-baseline lg:gap-10"
                  >
                    <div className="flex w-full sm:w-1/2 lg:w-2/5 mb-5 justify-betwen flex-col items-center gap-4">

                      <ReactSelect
                        options={stores.map((el, index) => ({ ...el, key: index }))}
                        optionValue='key'
                        placeholder={{
                          en: 'Warehouse',
                          es: 'Almacén'
                        }}
                        form={tarima}
                        setForm={setTarima}
                        target='storeId'
                        success={validated.substoreId}
                      />

                    </div>

                    <div className="flex w-full sm:w-1/2 lg:w-2/5 mb-5 justify-betwen flex-col items-center ">

                      <ReactSelect
                        options={typeof tarima.storeId === 'number' ? stores[parseInt(tarima.storeId)].Substores : []}
                        placeholder={{
                          en: 'Room',
                          es: 'Sub-Almacen'
                        }}
                        form={tarima}
                        setForm={setTarima}
                        target='depositId'
                        error={!validated.depositId}
                        success={validated.depositId}
                      />

                      {
                        !validated.depositId &&
                        <Typography color="red" variant="small" className="w-full text-left">
                          El Sub-Almacén es obligatorio
                        </Typography>
                      }
                    </div>
                  </div>
                </fieldset>

                <fieldset>

                  <legend className="text-indigo-900 w-full mb-4">
                    Tarima
                  </legend>

                  <div className="flex w-full justify-left flex-wrap items-center gap-4 overflow-hidden">
                    <div className="flex w-full sm:w-1/2 lg:w-2/5 justify-betwen pt-2 flex-col items-center gap-4">
                      <Input size="lg" label={validated.depositId ? "Escaneé Tarima" : "Seleccione Subalmacén"}
                        onChange={e => setTarimaToFind(e.target.value)} disabled={!validated.depositId}
                        onKeyDown={e => handlerEnter(e, handleFilterLabelsTar)} value={tarimaToFind}
                      />
                    </div>

                    <div className="flex w-full sm:w-1/2 lg:w-2/5 justify-betwen pt-2 flex-col items-center gap-4">
                      <Typography variant="h6" className="w-full text-left text-pink-800/80">
                        Desentarimar de TAR {selectedTarima.id}
                      </Typography>
                    </div>

                  </div>
                </fieldset>

                <fieldset>

                  <legend className="text-indigo-900 w-full mb-4">
                    Cajas
                  </legend>

                  <div className="flex w-full justify-left flex-col items-stretch gap-4 overflow-hidden">
                    <div className="flex w-full sm:w-1/2 lg:w-2/5 mb-5 justify-betwen pt-2 flex-col items-center gap-4">
                      <Input size="lg" label="Escaneé Caja" disabled={!selectedTarima.id}
                        onChange={e => setInputToFind(e.target.value)}
                        onKeyDown={e => handlerEnter(e, handleFilterLabels)} value={inputToFind}
                      />
                    </div>




                  </div>
                </fieldset>

              </div>

            </section>
          </div>

          <Typography variant="h6" className="text-gray-500/80">
            Cajas a desentarimar:
          </Typography>
          <div className="w-full flex flex-wrap gap-2 py-5 justify-center">

            {
              renderBoxes.map((el, key) => (
                <div key={key} className='bg-brown-600 w-[150px] p-5 rounded-md shadow-xl text-center'>
                  <Typography color="white" variant="paragraph">
                    BOX{el}
                  </Typography>
                </div>
              ))
            }
          </div>

          <div className="flex justify-between items-baseline w-full">

            {alerta}

            <Button className="mt-6 bg-indigo-900 text-indigo-50 
                hover:bg-pink-900 hover:text-pink-50 flex items-center justify-center
                h-12
                transition-all duration-300 w-40" disabled={!ready}
              onClick={e => validacion(e)}
            >
              {loader}
            </Button>
          </div>

        </Card>
      </div>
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
    </div>
  );
}