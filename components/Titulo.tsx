export default function Titulo({ texto, color, tamaño, fuente }: { texto: string, color: string, tamaño: string, fuente: string }) {
    return (
        <h1 className='${color}, ${tamaño}, ${fuente}'>
            {texto}
        </h1>
    )
}