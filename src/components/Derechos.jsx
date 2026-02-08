import { useSelector } from "react-redux"

const Derechos = () => {

  const languaje = useSelector(state => state.languaje)
  return (
    <div className="w-10/12 mx-auto mb-5">
      <p className='font-normal text-indigo-900 w-full text-center lg:text-left py-3.5'>
        {languaje.value === "En" ? "All rights reserved" : "Todos los derechos reservados"} Mistli 2026 &#169;
      </p>
    </div>
  )
}

export default Derechos
