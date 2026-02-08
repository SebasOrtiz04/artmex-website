import { Button } from "@material-tailwind/react";

const BotonSencillo = () => {
  return (
    <Button
    className="bg-indigo-900 text-indigo-50 w-full md:w-1/2 lg:w-44
    flex justify-center items-center rounded-md 
    transition-all duration-500 ease-in-out shadow-lg
    hover:bg-pink-900 cursor-pointer hover:text-pink-50"
    >
      Nuevo Usuario
    </Button>
  )
}

export default BotonSencillo
