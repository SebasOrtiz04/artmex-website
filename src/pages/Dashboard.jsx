//Importación de hooks
import React,{ useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom';

//Importaciones de material tailwind
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Progress,
  Spinner,
  CardFooter,
  Button
} from "@material-tailwind/react";

//Importaciones de iconos
import {
  FaMoneyBillAlt,
  FaHourglassHalf,
  FaHandHoldingUsd,
  FaBox,
  FaRegClock,
  FaPallet,
  FaTruckLoading,
  FaCalendarCheck,
  FaArrowRight,
  FaSyncAlt
} from 'react-icons/fa'
import {ClockIcon} from "@heroicons/react/24/outline";

//Importaciones de dashboard
import { StatisticsCard } from "@/widgets/cards";
import { StatisticsChart } from "@/widgets/charts";
import {
  statisticsChartsData,
  projectsTableData,
} from "@/data";

//Importaciones de componentes
import NoMsg from '@/components/NoMsg';
import Derechos from '@/components/Derechos';

import { getDailyBoxes, getMomnthGastos, getMomnthSales, getMonthBoxes, getMonthlyBoxes, getPendingsPays, getWeeklyBoxes } from '@/redux/actions/dashoard/dasboardActions';
import { getAllTransits } from '@/redux/actions/traspaleos/traspaleosActions';
import { allSales } from '@/redux/actions/sales/salesActions';
import PropTypes from 'prop-types';


const Dashboard = () => {

const dispatch = useDispatch();

const login = useSelector(state => state.login);

const monthSales = useSelector(state => state.monthSales);
const loadingSales = useSelector(state => state.loadingSales);

const monthGastos = useSelector(state => state.monthGastos);
const loadingGastos = useSelector(state => state.loadingGastos);

const pendingsPays = useSelector(state => state.pendingsPays);
const loadingPays = useSelector(state => state.loadingPays);

const monthBoxes = useSelector(state => state.monthBoxes);
const loadingBoxes = useSelector(state => state.loadingBoxes);

const allTransits = useSelector(state => state.allTransits);
const loadingTransits = useSelector(state => state.loadingTransits);

const sales = useSelector(state => state.allSales);
const loadingSale = useSelector(state => state.loadingSale);

const languaje = useSelector(state => state.languaje);

const dailyBoxes = useSelector(state => state.dailyBoxes);
const weeklyBoxes = useSelector(state => state.weeklyBoxes);
const monthlyBoxes = useSelector(state => state.monthlyBoxes);

const [lastTransit, setLastTransit] = useState([
  {
    icon: <FaRegClock/>,
    color: "text-brown-500",
    title: languaje.value === 'En' ? 'Last Box' : 'Última Caja',
    description: languaje.value === 'En' ? 'Pending' : 'Pendiente',
  },
  {
    icon: <FaRegClock/>,
    color: "text-yellow-500",
    title: languaje.value === 'En' ? 'Last Pallet' : 'Última Tarima',
    description: languaje.value === 'En' ? 'Pending' : 'Pendiente',
  },
  {
    icon: <FaRegClock/>,
    color: "text-indigo-500",
    title: languaje.value === 'En' ? 'Charge' : 'Carga',
    description: languaje.value === 'En' ? 'Pending' : 'Pendiente',
  },
  {
    icon: <FaRegClock/>,
    color: "text-green-500",
    title: languaje.value === 'En' ? 'Cost' : 'Costos',
    description: languaje.value === 'En' ? 'Pending' : 'Pendiente',
  },
  {
    icon: <FaRegClock/>,
    color: "text-teal-500",
    title: languaje.value === 'En' ? 'Unloading' : 'Descarga',
    description: languaje.value === 'En' ? 'Pending' : 'Pendiente',
  }
]);


const [charts, setCharts] = useState(statisticsChartsData);

useEffect(()=>{

  reload();
},[])

useEffect(()=>{

  if(!allTransits[0]) return

  const newTransit = allTransits[0];

  let newArray = [...lastTransit];

  if(newTransit.Boxes.length){
      const newDate = new Date(newTransit.Boxes[newTransit.Boxes.length - 1].date)

      newArray[0] = {
        ...newArray[0],
        'icon': <FaBox/>,
        'description': `BOX${newTransit.Boxes[newTransit.Boxes.length - 1].id} - 
                        ${newDate.getUTCDate()} / ${newDate.getUTCMonth() + 1} / ${newDate.getUTCFullYear()}
                        ${String(newDate.getHours()).padStart(2, '0')} : ${String(newDate.getMinutes()).padStart(2, '0')}`
      }
  }

  if(newTransit.Tarimas.length){
      const newDate = new Date(newTransit.Tarimas[newTransit.Tarimas.length -1].date)

      newArray[1] = {
        ...newArray[1],
        'icon': <FaPallet/>,
        'description': `TAR${newTransit.Tarimas[newTransit.Tarimas.length -1].id} - 
                        ${newDate.getUTCDate()} / ${newDate.getUTCMonth() + 1} / ${newDate.getUTCFullYear()}
                        ${String(newDate.getHours()).padStart(2, '0')} : ${String(newDate.getMinutes()).padStart(2, '0')}`
      }
  }

  if(newTransit.id){
      const newDate = new Date(newTransit.date)

      newArray[2] = {
        ...newArray[2],
        'icon': <FaTruckLoading/>,
        'description': `EMB${newTransit.id} - 
                        ${newDate.getUTCDate()} / ${newDate.getUTCMonth() + 1} / ${newDate.getUTCFullYear()}
                        ${String(newDate.getHours()).padStart(2, '0')} : ${String(newDate.getMinutes()).padStart(2, '0')}`
      }
  }

  if(newTransit.ExportId){
    const {
        aduanalCost,
        journeyCost,
        montacargasCost,
        otherCost,
        arrivalDate
      } = newTransit.Export

      const newDate = new Date(arrivalDate); 

      newArray[3] = {
        ...newArray[3],
        'icon': <FaMoneyBillAlt/>,
        'description': `#${newTransit.ExportId}
                        ${languaje.value === 'En' ? 'Total Cost:' : 'Costo Total:'}
                        ${aduanalCost + journeyCost +  montacargasCost + otherCost} Mxn
                        ${languaje.value === 'En' ? ', Estimated arrival:' : ', Arribo estimado:'}
                        ${newDate.getUTCDate()} / ${newDate.getUTCMonth() + 1} / ${newDate.getUTCFullYear()}`
      }
  }

  if(newTransit.Shovelunloadings[0]){
    const newDate = new Date(newTransit.Shovelunloadings[0].date)

    newArray[4] = {
      ...newArray[4],
      'icon': <FaCalendarCheck/>,
      'description': `#${newTransit.Shovelunloadings[0].id} - 
                      ${newDate.getUTCDate()} / ${newDate.getUTCMonth() + 1} / ${newDate.getUTCFullYear()}
                      ${String(newDate.getHours()).padStart(2, '0')} : ${String(newDate.getMinutes()).padStart(2, '0')}`
    }
}


  setLastTransit(newArray);

},[allTransits,languaje])

useEffect(()=>{
  const newConfig = setDashInfo(monthlyBoxes,2);
  setCharts(newConfig);

},[monthlyBoxes])

useEffect(()=>{
  const newconfig = setDashInfo(dailyBoxes,0);
  setCharts(newconfig);
},[dailyBoxes])

useEffect(()=>{
  const prepareList = weeklyBoxes.map(({numero_semana, conteo}) => ({fecha:`Semana ${numero_semana}`,conteo:conteo}) )
  const newconfig = setDashInfo(prepareList,1);
  setCharts(newconfig);
},[weeklyBoxes])

const setDashInfo = (list,index) =>{

  const chart = charts[index];

  const now = new Date();
  const formattedDate = `${now.getUTCDate()}/${now.getUTCMonth() + 1}/${now.getUTCFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`

  const newChart = {
    ...chart,
    footer:`Actualizado: ${formattedDate}`,
    chart:{
      ...chart.chart,
        options:{
          ...chart.chart.options,
          xaxis:{
            ...chart.chart.options.xaxis,
            categories:list.map(({fecha}) => fecha)
          }
        },
        series:[
          {
            name:'Boxes',
            data:list.map(({conteo}) => parseInt(conteo))
          }
    
        ]
      }
    }
  

  const newConfig = [...charts];
  newConfig[index] = newChart;

  return newConfig;
}

const reload =  () =>{
  dispatch(getMomnthSales());
  dispatch(getMomnthGastos());
  dispatch(getPendingsPays());
  dispatch(getMonthBoxes());
  dispatch(getAllTransits({}));
  dispatch(allSales({}));
  dispatch(getDailyBoxes());
  dispatch(getMonthlyBoxes());
  dispatch(getWeeklyBoxes());
}


if(login?.permission?.seeDashboard)

return (


  <div className="mt-12 mx-auto">

    <div className="my-10 px-8">
    <Button variant='outlined' color='black' onClick={ () => reload()}>
      <FaSyncAlt />
    </Button>
    </div>


    <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4 mx-auto px-8 ">

        <StatisticsCard
          
          color="indigo"
          title={languaje.value === 'En' ? 'Month Sales' : 'Ventas del Mes'}
          icon={<FaMoneyBillAlt className="text-2xl"/>}
          value={

            <div className="h-16 w-full flex items-center justify-end">
              {
                loadingSales

                ?
                
                <Spinner color="indigo"/>
                
                :

                <Typography variant="h4">
                  ${monthSales.monthTotal && monthSales.monthTotal.toFixed(2)} Usd
                </Typography>
                
                            
              }
            </div>
          }

          footer={
            <Typography className="font-normal text-blue-gray-600">
              <strong className='text-green-800'>$ {monthSales.lastSale && monthSales.lastSale.toFixed(2)} Usd</strong>
              &nbsp;{languaje.value === 'En' ? 'last sale' : 'última venta'}
            </Typography>
          }
          
        />

        <StatisticsCard
          
          color="orange"
          title={languaje.value === 'En' ? 'Month Expenses' : 'Gastos del Mes'}
          icon={<FaHandHoldingUsd className="text-2xl"/>}
          value={

            <div className="h-16 w-full flex items-center justify-end">
              {
                loadingGastos

                ?
                
                <Spinner color="indigo"/>
                
                :

                <Typography variant="h4">
                  ${monthGastos.debtTotal && monthGastos.debtTotal.toFixed(2)} Usd
                </Typography>
                
                            
              }
            </div>
          }

          footer={
            <Typography className="font-normal text-blue-gray-600">
              <strong className='text-green-800'>$ {monthGastos.viaticos && monthGastos.viaticos.toFixed(2)} Usd</strong>
              &nbsp;{languaje.value === 'En' ? 'travel allowances' : 'viaticos'}
            </Typography>
          }
          
        />

        <StatisticsCard
          
          color="teal"
          title={languaje.value === 'En' ? 'Pending Debt' : 'Pagos Pendientes'}
          icon={<FaHourglassHalf className="text-2xl"/>}
          value={

            <div className="h-16 w-full flex items-center justify-end">
              {
                loadingPays

                ?
                
                <Spinner color="indigo"/>
                
                :

                <Typography variant="h4">
                  ${pendingsPays.total && pendingsPays.total.toFixed(2)} Usd
                </Typography>
                
              }
            </div>
          }

          footer={
            <Typography className="font-normal text-blue-gray-600">
              <strong className='text-green-800'>$ {pendingsPays.totalMonth && pendingsPays.totalMonth.toFixed(2)}  Usd</strong>
              &nbsp;{languaje.value === 'En' ? 'last sale' : 'Pendiente del mes'}
            </Typography>
          }
          
        />

        <StatisticsCard
          
          color="deep-purple"
          title={languaje.value === 'En' ? 'Month Boxes' : 'Cajas del Mes'}
          icon={<FaBox className="text-2xl"/>}
          value={

            <div className="h-16 w-full flex items-center justify-end">
              {
                loadingBoxes

                ?
                
                <Spinner color="indigo"/>
                
                :

                <Typography variant="h4">
                  {monthBoxes} {languaje.value === 'En' ? 'Boxes' : 'Cajas'}
                </Typography>
                
                            
              }
            </div>
          }
          
        />


    </div>
    <div className="mb-6 grid grid-cols-1 gap-y-12 gap-x-6 md:grid-cols-2 xl:grid-cols-3">
      {charts.map((props) => (
        <StatisticsChart
          key={props.title}
          {...props}
          footer={
            <Typography
              variant="small"
              className="flex items-center font-normal text-blue-gray-600"
            >
              <ClockIcon strokeWidth={2} className="h-4 w-4 text-inherit" />
              &nbsp;{props.footer}
            </Typography>
          }
        />
      ))}
    </div> 
    <div className="mb-4 grid grid-cols-1 gap-6 xl:grid-cols-3">
      <Card className="overflow-hidden xl:col-span-2">
        <CardHeader
          floated={false}
          shadow={false}
          color="transparent"
          className="m-0 flex items-center justify-between p-6"
        >
          <div>
            <Typography variant="h6" color="blue-gray">
              {languaje.value === 'En' ? 'Last Sales' : 'Últimas Ventas'}
            </Typography>

          </div>

        </CardHeader>
        <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
          {
            loadingSale

            ?

            <Spinner color="indigo" className="mx-auto"/>

            :

            <table className="w-full min-w-[640px] table-auto">
            <thead>
              <tr>
                {[
                  languaje.value === "En" ? "Sale" : "Venta", 
                  languaje.value === "En" ? "Client" : "Cliente", 
                  languaje.value === "En" ? "Total Ammount" : "Monto Venta", 
                  languaje.value === "En" ? "Total Payed" : "Total Pagado"
                ].map(
                  (el) => (
                    <th
                      key={el}
                      className="border-b border-blue-gray-50 py-3 px-6 text-left"
                    >
                      <Typography
                        variant="small"
                        className="text-[11px] font-medium uppercase text-blue-gray-400"
                      >
                        {el}
                      </Typography>
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {sales.slice(0,6).map(
                ({  id, Client, totalCost, Payment }, key) => {
                  const className = `py-3 px-5 ${
                    key === projectsTableData.length - 1
                      ? ""
                      : "border-b border-blue-gray-50"
                  }`;

                  const porcentaje = Payment 
                                      ? 
                                      100 * Payment.totalAmmountPay /totalCost 
                                      :
                                      0
                  return (
                    <tr key={id}>
                      <td className={className}>
                        <div className="flex items-center gap-4">
                          <Typography
                            variant="small"
                            color="blue-gray"
                            className="font-bold"
                          >
                            {languaje.value === 'En' ? 'Sale #' : 'Venta #'}{id}
                          </Typography>
                        </div>
                      </td>
                      <td className={className}>
                        {Client && Client.tiendaNombre}
                      </td>
                      <td className={className}>
                        <Typography
                          variant="small"
                          className="text-lg font-bold text-blue-gray-600"
                        >
                          ${totalCost && totalCost.toFixed(2)} Usd
                        </Typography>
                      </td>
                      <td className={className}>
                        <div className="w-10/12">
                          <Typography
                            variant="small"
                            className="mb-1 block text-xs font-medium text-blue-gray-600"
                          >
                            {porcentaje.toFixed(2)}%
                          </Typography>
                          <Progress
                            value={porcentaje}
                            variant="gradient"
                            color={porcentaje >= 100 ? "green" : "yellow"}
                            className="h-1"
                          />
                        </div>
                      </td>
                    </tr>
                  );
                }
              )}
            </tbody>
          </table>
          }
        </CardBody>
        <CardFooter className='flex justify-end'>
          <Link to="/admin/ventas">
            <Button className="bg-indigo-900 flex items-center gap-2">
              {languaje.value === 'En' ? 'Go to Sales' : 'Ir a Ventas'}
              <FaArrowRight/>
            </Button>
          </Link>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader
          floated={false}
          shadow={false}
          color="transparent"
          className="m-0 p-6"
        >
          <Typography variant="h6" color="blue-gray">
            {languaje.value === 'En' ? 'Process of the last shipment' : 'Proceso del ultimo Embarque'}
          </Typography>

        </CardHeader>
        <CardBody className="pt-0">
          {
            
            loadingTransits

            ?

            <Spinner color="indigo" className="mx-auto"/>
            
            :
          
            lastTransit.map(
              ({ icon, color, title, description }, key) => (
                <div key={title} className="flex items-start gap-4 py-3">
                  <div
                    className={`relative p-1 after:absolute after:-bottom-6 after:left-2/4 after:w-0.5 after:-translate-x-2/4 after:bg-blue-gray-50 after:content-[''] ${
                      key === lastTransit.length - 1
                        ? "after:h-0"
                        : "after:h-4/6"
                    }`}
                  >

                  <Typography variant="h5" className={color}>
                    {icon}
                  </Typography>
                    
                  </div>
                  <div>
                    <Typography
                      variant="small"
                      color="blue-gray"
                      className="block font-medium"
                    >
                      {title}
                    </Typography>
                    <Typography
                      as="span"
                      variant="small"
                      className="text-xs font-medium text-blue-gray-500"
                    >
                      {description}
                    </Typography>
                  </div>
                </div>
              )
          )}
        </CardBody>

        <CardFooter className='flex justify-end'>
          <Link to="/admin/transitos">
            <Button className="bg-indigo-900 flex items-center gap-2">
              {languaje.value === 'En' ? 'Go to Transits' : 'Ir a Transitos'}
              <FaArrowRight/>
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
    <Derechos/>
  </div>

  
);
else
return(
  <section className="w-full flex justify-center">
    <NoMsg msg="No tienes permiso para ver el dashboard, contactate con un administrador para obtener esta función"/>
    <Derechos/>
  </section>
  
)
}

Dashboard.propTypes = {
  locales: PropTypes.object.isRequired, 
  title: PropTypes.string.isRequired,
  footer: PropTypes.string.isRequired
}

export default Dashboard
