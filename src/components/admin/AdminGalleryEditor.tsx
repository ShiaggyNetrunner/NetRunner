import {
    ImageIcon,
    Plus,
    Trash2,
} from "lucide-react";

interface AdminGalleryEditorProps {
    title?: string;
    coverImageUrl: string;
    coverAlt: string;
    images: string[];
    onChange: (images: string[]) => void;
    coverClassName?: string;
}

export const AdminGalleryEditor = ({
    title = "Imágenes",
    coverImageUrl,
    coverAlt,
    images,
    onChange,
    coverClassName = "h-64",
}: AdminGalleryEditorProps) => {
    const addImage = () => {
        onChange([
            ...images,
            "",
        ]);
    };

    const updateImage = (
        index: number,
        value: string
    ) => {
        onChange(
            images.map(
                (
                    image,
                    imageIndex
                ) =>
                    imageIndex ===
                    index
                        ? value
                        : image
            )
        );
    };

    const removeImage = (
        index: number
    ) => {
        onChange(
            images.filter(
                (
                    _,
                    imageIndex
                ) =>
                    imageIndex !==
                    index
            )
        );
    };

    return (
        <div className="mt-7 border-t border-white/10 pt-6">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <p className="text-xs font-black uppercase tracking-wider text-gray-300">
                        {title}
                    </p>

                    <p className="mt-1 text-xs text-gray-600">
                        La portada se usa como imagen principal. Las demás forman la galería del detalle.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={addImage}
                    className="inline-flex items-center justify-center gap-2 border border-yellow-400/30 px-4 py-2.5 text-[10px] font-black uppercase tracking-wider text-yellow-400 transition-colors hover:bg-yellow-400 hover:text-black"
                >
                    <Plus size={14} />
                    Agregar imagen
                </button>

            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[260px_1fr]">

                <div>
                    <p className="mb-2 text-[10px] font-black uppercase tracking-wider text-gray-600">
                        Portada
                    </p>

                    <div
                        className={`flex ${coverClassName} items-center justify-center border border-white/10 bg-[#080B0D] p-4`}
                    >
                        {coverImageUrl ? (
                            <img
                                src={coverImageUrl}
                                alt={coverAlt || "Portada"}
                                className="h-full w-full object-contain"
                            />
                        ) : (
                            <ImageIcon
                                size={28}
                                className="text-gray-800"
                            />
                        )}
                    </div>
                </div>

                <div>
                    <p className="mb-2 text-[10px] font-black uppercase tracking-wider text-gray-600">
                        Galería
                    </p>

                    {images.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {images.map(
                                (
                                    image,
                                    index
                                ) => (
                                    <div
                                        key={index}
                                        className="border border-white/10 bg-[#080B0D] p-3"
                                    >
                                        <div className="flex h-40 items-center justify-center border border-white/5 bg-[#0B0E10] p-3">
                                            {image ? (
                                                <img
                                                    src={image}
                                                    alt={`${coverAlt || "Producto"} ${index + 2}`}
                                                    className="h-full w-full object-contain"
                                                />
                                            ) : (
                                                <ImageIcon
                                                    size={24}
                                                    className="text-gray-800"
                                                />
                                            )}
                                        </div>

                                        <input
                                            type="url"
                                            value={image}
                                            onChange={(event) =>
                                                updateImage(
                                                    index,
                                                    event.target.value
                                                )
                                            }
                                            placeholder="https://..."
                                            className="mt-3 w-full border border-white/10 bg-[#101416] px-3 py-2.5 text-xs text-white outline-none placeholder:text-gray-700 focus:border-yellow-400/50"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeImage(
                                                    index
                                                )
                                            }
                                            className="mt-3 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-red-400 hover:text-red-300"
                                        >
                                            <Trash2 size={13} />
                                            Eliminar
                                        </button>
                                    </div>
                                )
                            )}
                        </div>
                    ) : (
                        <div className="flex min-h-40 items-center justify-center border border-dashed border-white/10 bg-[#080B0D] p-6 text-center">
                            <p className="text-xs text-gray-700">
                                No hay imágenes adicionales.
                            </p>
                        </div>
                    )}
                </div>

            </div>

        </div>
    );
};
