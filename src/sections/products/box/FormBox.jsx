//IMportamos Hooks
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
//Importamoas acciones de redux
import { getWeigh, setWeigh } from '@/redux/actions/weigh/weighActions';
import { CreateBox, ResetCreateBoxStatus } from '../../../redux/actions/boxes/boxesActions';
import { GetNameListProducts } from '../../../redux/actions/products/productsActions';
import { getAllStores } from '../../../redux/actions/stores/storesActions';

import { testFloat, testNumber, testObservation } from '@/helpers/helpersForm';

// Importaciones de material-taildwind
import {
  Button,
  Card,
  CardFooter,
  Spinner,
  Typography
} from "@material-tailwind/react";

import { formBoxInitialState, validateBoxFormInitialState } from '@/data/formInitialStates';
import { FindScanBox } from '@/redux/actions/printer/printersActions';
import BoxCharacteristic from './BoxCharacteristic';
import BoxComments from './BoxComments';
import BoxLocation from './BoxLocation';
import BoxProducts from './BoxProducts';
import BoxScanDialog from './BoxScanDialog';
import ResumeBoxCard from './ResumeBoxCard';
import WeightDialog from './WeightDialog';

export default function FormBox() {

  //Se declara el dispatch
  const dispatch = useDispatch();

  //Se asignan los estados de redux
  const login = useSelector(state => state.login);
  const { nameList } = useSelector(state => state.productControl);
  const { status: boxStatus, isLoading } = useSelector(state => state.boxControl);
  const stores = useSelector(state => state.allStores);
  const languaje = useSelector(state => state.languaje);

  //Se declara un state para setear animación
  const [getIn, setGetIn] = useState(false);
  const [checkDom, setCheckDom] = useState(false);

  //Estado para abrir el dialogo
  const [open, setOpen] = useState(false);

  //Se declara el state de la caja
  const [box, setBox] = useState({ ...formBoxInitialState, "userId": login.id });

  const [validated, setValidated] = useState(validateBoxFormInitialState)

  const [ready, setReady] = useState(false)

  //Se definen los state
  const [alerta, setAlerta] = useState({ open: false, message: '', color: 'blue' });

  //Se llaman a las action creatal rederizar el componente
  useEffect(() => {
    setCheckDom(true)
    return () => setCheckDom(false)
  }, []);

  useEffect(() => {
    if (!checkDom) return;
    dispatch(FindScanBox());
    setGetIn(true);
    dispatch(GetNameListProducts());
    dispatch(getAllStores());
    dispatch(getWeigh({ "name": 'WEIGHTER0' }))
  }, [checkDom])

  //Hacemos el total de caja al cambiar los nameList
  useEffect(() => {

    totalCaja();

    let newValidated = { ...validated }

    if (box.high !== "") newValidated.high = testNumber(box.high);
    else newValidated.high = false;

    if (box.wide !== "") newValidated.wide = testNumber(box.wide);
    else newValidated.wide = false;

    if (box.large !== "") newValidated.large = testNumber(box.large);
    else newValidated.large = false;

    if (box.detailOrder !== "") newValidated.detailOrder = testObservation(box.detailOrder);
    else newValidated.detailOrder = true;

    if (box.substoreId !== "") newValidated.substoreId = testNumber(box.substoreId);
    else newValidated.substoreId = false;

    if (box.height !== "") newValidated.height = testFloat(box.height);
    else newValidated.height = false;

    if (box.namePrinter !== "") newValidated.namePrinter = testObservation(box.namePrinter);
    else newValidated.namePrinter = false;

    setValidated(newValidated);

  }, [box])

  useEffect(() => {

    const caracteristicasReady = !Object.values(validated).includes(false);

    setReady(caracteristicasReady && box.products.length > 0)

  }, [validated])

  useEffect(() => {

    const { createBox } = boxStatus;

    if (createBox < 0 || !createBox) return;

    let message = '';

    if (createBox === 201) {
      dispatch(FindScanBox());
      message = 'La caja se ha creado exitosamente.';
      setAlerta({ open: true, message, color: 'green' });
      dispatch(ResetCreateBoxStatus())
      return;
    }

    message = 'Ha ocurrido un error al crear la caja.';
    setAlerta({ open: true, message, color: 'red' });

  }, [boxStatus.createBox]);

  useEffect(() => {
    if (!alerta.open) return;
    const delay = setTimeout(() => {
      setAlerta({ open: false, message: '', color: 'blue' });
    }, 7000);
    return () => clearTimeout(delay);
  }, [alerta])

  //Manejador par abrir dialogo
  const handleOpen = () => setOpen(!open);

  // Despachamos el inicio del pesado
  const handleSetWeigh = () => {
    dispatch(setWeigh({ "name": 'WEIGHTER0' }))
  }

  //Manejador total caja
  const totalCaja = () => {

    let rSuma = 0;

    box.products.forEach(element => {
      if (element.ammount) rSuma += element.ammount
    })

    if (rSuma !== box.totalProduct) {
      let newConfig = {
        ...box,
        totalProduct: rSuma,
      };

      setBox(newConfig);
    }

  }


  let handlerInputText = e => {
    let formConstruct = {
      ...box,
      [e.target.name]: e.target.value
    }

    setBox(formConstruct)
  }

  const validacion = e => {
    e.preventDefault();

    let message = '';
    if (Object.values(box).includes(null)) {
      message = 'Todos los campos son obligatorios';
      setAlerta({ open: true, message, color: 'red' });
      return;
    }

    let contador = 0;

    box.products.forEach(element => {
      if (Object.values(element).includes("") || Object.values(element).includes(null))
        contador++;
    })

    if (contador === 0) {
      setAlerta({ open: false, message: '', color: 'blue' });
      setBox({ ...formBoxInitialState, userId: login.id });
      dispatch(CreateBox(box));
      return;
    }

    message = 'Todos los campos son obligatorios';
    setAlerta({ open: true, message, color: 'red' });

  };


  const style = `opacity-0 transition-all duration-700 ease-in-out ${getIn ? 'opacity-100 ' : 'opacity-0 translate-y-32'}`

  return (
    <div className="w-full">

      <ResumeBoxCard box={box} languaje={languaje} nameList={nameList} />

      <WeightDialog box={box} handleOpen={handleOpen} open={open} setOpen={setOpen} setBox={setBox} />

      <BoxScanDialog />

      <div className="flex justify-center items-center w-full">

        <Card className={`gray-50 px-5 py-5 w-full ${style}`} shadow={true}>
          <Typography variant="h4" className="text-pink-700">
            Art•Mex Imports Corp
          </Typography>

          <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-lg">
            {languaje.value === 'En' ? 'New Box' : 'Nueva Caja'}
          </Typography>

          <div className="my-2 border-y-gray-300 border-y py-3">
            <form className=" mb-2 w-full ">
              <div className="mb-4 w-full flex flex-col gap-6">

                <BoxCharacteristic box={box} validated={validated} handlerInputText={handlerInputText} handleSetWeigh={handleSetWeigh} />
                <BoxLocation box={box} setBox={setBox} stores={stores} validated={validated} />
                <BoxComments box={box} validated={validated} handlerInputText={handlerInputText} />
                <BoxProducts box={box} setBox={setBox} />
              </div>
            </form>
          </div>

          <CardFooter className="flex justify-between items-baseline w-full" >

            <Typography variant="paragraph" color={alerta.color}>
              {alerta.message}
            </Typography>

            <div className='h-14 flex items-center justify-center'>
              {
                !isLoading.createBox
                  ? (
                    <Button className="mt-6 bg-indigo-900 text-indigo-50 
                            hover:bg-pink-900 hover:text-pink-50
                            transition-all duration-300" disabled={!ready || isLoading.createBox}
                      onClick={e => validacion(e)}
                    >
                      {languaje.value === 'En' ? 'Create Box' : 'Crear Caja'}
                    </Button>
                  )
                  : (
                    <Spinner color="indigo" />
                  )
              }
            </div>

          </CardFooter>
        </Card>
      </div>
    </div>
  );
}