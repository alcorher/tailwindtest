import Image from "next/image";

export default function Home() {
  return (
   
    <main>
      <h1 className=" text-6xl text-red-500 text-shadow-red-500 text-shadow-lg text-center font-bold p-5 bg-red-950">Esto es un titulo</h1>
      <p className="p-5 text-4xl">El titulo tiene las siguientes propiedades:</p>
      <ul className="list-disc list-inside p-5 text-2xl">
        <li>Color de texto: rojo intenso (text-red-500)</li>
        <li>Sombra de texto: sombra roja grande (text-shadow-red-500, text-shadow-lg)</li>
        <li>Fondo: rojo oscuro (bg-red-950)</li>
        <li>Fuente: negrita y grande (font-bold, text-6xl)</li>
      </ul>

      <div className="flex justify-center items-center mt-10">
        <Image
          src='/what-fish-is-this-its-the-spinning-fish-gif-v0-witqxax6q5wc1.webp'
          alt="Ejemplo de imagen"
          width={600}
          height={400}
          className="rounded-lg shadow-lg"
        />
        <div>
          <p className="p-5 text-2xl"> Este div tiene las siguientes propiedades:</p>
        <ul className="list-disc list-inside p-5 text-2xl">
          <li>Flexbox: centrado horizontal y vertical (flex, justify-center, items-center)</li>
          <li>Margen superior (mt-10)</li>
        </ul>
        <p className="p-5 text-2xl"> La imagen tiene las siguientes propiedades:</p>
        <ul className="list-disc list-inside p-5 text-2xl">
          <li>Bordes redondeados (rounded-lg)</li>
          <li>Sombra (shadow-lg)</li>
        </ul>
        </div>
      </div>
      <div className="m-10 p-5 border-4 border-amber-900 bg-amber-500 mt-10 rounded-lg hover:scale-105 hover:bg-blue-300 transition-all duration-300 text-white">
        <p className="text-2xl "> Este div tiene las siguientes propiedades:</p>
        <ul className="list-disc list-inside p-5 text-2xl">
          <li>Borde: 4px sólido de color ámbar oscuro (border-4, border-amber-900)</li>
          <li>Fondo: ámbar claro (bg-amber-500)</li>
          <li>Margen: (m-10)</li>
          <li>Bordes redondeados (rounded-lg)</li>
          <li>Efecto hover: escala al 105% y cambia el fondo a azul (hover:scale-105, hover:bg-blue-300)</li>
          <li>Transición suave para los efectos hover (transition-all, duration-300)</li>
          <li>Color de texto: blanco (text-white)</li>
        </ul>
      </div>
      <div className="p-5">
        <p className="text-2xl"> Las listas tienen las siguientes propiedades:</p>
      <ul className="list-decimal list-inside p-5 text-2xl">
        <li>Estilo de lista: viñetas (list-disc)</li>
        <li>Esta lista tiene (list-decimal) </li>
        <li>Viñetas dentro del padding (list-inside)</li>
        <li>Padding alrededor del texto (p-5)</li>
      </ul>
      </div>
      <div className=" max-w-10/12 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 mt-10 rounded-lg flex items-center justify-center text-white text-2xl font-bold p-5 mx-auto
      hover:hue-rotate-720 hover:rotate-33 hover:scale-105 transition-all duration-5000">
        <p> Este div tiene las siguientes propiedades:</p>
        <ul className="list-disc list-inside p-5 text-2xl">
          <li>Ancho máximo: 10/12 del contenedor padre (max-w-10/12)</li>
          <li>Fondo: degradado de púrpura a rojo (bg-gradient-to-r, from-purple-500, via-pink-500, to-red-500)</li>
          <li>Margen superior (mt-10)</li>
          <li>Bordes redondeados (rounded-lg)</li>
          <li>Flexbox: centrado horizontal y vertical (flex, items-center, justify-center)</li>
          <li>Color de texto: blanco (text-white)</li>
          <li>Tamaño de texto: grande (text-2xl)</li>
          <li>Fuente: negrita (font-bold)</li>
          <li>Padding alrededor del texto (p-5)</li>
          <li>Centrado horizontalmente (mx-auto)</li>

         <h2> Efectos hover:</h2>
          <li>Rotación de tono (hue-rotate-720)</li>
          <li>Rotación (rotate-33)</li>
          <li>Escala al 105% (scale-105)</li>
          <li>Transición suave para los efectos hover (transition-all, duration-5000)</li>
        </ul>
      </div>

      <footer className=" p-5 m-10 bg-gradient-to-r from-green-400 to-blue-500 text-white text-center rounded-lg flex justify-around items-center hover:hue-rotate-34287 transition-all duration-2000">
        <img src="/pie.png" alt="Logo" className=" mb-4 w-32 h-32 -scale-x-100 hover:translate-x-100 hover:hue-rotate-1800 duration-10000" />
        <img src="/image.png" alt="Logo" className=" mb-4 w-32 h-32 hover:hue-rotate-1800 duration-10000" />
        <img src="/pie.png" alt="Logo" className=" mb-4 w-32 h-32" />
      </footer>
    </main>
    
  );
}
