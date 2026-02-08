

const Loader = () => {
  return (
    <div
    className ="absolute top-0 left-0 w-full h-screen z-10 
    flex justify-center items-center 
    {}"
    >
        <div
        className ="fixed w-full h-screen bg-black opacity-0
        flex justify-center items-center"
        />

        <img src="../img/logo.png" 
        alt="logo" 
        className={`animate-bounce  w-40 h-40 transition-all duration-300 ease-in-out`} 
        />

    </div>
  )
}

export default Loader
