import { formSignInReportInitialState } from "@/data/formInitialStates";
import useAuth from "@/hooks/useAuth";
import { Button, Card, CardBody, CardFooter, CardHeader, Input, Typography } from "@material-tailwind/react";
import { Spinner } from "flowbite-react";
import { useState } from "react";
import { useSelector } from "react-redux";

export default function ReportLoginCard() {

    const { login, loading } = useAuth();
    const { languaje } = useSelector(state => state)

    const [form, setForm] = useState(formSignInReportInitialState)

    const handleValidate = form => {
        return Object.values(form).includes("")
    }

    console.log(loading)

    return (
        <Card className="w-96 mb-20 py-6 shadow-lg">
            <CardHeader className="mt-2 shadow-none" >
                <Typography variant="h4" className="text-pink-700">
                    Iniciar Sesión
                </Typography>

                <Typography color="gray" className="mt-1 text-indigo-900 font-bold text-sm">
                    Ingrese sus credenciales para acceder
                </Typography>
            </CardHeader>
            <CardBody className="flex flex-col gap-5">
                <Input
                    label={languaje.value === 'En' ? 'User Name' : 'Usuario'}
                    placeholder={languaje.value === 'En' ? 'User Name' : 'Usuario'}
                    className="mb-4"
                    color="indigo"
                    name="userName"
                    value={form.userName}
                    onBlur={e => setForm({ ...form, userName: e.target.value().trim() })}
                    onChange={e => setForm({ ...form, userName: e.target.value })}
                />
                <Input
                    label={languaje.value === 'En' ? 'Password' : 'Contraseña'}
                    placeholder={languaje.value === 'En' ? 'Password' : 'Contraseña'}
                    type="password"
                    className="mb-4"
                    color='indigo'
                    name="password"
                    value={form.password}
                    onBlur={e => setForm({ ...form, password: e.target.value().trim() })}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                />
            </CardBody>
            <CardFooter >
                <Button
                    fullWidth
                    className=" bg-indigo-900 text-indigo-50 
                        hover:bg-pink-900 hover:text-pink-50
                        transition-all duration-300 flex flex-row items-center justify-center gap-2"
                    disabled={handleValidate(form) || loading}
                    onClick={() => login(form)}

                >
                    {languaje.value === 'En' ? 'Sign In' : 'Iniciar Sesión'}

                    <span>
                        {loading && <Spinner color="indigo" className="w-4 h-4 font-bold" />}
                    </span>
                </Button>
            </CardFooter>
        </Card>
    )
}
