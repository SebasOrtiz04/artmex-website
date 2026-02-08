import { formSelectUserShceduleInitialState } from "@/data/formInitialStates";
import { GetClockReport } from "@/redux/actions/users/userActions";
import { Alert, Card, CardBody, Input } from "@material-tailwind/react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import ReactSelect from "../Helpers/ReactSelect";

const ChecksFilter = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const { value: languaje } = useSelector(state => state.languaje);
    const { clockReport } = useSelector(state => state.userControl);

    const [formUser, setFormUser] = useState(formSelectUserShceduleInitialState);
    const [formReport, setFormReport] = useState({ fromDate: '', toDate: '' });
    const [alert, setAlert] = useState({ open: false, message: '', color: '' });
    const [userOptions, setUserOptions] = useState([]);

    useEffect(() => {
        if (Object.values(formReport).some(value => value === ''))
            return;

        const fDate = new Date(formReport.fromDate);
        const tDate = new Date(formReport.toDate);

        const newParams = new URLSearchParams(searchParams);
        newParams.set('fromDate', formReport.fromDate);
        newParams.set('toDate', formReport.toDate);
        navigate('?' + newParams.toString());

        if (fDate > tDate) {
            setAlert({
                open: true,
                message: languaje === "Esp" ? "La fecha de inicio no puede ser mayor a la fecha final." : "The start date cannot be greater than the end date.",
                color: 'red'
            })
            return;
        }

        dispatch(GetClockReport(formReport));
    }, [formReport])

    useEffect(() => {
        if (!alert.open) return;
        const timer = setTimeout(() => {
            setAlert({ open: false, message: '', color: '' });
        }, 5000);
        return () => clearTimeout(timer);
    }, [alert])

    useEffect(() => {
        const newOptions = clockReport ?
            clockReport?.map((user) => ({ key: user.id, name: user.firstName + ' ' + user.lastName }))
            : []
        setUserOptions(newOptions);
    }, [clockReport])

    useEffect(() => {
        if (!formUser.userId) return;
        const newParams = new URLSearchParams(searchParams);
        newParams.set('userId', formUser.userId);
        navigate('?' + newParams.toString());
    }, [formUser])

    const disabledSelect = () => Object.values(formReport).some(value => value === '');

    return (
        <Card className="mt-5">
            <CardBody className="flex flex-col items-stretch gap-2 pb-0" >
                <div className="flex flex-col md:flex-row items-center gap-2 " >
                    <Input
                        type='date'
                        label={languaje === "Esp" ? "Inicio" : "Start"}
                        value={formReport.fromDate}
                        onChange={e => setFormReport({ ...formReport, fromDate: e.target.value })}
                    />
                    <Input
                        type='date'
                        label={languaje === "Esp" ? "Fin" : "End"}
                        value={formReport.toDate}
                        onChange={e => setFormReport({ ...formReport, toDate: e.target.value })}
                    />
                </div>
                {alert.open && (
                    <Alert color={alert.color} >
                        {alert.message}
                    </Alert>
                )}
            </CardBody>
            <CardBody className="flex row items-center gap-2" >
                <ReactSelect
                    options={userOptions}
                    optionValue='key'
                    placeholder={{
                        en: 'Select User',
                        es: 'Seleccionar Usuario'
                    }}
                    className="w-full"
                    form={formUser}
                    setForm={setFormUser}
                    target='userId'
                    disabled={disabledSelect()}
                />
            </CardBody>
        </Card>
    )
}

export default ChecksFilter