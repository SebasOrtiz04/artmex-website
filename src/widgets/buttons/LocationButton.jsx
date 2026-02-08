import { Button } from '@material-tailwind/react'
import React from 'react'
import { useSelector } from 'react-redux'
import {FaMapMarker} from "react-icons/fa"

const LocationButton = () => {

    const languaje = useSelector( state => state.languaje)
    const openGoogleMaps = () => {
        if (!navigator.geolocation) return
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
                window.open(url, '_blank');
            },
            (error) => {
              console.log(error);
            }
        )
    };

return (
    <Button  
      className={`flex items-center gap-2 bg-gray-300 text-indigo-900/80 font-black mt-5`}
      onClick={openGoogleMaps}
    >
      { languaje.value === "En" ? "See my Location" : "Ver mi ubicación"}
      <FaMapMarker className="text-red-700/80 text-xl"/>
    </Button>

  )
}

export default LocationButton