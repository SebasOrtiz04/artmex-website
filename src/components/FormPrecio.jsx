//Importamos los hooks
import {useState, useEffect} from 'react';
import { useSelector, useDispatch } from 'react-redux';

//Importamos las Action Creates
import { getAllCountries } from '@/redux/actions/countries/countriesActions';
import { 
  filterPrice, 
  createPrice,
  modifyPrice ,
  getAllPrices
} from '@/redux/actions/prices/pricesActions';

//Importamos los helpers de los forms
import { 
  handlerReplace,
  handlerInputText,
  testNumber 
} from '@/helpers/helpersForm';

//Importamos componentes de material tailwind
import {
  Input,
  Select,
  Option,
  Button,
  Typography
} from '@material-tailwind/react'

const FormPrecio = () => {

  //Asignamos el dispatch
  const dispatch = useDispatch();

  //Asignamos el estado de redux
  const countries = useSelector(state => state.allCountries);
  const filterPriceResponse = useSelector(state => state.filterPrice);
  const login = useSelector(state => state.login);
  const status = useSelector(state => state.status);

  //Se asigna un estado para el estado seleccionado
  const [selectedState, setSelectedState] = useState("");
  const [enviado, setEnviado] = useState(false);

  //Al cambiar el estado seleccionado
  useEffect(()=>{
    if(selectedState !== ""){
      dispatch(filterPrice(selectedState))
    }
  },[selectedState]);

  //Asignamos un porcentaje actual
  const [currentRatio, setCurrentRatio] = useState("")

  //Asignamos un estado para el form
  const [price, setPrice] = useState({
    "stateName": "",
    "ratio": "",
    "UserId": login.id
  });

  //Se despachan los paises
  useEffect(()=>{
    dispatch(getAllCountries());
  },[]);

  //Al cambiar el precio filtrado
  useEffect(()=>{
    
    if(filterPriceResponse.length === 0){

      const newCongif = handlerReplace(price,"stateName",selectedState);

      setPrice(newCongif);
    } else {

      setPrice({
        "stateName":filterPriceResponse[0].stateName,
        "UserId": login.id,
        "ratio": "",
        "priceId": filterPriceResponse[0].id        
      });

      const conversion = parseFloat(filterPriceResponse[0].ratio) * 100;

      setCurrentRatio(conversion);
    }
      
  },[filterPriceResponse])

  //Se asigna estado para los estados de estados unidos
  const [usaStates, setUsaStates] = useState([]);

  //Se asignan los estados de USA
  useEffect(()=>{
   if(countries.length !== 0){
    setUsaStates(countries.find( country => country.name === "USA").state);
   };
  },[countries]);

  //VALIDACIÓN

  //Se declara un array con los errores
  const [err, setErr] = useState({
    ratio:false
  })

  useEffect(()=>{

    if( price.ratio !== ""){
      const test = testNumber(price.ratio);
      
      const newConfig = handlerReplace(err, "ratio",test)

      setErr(newConfig);
    }

  },[price])

  const handlerCreate = () =>{

    const ratio = parseFloat(price.ratio) / 100;

    if(currentRatio !== ""){

      dispatch(modifyPrice({
        "UserId": price.UserId,
        "ratio": ratio,
        "priceId": price.priceId
      }))

    } else {
      dispatch(createPrice({
        "stateName": price.stateName,
        "ratio": ratio,
        "UserId": price.UserId
      }))
    }

    setEnviado(true);
  }

  useEffect(()=>{
    if(enviado){
      if( status >= 200 && status < 400){
        setPrice({
          "stateName": "",
          "ratio": "",
          "UserId": login.id
        });
    
        setErr({
          ratio:false
        });
    
        setCurrentRatio("");
    
        setSelectedState("");

        setEnviado(false);

        
      }
    }

    dispatch(getAllPrices({}));
      
  },[enviado, status])

  return (
    <div className='flex flex-col w-full gap-4 items-stretch 2xl:justify-start'>
        <article className="w-full sm:w-2/3 md:w-1/3 lg:w-1/4">
          <Select defaultValue={selectedState} color="indigo"
          label="Seleccciona Estado" onChange={e=>setSelectedState(e)}
          > 
            {
              usaStates.length !== 0
              ? (
                usaStates.map((el,key)=>(
                  <Option key={key} value={el}>{el}</Option>
                ))
              )
              : <Option disabled>No hay estados disponibles</Option>
            }
          </Select>
        </article>

        <article className="flex gap-4 sm:w-2/3 md:w-1/2 l">

          <ul className="flex  flex-wrap gap-4 w-full justify-left items-center">
            <li className='flex flex-col'>
              <Typography className="text-gray-400" variant="small">
                Estado
              </Typography>
              
                { selectedState === "" 
                ? "" 
                : (
                    <Typography className="text-gray-500" variant="paragraph">
                      {price.stateName}
                    </Typography>
                  )
                }
              
            </li>
            <li className='flex flex-col'>
              <Typography className="text-gray-400" variant="small">
                Actual
              </Typography>
                { selectedState === "" 
                  ? "" 
                  : filterPriceResponse.length !== 0
                    ? (
                      <Typography className="text-gray-500" variant="paragraph">
                        {currentRatio}%
                      </Typography>             
                    )
                    : (
                      <Typography className="text-gray-500" variant="paragraph">
                        No asignado
                      </Typography>
                    )
                }
            </li>
            <li className='flex flex-col'>
              <div className='flex gap-1 items-baseline'>
                <Input label="Nuevo" color="indigo" value={price.ratio}
                disabled={selectedState == ""} name="ratio"
                onChange={e =>setPrice(handlerInputText(price,e))}
                error={ price.ratio !== "" ? !err.ratio : false }
                success={ price.ratio !== "" ? err.ratio : false }
                />

                <Typography variant="h6" className="text-gray-400">
                %
                </Typography>
              </div>

              {
                !err.ratio && price.ratio !== ""
                ? (
                  <Typography variant="small" color="red">
                    El porcentaje solo puede ser un número entero
                  </Typography>
                )
                : ("") 
              }

            </li>
            <li className='flex flex-col min-w-[10rem]'>
              <Typography className="text-gray-400" variant="small">
                Relación
              </Typography>
              
              <Typography className="text-gray-500" variant="paragraph">
                {`costo 1000 USD`}
              </Typography>
              <Typography className="text-gray-500" variant="paragraph">
                {`venta ${ !err.ratio ? "" : price.ratio === "" ? "" : 1000*parseInt(price.ratio)/100} USD`}
              </Typography>
            </li>
            <li className='flex flex-col'>
              <div className='w-full md:w-auto flex items-center justify-center'>
                <Button disabled={price.ratio === ""}
                onClick={ e => handlerCreate()}
                className="bg-indigo-900"
                >
                  <Typography>
                      Asignar
                  </Typography>
                </Button>
              </div>
            </li>
          </ul>

        </article>

    </div>
  )
}

export default FormPrecio
