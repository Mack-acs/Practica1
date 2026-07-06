import Titulo from '../components/Titulo';
import Parrafo from '../components/Parrafo';
import Imagen from '../components/Imagen';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 p-10 flex flex-col items-center justify-center">

      <Titulo
        texto="Componentes"
        color="text-emerald-400"
        tamaño="text-5xl"
        fuente="font-bold"
      />

      <Parrafo
        texto="Este es un componente dinámico. El diseño lo recibe por Props."
        color="text-white"
        tamaño="text-xl"
        fuente="font-sans"
      />

      <Imagen
        url="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600"
        textoAlternativo="Código en pantalla"
        ancho="w-96"
        estilosExtra="border-4 border-emerald-500 shadow-lg"
      />

    </main>
  );
}