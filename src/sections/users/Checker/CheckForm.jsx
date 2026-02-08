import MissingClocksLoader from '@/components/Users/MissingClocksLoader';
import { chekerButtons } from '@/data/formInitialStates';
import { getDistanceFromLatLonInMeters } from '@/helpers/helpersForm';
import { CreateClock, GetNextCLock, ResetCreateClockStatus } from '@/redux/actions/users/userActions';
import { Alert, Button, Card, CardBody, CardHeader, Chip, Typography } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { FaLocationCrosshairs } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';

const CheckForm = () => {

    const dispatch = useDispatch();
    const languaje = useSelector(state => state.languaje)
    const { nextClock, isLoading, status } = useSelector(state => state.userControl)

    const [ready, setReady] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [currentTime, setCurrentTime] = useState(
        new Date().toLocaleTimeString('es-MX', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
            timeZone: 'America/Mexico_City'
        })
    );

    const [alert, setAlert] = useState('');

    useEffect(() => {
        setReady(true);
        return () => setReady(false);
    }, [])

    useEffect(() => {
        if (!ready) return;
        dispatch(GetNextCLock())
    }, [ready])

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(
                new Date().toLocaleTimeString('es-MX', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false,
                    timeZone: 'America/Mexico_City'
                })
            );
            return () => clearInterval(interval);
        }, 1000);
    }, []);


    useEffect(() => {
        if (status.createClock === -1) return;
        dispatch(ResetCreateClockStatus());
        dispatch(GetNextCLock());
    }, [status])

    useEffect(() => {
        if (!alert) return;
        const timer = setTimeout(() => setAlert(''), 6000);
        return () => clearTimeout(timer);
    }, [alert])

    const handleCreateClock = async () => {
        if (!nextClock) return;

        if (!navigator.geolocation) {
            alert('Tu navegador no soporta geolocalización.');
            return;
        }

        setProcessing(true);

        // Función para obtener múltiples lecturas y promediar
        const getAveragePosition = (numReadings = 3, delayMs = 500) => {
            return new Promise((resolve, reject) => {
                (async () => {
                    const readings = [];

                    for (let i = 0; i < numReadings; i++) {
                        try {
                            const position = await new Promise((res, rej) => {
                                navigator.geolocation.getCurrentPosition(res, rej, {
                                    enableHighAccuracy: true,
                                    timeout: 10000,
                                    maximumAge: 0,
                                });
                            });

                            // Validar que la lectura tenga precisión
                            if (position.coords.accuracy < 20) {
                                readings.push(position.coords);
                            }

                            // Esperar entre lecturas para estabilizar el sensor
                            if (i < numReadings - 1) {
                                await new Promise(res => setTimeout(res, delayMs));
                            }
                        } catch (err) {
                            if (i === numReadings - 1) {
                                reject(err);
                            }
                        }
                    }

                    if (readings.length === 0) {
                        reject(new Error('No se obtuvieron lecturas precisas'));
                        return;
                    }

                    // Promediar coordenadas
                    const avgLat = readings.reduce((sum, r) => sum + r.latitude, 0) / readings.length;
                    const avgLon = readings.reduce((sum, r) => sum + r.longitude, 0) / readings.length;
                    const avgAccuracy = readings.reduce((sum, r) => sum + r.accuracy, 0) / readings.length;

                    resolve({
                        coords: {
                            latitude: avgLat,
                            longitude: avgLon,
                            accuracy: avgAccuracy
                        }
                    });
                })();
            });
        };

        try {

            const position = await getAveragePosition(3, 800);
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            const accuracy = position.coords.accuracy;

            // 📍 Coordenadas de referencia (tu ubicación fija)
            const reference = { lat: 19.036324, lng:-98.154073  };

            // 📏 Calcula distanciañ
            const distance = getDistanceFromLatLonInMeters(
                latitude,
                longitude,
                reference.lat,
                reference.lng
            );

            // Radio permitido + margen de error (accuracy del GPS)
            const RADIUS_ALLOWED = 5; // metros
            const ACCURACY_MARGIN = accuracy * 1.5; // 150% de la precisión reportada
            const EFFECTIVE_RADIUS = RADIUS_ALLOWED + ACCURACY_MARGIN;

            if (distance > EFFECTIVE_RADIUS) {
                setAlert(
                    languaje.value === 'En'
                        ? `You are outside the allowed range (${RADIUS_ALLOWED} m). Your current distance is ${distance.toFixed(1)} m. (Accuracy: ±${accuracy.toFixed(1)} m)`
                        : `Estás fuera del rango permitido (${RADIUS_ALLOWED} m). Tu distancia actual es de ${distance.toFixed(1)} m. (Precisión: ±${accuracy.toFixed(1)} m)`
                );
                return;
            }

            // ✅ Dentro del rango
            const form = {
                attendanceId: nextClock?.currentAttendance?.id,
                clockType: nextClock?.nextClock,
                latitude,
                longitude,
                accuracy,
                hour: currentTime,
            };

            setAlert(''); // Limpiar mensaje de calibración
            dispatch(CreateClock(form));
        } catch (error) {
            console.error('Error obteniendo ubicación:', error);
            setAlert(
                languaje.value === 'En'
                    ? 'Could not get your location. Make sure to allow access and try again.'
                    : 'No se pudo obtener tu ubicación. Asegúrate de permitir el acceso e intenta de nuevo.'
            );
        } finally {
            setProcessing(false);
        }
    };

    const rendreButton = (espText, enText, key, list) => {
        const hour = list.find(el => el?.ClockType.name === key)?.hour ?? null;
        if (hour)
            return languaje.value === 'En' ?
                `Clock ${enText} at ${hour}` :
                `${espText} a las ${hour}`;


        return languaje.value !== 'En' ? `Marcar ${espText}` : `Check ${enText}`;
    }
    const today = new Date().toLocaleTimeString('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
        hour12: false,
        timeZone: 'America/Mexico_City'
    })
    return (
        <Card className='w-full max-w-2xl p-5 flex flex-col gap-4 items-center justify-center bg-pink-100/30'>
            <CardHeader className='bg-pink-100/30 w-full py-2 px-4'>
                <h1 className="text-pink-900 font-semibold text-xl ">
                    {languaje.value === "En" ? "Clock Registrer" : "Registro del checador"}
                </h1>
            </CardHeader>
            <CardBody className='w-full'>

                <h2 className='text-md'>
                    Hora actual:
                </h2>
                <span className='w-full flex items-center justify-center font-bold text-xl'>
                    {today}
                </span>

                <h2 className='text-md'>{languaje.value === "En" ? 'Today' : 'Hoy'}</h2>
                {
                    isLoading.getNextClock || isLoading.createClock || processing
                        ? (
                            <div className='flex flex-col items-center gap-6 justify-center w-full  g mt-5 animate-pulse'>
                                <FaLocationCrosshairs className='text-4xl' />
                                <Typography variant='small' className='ml-2'>
                                    {languaje.value === 'En' ? 'Processing...' : 'Obteniendo ubicación ...'}
                                </Typography>
                            </div>
                        )
                        : (
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-2 mt-5' >
                                {
                                    chekerButtons.map(({ key, es, en, lunch }) => (
                                        <Button
                                            key={key}
                                            fullWidth
                                            style={{ display: !nextClock?.userSchedule?.LunchHour && lunch ? 'none' : 'auto' }}
                                            variant='outlined'
                                            color={nextClock?.nextClock !== key ? 'indigo' : 'green'}
                                            disabled={!nextClock?.avalible || nextClock?.nextClock !== key}
                                            onClick={() => handleCreateClock()}
                                        >
                                            {rendreButton(es, en, key, nextClock?.currentAttendance?.Clocks ?? [])}
                                        </Button>

                                    ))
                                }
                            </div>
                        )

                }
                {alert && <Alert color='red' variant='outlined' className='text-center my-6 text-balance' >{alert}</Alert>}
            </CardBody>
            <CardBody className='w-full flex flex-col md:flex-row gap-5 items-center'>
                <h2 className='text-md'>Último día registrado :</h2>

                {
                    isLoading.getNextClock && !nextClock
                        ? (<MissingClocksLoader length={2} />)
                        : (
                            <>
                                {!nextClock?.lastAttendance && <Chip className='min-w-32 text-center' value="No hay registros anteriores" />}
                                {nextClock?.lastAttendance && <Chip className='min-w-32 text-center' value={nextClock?.lastAttendance?.date} variant='outlined' />}
                                {nextClock?.lastAttendance &&
                                    <Chip
                                        className='min-w-32 text-center'
                                        value={nextClock?.lastAttendance?.success ? 'Si' : 'No'}
                                        color={nextClock?.lastAttendance?.success ? 'green' : 'red'}
                                        variant='outlined'
                                        icon={
                                            nextClock?.lastAttendance?.success
                                                ? <span className="mx-auto mt-1 block h-2 w-2 rounded-full bg-green-900 content-['']" />
                                                : <span className="mx-auto mt-1 block h-2 w-2 rounded-full bg-red-700 content-['']" />
                                        }
                                    />}
                            </>
                        )
                }

            </CardBody>
        </Card>
    )
}

export default CheckForm
