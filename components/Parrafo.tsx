export default function Parrafo({ texto, color, tamaño, fuente }: { texto: string, color: string, tamaño: string, fuente: string }) {
    return (
        <p className={`${color} ${tamaño} ${fuente} mt-4`}>
            {texto}
        </p>
    );
}