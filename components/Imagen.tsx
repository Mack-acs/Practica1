export default function Imagen({ url, textoAlternativo, ancho, estilosExtra }: { url: string, textoAlternativo: string, ancho: string, estilosExtra: string }) {
    return (
        <img
            src={url}
            alt={textoAlternativo}
            className={`${ancho} ${estilosExtra} mt-6 rounded-lg`}
        />
    );
}
