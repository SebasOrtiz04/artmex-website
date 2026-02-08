import { GetBoxByUid } from "@/redux/actions/boxes/boxesActions";
import { Alert, Typography } from "@material-tailwind/react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

export default function BoxReportDetail() {

    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();

    const { languaje: { value: languaje } } = useSelector(state => state)
    const { boxByUid } = useSelector(state => state.boxControl);

    console.log(boxByUid)

    useEffect(() => {
        const uid = searchParams?.get("uid") || null;
        if (!uid) return
        dispatch(GetBoxByUid(uid))
    }, [searchParams])

    if (!searchParams?.get("uid"))
        return (
            <Alert color="yellow" className="w-full text-xl text-white font-bold uppercase">
                No se ha proporcionado un UID para el reporte de caja.
            </Alert>
        )

    return (
        <>
            <header>
                <Typography variant="h1" color="blue-gray" className="text-2xl text-indigo-900 mb-6">
                    {languaje === 'En' ? 'Box Report ' : 'Reporte de Caja'} - BOX{boxByUid?.id}
                </Typography>
                <Typography variant="lead" color="blue-gray" className=" text-md uppercase">
                    {languaje === 'En' ? 'Products on the box' : 'Productos en la caja'}
                </Typography>
                <Typography variant="paragraph" color="blue-gray" className=" mb-2 font-bold text-indigo-900 uppercase">
                    {(boxByUid?.Boxammounts && boxByUid.Boxammounts.length > 0
                        ? boxByUid.Boxammounts.reduce((sum, { ammount }) => sum + Number(ammount || 0), 0)
                        : 0)} Items
                </Typography>
            </header>

            <ul className="flex flex-col gap-2">
                {(boxByUid?.Boxammounts || []).map(({ Product: { name, imageProduct, tipo, colorPrimario, colorSecundario, id, averageCost }, ammount }, key) => (
                    <li key={key} className="bg-blue-50 p-4 rounded-md w-[min(90vw,600px)] shadow-md">
                        <article className="flex flex-col md:flex-row items-center gap-2">
                            <img src={imageProduct} width={120} className="rounded-md" alt={name.replaceAll("@", " ")} />

                            <div className="flex flex-col gap-2 ml-4">
                                <header>
                                    <Typography variant="h3" className="text-lg text-center text-balance text-indigo-900" >
                                        {name.replaceAll("@", " ")}:
                                    </Typography>
                                </header>

                                <body>
                                    <Typography className="text-indigo-900">
                                        Ref: #{id}
                                    </Typography>
                                    <Typography className="text-indigo-900">
                                        {languaje === 'En' ? 'Description:' : 'Descripción:'} {tipo?.replaceAll("@", "") || ""}
                                    </Typography>

                                    <Typography className="text-indigo-900">
                                        {languaje === "En" ? "Avalible Colors" : "Colores Disponibles"} : {colorPrimario || ""} {colorSecundario || ""}
                                    </Typography>
                                    <Typography className="text-indigo-900">
                                        {languaje === 'En' ? 'Average Cost:' : 'Costo Promedio:'} $ {(averageCost ?? 0).toFixed(2)}
                                    </Typography>
                                    <Typography color="blue-gray" className="text-indigo-900 font-bold">
                                        {languaje === 'En' ? 'Pieces:' : 'Piezas:'} {ammount}
                                    </Typography>
                                </body>
                            </div>
                        </article>
                    </li>
                ))}
            </ul>
        </>
    )
}
