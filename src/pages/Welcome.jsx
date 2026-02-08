import React, {useRef} from 'react';
import { useInView } from 'react-intersection-observer';

import Carrucel from '@/components/Carrucel';

import {
  Typography
} from "@material-tailwind/react"

import {
  FaFlagCheckered,
  FaHandsHelping,
  FaMedal,
  FaStar,
  FaRegChartBar,
  FaHandSparkles,
  FaHeart,
  FaFacebook,
  FaInstagram,
  FaWhatsapp
} from 'react-icons/fa'

import {GiMexico} from "react-icons/gi"

//tania Navarro 4433108088 ext 4314 SVK-0202 

const Welcome = () => {

  const ref1 = useRef();
  const [inView1, inView1Ref] = useInView({ });


  const styleAnimated = `transition-all duration-700`;

  const animationClass1 = inView1 ? `opacity-100 left-0`: `opacity-0 left-40 `;

  const numeroTelefono = '+16308424166'; // Número de teléfono o ID de WhatsApp
  const mensaje = 'Hi i wanna know about your handicrafts'; // Mensaje de WhatsApp (opcional)

  const abrirConversacion = () => {
    const url = `https://wa.me/${numeroTelefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };
  return (

    <div >
   
      <nav className={`top-0 absolute z-50 w-full flex flex-wrap items-center justify-between px-2 py-3`}>
        <div className="container px-4 mx-auto flex flex-wrap items-center justify-between">

          <div
            className="flex flex-grow items-cente bg-transparent shadow-none "
          >
            <ul className="flex flex-row list-none ml-auto">
              <li className="flex items-center">
                <a
                  className="text-gray-200 hover:text-gray-400/95 hover:scale-125 transition-all duration-500  px-3 py-4 lg:py-2 flex items-center text-2xl uppercase font-bold"
                  href="https://www.facebook.com/ArtMexImportsCorp"
                >
                  <FaFacebook/>
                </a>
              </li>          
              <li className="flex items-center">
                <a
                  className="text-gray-200 hover:text-gray-400/95 hover:scale-125 transition-all duration-500  px-3 py-4 lg:py-2 flex items-center text-2xl uppercase font-bold"
                  href="https://instagram.com/artmex.imports?igshid=YmMyMTA2M2Y="
                >
                  <FaInstagram/>
                </a>
              </li>          
              <li className="flex items-center" onClick={abrirConversacion}>
                <div
                  className="text-gray-200 hover:cursor-pointer hover:text-gray-400/95 hover:scale-125 transition-all duration-500  px-3 py-4 lg:py-2 flex items-center text-2xl uppercase font-bold"
                >
                  <FaWhatsapp/>
                </div>
              </li>          
            </ul>
          </div>
        </div>
      </nav>

      <main>
        <div
          className="relative pt-16 pb-32 flex content-center items-center justify-center"
          style={{ minHeight: "60vh" }}
        >
          <div
            className="absolute top-0 w-full h-full  bg-cover"
            style={{
              backgroundImage:
                'url("../img/newHero.jpg")'
            }}
          >
            <span
              id="blackOverlay"
              className="w-full h-full absolute opacity-50 bg-black"
            />
          </div>
          <div ref={ref1}  className={`container relative mx-auto ${styleAnimated} ${animationClass1}  `}>
            <div className="items-center flex flex-wrap">
              <div className="w-full lg:w-6/12 px-4 ml-auto mr-auto text-center">
                <div className="">
                  <h1 className="text-pink-500 font-semibold text-5xl">
                    Art•Mex Imports Corp
                  </h1>
                  <p className="m-4 text-lg text-indigo-300">
                  
                    Art•Mex Imports Corp es una empresa comercializadora y exportadora de 
                    Artesanías Mexicanas de calidad y originalidad, que brinda a cada persona que 
                    adquiera los productos en el mercado internacional, un sello único Mexicano con la
                    garantía que cada obra artesanal es un objeto único e incomparable lo que le da un 
                    carácter sumamente especial.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="top-auto bottom-0 left-0 right-0 w-full absolute pointer-events-none overflow-hidden"
            style={{ height: 70 }}
          >
            <svg
              className="absolute bottom-0 overflow-hidden"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
              version="1.1"
              viewBox="0 0 2560 100"
              x={0}
              y={0}
            >
              <polygon
                className="text-gray-300 fill-current"
                points="2560 0 2560 100 0 100"
              />
            </svg>
          </div>
        </div>

      <section className="pb-20 bg-gray-300 -mt-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap">
            <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
              <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                <div className="px-4 py-5 flex-auto">
                  <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-red-400">
                    <FaStar/>
                  </div>
                  <h6 className="text-xl font-semibold">Misión</h6>
                  <p className="mt-2 mb-4 text-gray-600">
                  Exportar artesanías mexicanas; auténticas, únicas e incomparables, elaboradas artesanalmente por productores mexicanos… con el objetivo de promover las tradiciones más allá de las fronteras, conectando a nuestros clientes emocionalmente con el arte mexicano.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-4/12 px-4 text-center">
              <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                <div className="px-4 py-5 flex-auto">
                  <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-blue-400">
                    <FaFlagCheckered />
                  </div>
                  <h6 className="text-xl font-semibold">Visión</h6>
                  <p className="mt-2 mb-4 text-gray-600">
                  Ser un corporativo transnacional con presencia en los mercados internacionales más exigentes, y ser reconocido por la calidad y variedad de nuestros productos artesanales mexicanos.
                  </p>
                </div>
              </div>
            </div>
            <div className="pt-6 w-full md:w-4/12 px-4 text-center">
              <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg">
                <div className="px-4 py-5 flex-auto">
                  <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-green-400">
                    <FaMedal/>
                  </div>
                  <h6 className="text-xl font-semibold">Valores</h6>
                  <p className="mt-2 mb-4 text-gray-600">
                  Honestidad, Calidad en el Producto, Excelente Servicio y Trabajo en Equipo.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center mt-32">
            <div className="w-full md:w-5/12 px-4 mr-auto ml-auto">
              <div className="text-gray-600 p-3 text-2xl text-center inline-flex items-center justify-center w-16 h-16 mb-6 shadow-lg rounded-full bg-gray-100">
                <FaHandsHelping/>
              </div>
              <h3 className="text-3xl mb-2 font-semibold leading-normal">
                Nuestro equipo esta para ayudarte
              </h3>
              <p className="text-lg font-light leading-relaxed mt-4 mb-4 text-gray-700">
              En cada momento especial de tu vida, buscando ofrecerte una experiencia inigualable, porque valoramos la confianza que cada uno de nuestros clientes depositan en nosotros.
              </p>

            </div>
            <div className="w-full md:w-4/12 px-4 mr-auto ml-auto">
              <div className="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded-lg bg-pink-600">
                <picture>
                    <source srcSet="../img/catrina.avif" type="image/avif" />
                    <source srcSet="../img/catrina.webp"  type="image/webp" />
                    <img loading="lazy" src="../img/catrina.jpg"  alt="Catrina" className="align-middle rounded-t-lg"/>
                </picture>
                <blockquote className="relative p-8 mb-4">
                  <svg
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 583 95"
                    className="absolute left-0 w-full block"
                    style={{ height: 95, top: "-94px" }}
                  >
                    <polygon
                      points="-30,95 583,95 583,65"
                      className="text-pink-600 fill-current"
                    />
                  </svg>
                  <h4 className="text-xl font-bold text-white">
                    Una gran variedad
                  </h4>
                  <p className="text-md font-light mt-2 text-white">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                    Labore ea voluptas aliquid atque dolorum cumque facilis. 
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="relative py-20">
        <div
          className="bottom-auto top-0 left-0 right-0 w-full absolute pointer-events-none overflow-hidden -mt-20"
          style={{ height: 80 }}
        >
          <svg
            className="absolute bottom-0 overflow-hidden"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            version="1.1"
            viewBox="0 0 2560 100"
            x={0}
            y={0}
          >
            <polygon
              className="text-white fill-current"
              points="2560 0 2560 100 0 100"
            />
          </svg>
        </div>
        <div className="container mx-auto px-4">
          <div className="items-center flex flex-wrap">
            <div className="w-full md:w-4/12 ml-auto mr-auto px-4">
                <picture>
                    <source srcSet="../img/tarros.avif" type="image/avif" />
                    <source srcSet="../img/tarros.webp"  type="image/webp" />
                    <img loading="lazy" src="../img/tarros.jpg"  alt="Catrina" className="align-middle rounded-t-lg"/>
                </picture>
            </div>
            <div className="w-full md:w-5/12 ml-auto mr-auto px-4">
              <div className="md:pr-12">
                <div className="text-pink-600 p-3 text-2xl text-center inline-flex items-center justify-center w-16 h-16 mb-6 shadow-lg rounded-full bg-pink-300">
                  <FaRegChartBar/>
                </div>
                <h3 className="text-3xl font-semibold">Una empresa en crecimiento</h3>
                <p className="mt-4 text-lg leading-relaxed text-gray-600">
                Es Art•Mex Imports Corp es una comercializadora de Artesanías Mexicanas, en constante crecimiento de calidad y originalidad, que brinda a cada cliente que adquiera nuestros productos en el mercado internacional, la garantía de un sello único mexicano de una obra artesanal que le da un carácter sumamente especial.
                </p>
                <ul className="list-none mt-6">
                  <li className="py-2">
                    <div className="flex items-center">
                      <div>
                        <span className="text-2xl font-semibold inline-block p-2 px-2 uppercase rounded-full text-pink-600 bg-pink-200 mr-3">
                          <FaHandSparkles/>
                        </span>
                      </div>
                      <div>
                        <Typography variant="h6" className="text-indigo-900/70">
                          Productos hechos a mano
                        </Typography>
                      </div>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="flex items-center">
                      <div>
                      <span className="text-2xl font-semibold inline-block p-2 px-2 uppercase rounded-full text-pink-900/70 bg-pink-200 mr-3">
                          <GiMexico/>
                        </span>
                      </div>
                      <div>
                        <Typography variant="h6" className="text-indigo-900/70">100% Mexicanos</Typography>
                      </div>
                    </div>
                  </li>
                  <li className="py-2">
                    <div className="flex items-center">
                      <div>
                      <span className="text-2xl font-semibold inline-block p-2 px-2 uppercase rounded-full text-pink-600 bg-pink-200 mr-3">
                          <FaHeart/>
                        </span>
                      </div>
                      <div>
                        <Typography variant="h6" className="text-indigo-900/70">Hermosos diseños</Typography>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="pt-20 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center text-center mb-24">
            <div className="w-full lg:w-6/12 px-4">
              <h2 className="text-4xl font-semibold">Nuestros Artesanos</h2>
              <p className="text-lg leading-relaxed m-4 text-gray-600">
              Realizan su trabajo a mano o con distintos instrumentos propios de manualidades, por lo que hay que tener manos mágicas para crear productos en los que imprimen un sello especial a cada una de sus creaciones.
              </p>

              <picture>
                    <source srcSet="../img/artesana.avif" type="image/avif" />
                    <source srcSet="../img/artesana.webp"  type="image/webp" />
                    <img loading="lazy" src="../img/artesana.jpg"  alt="Catrina" className="align-middle rounded-t-lg"/>
                </picture>
            </div>
          </div>
          
        </div>
      </section>
      <section className="pb-20 relative block bg-gray-900">
        <div
          className="bottom-auto top-0 left-0 right-0 w-full absolute pointer-events-none overflow-hidden -mt-20"
          style={{ height: 80 }}
        >
          <svg
            className="absolute bottom-0 overflow-hidden"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            version="1.1"
            viewBox="0 0 2560 100"
            x={0}
            y={0}
          >
            <polygon
              className="text-gray-900 fill-current"
              points="2560 0 2560 100 0 100"
            />
          </svg>
        </div>
        <div className="container mx-auto px-4 lg:pt-24 lg:pb-64">
          <div className="flex flex-col text-center justify-center items-center">
            <div className="w-full lg:w-6/12 px-4">
              <h2 className="text-4xl font-semibold text-white">
                Adquiere nuestros productos
              </h2>
              <p className="text-lg leading-relaxed mt-4 mb-4 text-gray-500">
              Cada producto es realizado con el corazón de nuestros artesanos que reflejan las raíces de nuestra cultura mexicana.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="relative block py-24 lg:pt-0 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center lg:-mt-64 -mt-48">
            <div className="w-full lg:w-6/12 px-4">
              <div className="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded-lg bg-gray-300">
                <Carrucel/>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer className="relative bg-gray-300 pt-8 pb-6">
      <div
        className="bottom-auto top-0 left-0 right-0 w-full absolute pointer-events-none overflow-hidden -mt-20"
        style={{ height: 80 }}
      >
        <svg
          className="absolute bottom-0 overflow-hidden"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          version="1.1"
          viewBox="0 0 2560 100"
          x={0}
          y={0}
        >
          <polygon
            className="text-gray-300 fill-current"
            points="2560 0 2560 100 0 100"
          />
        </svg>
      </div>
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-6/12 px-4">
            <h4 className="text-3xl font-semibold">¡Contáctanos!</h4>
            <h5 className="text-lg mt-0 mb-2 text-gray-700">
              Encuentranos en nuestras redes sociales te responderemos lo antes posible.
            </h5>
            <div className="mt-6">
            <ul className="flex flex-row list-none ml-auto">
              <li className="flex items-center">
                <a
                  className="text-gray-700 hover:text-gray-900/95 hover:scale-125 transition-all duration-500  px-3 py-4 lg:py-2 flex items-center text-2xl uppercase font-bold"
                  href="https://www.facebook.com/ArtMexImportsCorp"
                >
                  <FaFacebook/>
                </a>
              </li>          
              <li className="flex items-center">
                <a
                  className="text-gray-700 hover:text-gray-900/95 hover:scale-125 transition-all duration-500  px-3 py-4 lg:py-2 flex items-center text-2xl uppercase font-bold"
                  href="https://instagram.com/artmex.imports?igshid=YmMyMTA2M2Y="
                >
                  <FaInstagram/>
                </a>
              </li>          
              <li className="flex items-center" onClick={abrirConversacion}>
                <div
                  className="text-gray-700 hover:text-gray-900/95 hover:cursor-pointer hover:scale-125 transition-all duration-500  px-3 py-4 lg:py-2 flex items-center text-2xl uppercase font-bold"
                >
                  <FaWhatsapp/>
                </div>
              </li>          
            </ul>

            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-400" />
        <div className="flex flex-wrap items-center md:justify-between justify-center">
          <div className="w-full md:w-4/12 px-4 mx-auto text-center">
            <div className="text-sm text-gray-600 font-semibold py-1">
              Copyright © 2023 Techmind
              .
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
  
  )
}

export default Welcome
