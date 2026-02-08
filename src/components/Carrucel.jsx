import { Carousel } from "@material-tailwind/react";
 
export default function Carrucel() {


    const images = [
        "quetzalcoatl",
        "tarros",
        "canasta",
        "cantaritos",
        "catrina",
        "cazuela",
        "tazas"
    ]
  return (
    <Carousel className="rounded-xl bg-black/0" autoplay loop>
        {
            images.map( (el,key) => (
                
                <picture className="bg-black" key={key}>
                    <source srcSet={`../img/${el}.avif`} type="image/avif" />
                    <source srcSet={`../img/${el}.webp`}   type="image/webp" />
                    <img src={`../img/${el}.jpg`} loading="lazy"  alt={el} className="align-middle rounded-t-lg h-[70vh] w-full bg-cover"/>
                </picture>

            )) 
        }

    </Carousel>
  );
}