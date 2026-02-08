import { Typography } from "@material-tailwind/react";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import LanguajeSelector from "./LanguajeSelector";

export default function ReportsHeader({ loggedIn }) {

    const { languaje, login } = useSelector(state => state)
    console.log(login)
    return (
        <div className="flex w-full justify-between items-center px-6 py-4 max-w-[900px] mx-auto">
            {loggedIn ? (
                <Typography className="capitalize text-xl sm:block text-pink-700">
                    <span className="text-indigo-700">{languaje.value === "En" ? "Hi!" : "Hola!"}</span>
                    {` ${login?.firstName}`}
                </Typography>
            ) : (
                <Typography className="capitalize text-xl sm:block text-indigo-700">
                    {languaje.value === "En" ? "Welcome!" : "Bienvenido!"}
                </Typography>
            )}
            <LanguajeSelector />
        </div>
    )
}

ReportsHeader.propTypes = {
    loggedIn: PropTypes.bool
}
