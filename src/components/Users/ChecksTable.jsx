//Importamos los hooks
import { useSelector } from 'react-redux';

//Importamos los componentes de material tailwind
import {
  Card,
  CardBody,
  Typography
} from "@material-tailwind/react";

//Importamos componentes de react-icons/fa
import { prepareScheduleReport } from '@/helpers/prepareData';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Derechos from '../Derechos';
import TableLoader from '../TableLoader';

const ChecksTable = () => {

  //Declaramos el dispatch
  const [searchParams] = useSearchParams();

  //Declaramos los estados de redux
  const loading = useSelector(state => state.loading);
  const languaje = useSelector(state => state.languaje);
  const { clockReport } = useSelector(state => state.userControl);

  const [selectedUser, setSelectedUser] = useState(null);
  const [dates, setDates] = useState([]);

  useEffect(() => {
    const userId = searchParams.get('userId');
    if (!userId) return;
    const selected = clockReport.find(user => user?.id === parseInt(userId));
    setSelectedUser(selected);
  }, [searchParams])

  const generateDateArray = (startDate, endDate) => {
    const dates = [];

    // Convertimos las fechas a formato local
    const [startYear, startMonth, startDay] = startDate.split('-').map(Number);
    const [endYear, endMonth, endDay] = endDate.split('-').map(Number);

    const start = new Date(startYear, startMonth - 1, startDay);
    const end = new Date(endYear, endMonth - 1, endDay);

    // Creamos una fecha temporal para ir iterando
    const current = new Date(start);

    // Mientras la fecha actual sea menor o igual a la fecha final
    while (current <= end) {
      dates.push(new Date(
        current.getFullYear(),
        current.getMonth(),
        current.getDate()
      ));
      current.setDate(current.getDate() + 1);
    }

    return dates;
  };

  useEffect(() => {
    const fromDate = searchParams.get('fromDate');
    const toDate = searchParams.get('toDate');
    if (!fromDate || !toDate) return;

    const dateArray = generateDateArray(fromDate, toDate);
    setDates(dateArray);
  }, [searchParams])

  console.log(selectedUser?.Attendances.find(att => att.date === '2025-11-05'))
  return (

    //Contenedor padre
    <div className="mt-5">

      {/* Contenedor main */}
      <main className="flex flex-col-reverse lg:flex-row items-start justify-between gap-4 relative">


        {
          loading

            ?

            <TableLoader />

            :

            <div className="w-full ">


              {/* Card de la tabla */}
              <Card className="my-2">

                {/* Cuerpo del card */}
                <CardBody className="overflow-x-scroll px-0 pt-0 pb-2">
                  {/* Tabla de cajas */}
                  <table className="w-full min-w-[640px] table-auto">

                    {/* Cabezera de la tabla de cajas */}
                    <thead>

                      {/* Array de los titulos de la tabla */}
                      <tr>
                        {
                          [
                            "",
                            languaje.value === "En" ? "User" : "Colaborador",
                            languaje.value === "En" ? "Date" : "Fecha",
                            languaje.value === "En" ? "Check In" : "Entrada",
                            languaje.value === "En" ? "Lunch Start" : "Salida a Comer",
                            languaje.value === "En" ? "Lunch End" : "Entrada Comida",
                            languaje.value === "En" ? "Check Out" : "Salida",
                            languaje.value === "En" ? "Check Out" : "Tiempo Total",
                            languaje.value === "En" ? "Check Out" : "Tiempo Comida",
                            languaje.value === "En" ? "Check Out" : "Tiempo Efectivo",
                            languaje.value === "En" ? "Check Out" : "Horas Esperadas",
                            languaje.value === "En" ? "Check Out" : "Balance",
                          ].map((el, key) => (

                            <th key={key} className="border-b border-blue-gray-50 py-3 px-5 text-left">
                              <Typography
                                variant="small"
                                className="text-[10px] font-bold uppercase text-blue-gray-400 text-center"
                              >
                                {el}
                              </Typography>
                            </th>
                          ))}
                      </tr>
                    </thead>

                    {/* Cuerpo de la tabla */}
                    <tbody>

                      {prepareScheduleReport(dates, selectedUser).map(({ className, cells }, key) => (

                        <tr key={key} className="hover:bg-gray-200 hover:cursor-pointer transition-colors duration-300">
                          <td>
                            <input type="checkbox" className="ml-4" />
                          </td>
                          {
                            cells.map(({ label, variant, color, typograpyClassName }, cellI) => (
                              <td className={className} key={cellI}>
                                <Typography
                                  color={color || ''}
                                  variant={variant || ''}
                                  className={typograpyClassName || 'text-indigo-900 flex flex-col text-sm '}
                                >
                                  {label}
                                </Typography>
                              </td>
                            ))
                          }
                        </tr>
                      )
                      )}
                    </tbody>
                  </table>

                </CardBody>
              </Card>

            </div>
        }

      </main>


      <Derechos />

    </div>
  )
}

export default ChecksTable