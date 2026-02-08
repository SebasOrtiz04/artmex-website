import ReportLoginView from "@/sections/reports/views/ReportLoginView";
import Metatitle from "@/widgets/layout/metatitle";

export default function LoginReport() {
    return (
        <>
            <Metatitle subtitle="Inicio de Sesión de Reportes" />
            <ReportLoginView />
        </>
    )
}
