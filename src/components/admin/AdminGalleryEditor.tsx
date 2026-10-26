import {
    ImageIcon,
    Plus,
    Trash2,
} from "lucide-react";

import { AdminImagePickerButton } from "./storage/AdminImagePickerButton";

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
        <div className="mt-8 border-t border-dashed border-[#00f0ff]/20 pt-6">

            {/* ================================= */}
            {/* ENCABEZADO */}
            {/* ================================= */}

            <div className="flex items-start justify-between gap-4">

                <div>
                    <p className="text-xl font-bold uppercase tracking-wider text-white">
                        {title}
                    </p>

                    <p className="er-mono mt-1 text-[11px] leading-5 text-gray-500">
                        La portada se usa como imagen principal. Las demás forman la galería del detalle.
                    </p>
                </div>

                <span className="er-mono shrink-0 text-[9px] text-gray-600">
                    IMG.01
                </span>

            </div>

            <div className="mt-4 flex justify-end">

                <button
                    type="button"
                    onClick={addImage}
                    className="er-cut-sm er-mono inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.5)] transition-colors hover:bg-[#00f0ff]/10"
                >
                    <Plus size={14} />

                    Agregar imagen
                </button>

            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[260px_1fr]">

                {/* ================================= */}
                {/* PORTADA */}
                {/* ================================= */}

                <div>
                    <p className="er-mono mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                        Portada
                    </p>

                    <div
                        className={`er-cut-sm flex ${coverClassName} items-center justify-center bg-[#07070d] p-4 shadow-[inset_0_0_0_1px_rgba(252,238,10,0.35)]`}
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
                                className="text-gray-700"
                            />
                        )}
                    </div>
                </div>

                {/* ================================= */}
                {/* GALERÍA */}
                {/* ================================= */}

                <div>
                    <p className="er-mono mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">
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
                                        className="er-cut-sm bg-[#07070d] p-3 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.2)]"
                                    >
                                        <div className="flex h-40 items-center justify-center bg-[#0b0b14] p-3">
                                            {image ? (
                                                <img
                                                    src={image}
                                                    alt={`${coverAlt || "Producto"} ${index + 2}`}
                                                    className="h-full w-full object-contain"
                                                />
                                            ) : (
                                                <ImageIcon
                                                    size={24}
                                                    className="text-gray-700"
                                                />
                                            )}
                                        </div>

                                        <div className="mt-3 flex gap-2">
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
                                                className="er-input er-mono er-cut-sm w-full min-w-0 px-3 py-2.5 text-xs"
                                            />

                                            <AdminImagePickerButton
                                                label=""
                                                onSelect={(url) =>
                                                    updateImage(index, url)
                                                }
                                                className="px-3"
                                            />
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeImage(
                                                    index
                                                )
                                            }
                                            className="er-mono mt-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#ff2a6d] transition-colors hover:text-white"
                                        >
                                            <Trash2 size={13} />

                                            Eliminar
                                        </button>
                                    </div>
                                )
                            )}
                        </div>
                    ) : (
                        <div className="flex min-h-40 items-center justify-center border border-dashed border-[#00f0ff]/25 bg-[#07070d] p-6 text-center">
                            <p className="er-mono text-xs text-gray-600">
                                &gt; No hay imágenes adicionales
                                <span className="er-blink">_</span>
                            </p>
                        </div>
                    )}
                </div>

            </div>

        </div>
    );
};
