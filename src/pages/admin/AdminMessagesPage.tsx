import { useMemo, useState } from "react";

import {
    Copy,
    Mail,
    MailOpen,
    Reply,
    Search,
    Trash2,
    Users,
} from "lucide-react";

import toast from "react-hot-toast";

import {
    useAdminContactMessages,
    useAdminNewsletterSubscribers,
    useDeleteAdminContactMessage,
    useDeleteAdminNewsletterSubscriber,
    useSetAdminContactMessageRead,
} from "../../hooks/admin/messages/useAdminMessages";

// ==========================================
// MENSAJES
// Mensajes del formulario de Contacto y correos
// suscritos al Newsletter.
// ==========================================

type Tab = "messages" | "subscribers";

type MessageFilter = "all" | "unread";

const formatDate = (value: string) =>
    new Date(value).toLocaleString("es-CL", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

export const AdminMessagesPage = () => {
    // =====================================================
    // DATOS
    // =====================================================

    const {
        data: messages = [],
        isLoading: isMessagesLoading,
        isError: isMessagesError,
    } = useAdminContactMessages();

    const {
        data: subscribers = [],
        isLoading: isSubscribersLoading,
        isError: isSubscribersError,
    } = useAdminNewsletterSubscribers();

    const setRead = useSetAdminContactMessageRead();

    const deleteMessage = useDeleteAdminContactMessage();

    const deleteSubscriber = useDeleteAdminNewsletterSubscriber();

    // =====================================================
    // FILTROS
    // =====================================================

    const [tab, setTab] = useState<Tab>("messages");

    const [messageFilter, setMessageFilter] = useState<MessageFilter>("all");

    const [search, setSearch] = useState("");

    const [confirmId, setConfirmId] = useState<string | null>(null);

    const unreadCount = messages.filter((message) => !message.is_read).length;

    const term = search.trim().toLowerCase();

    const filteredMessages = useMemo(
        () =>
            messages.filter((message) => {
                if (messageFilter === "unread" && message.is_read) {
                    return false;
                }

                if (!term) {
                    return true;
                }

                return [
                    message.name,
                    message.email,
                    message.subject,
                    message.message,
                ].some((value) => value.toLowerCase().includes(term));
            }),
        [messages, messageFilter, term]
    );

    const filteredSubscribers = useMemo(
        () =>
            subscribers.filter((subscriber) =>
                subscriber.email.includes(term)
            ),
        [subscribers, term]
    );

    const changeTab = (value: Tab) => {
        setTab(value);
        setSearch("");
        setConfirmId(null);
    };

    // =====================================================
    // ACCIONES
    // =====================================================

    const toggleRead = async (id: string, isRead: boolean) => {
        try {
            await setRead.mutateAsync({ id, isRead });
        } catch (error) {
            console.error(error);

            toast.error("No se pudo actualizar el mensaje.");
        }
    };

    const handleDeleteMessage = async (id: string) => {
        try {
            await deleteMessage.mutateAsync(id);

            toast.success("Mensaje eliminado.");
        } catch (error) {
            console.error(error);

            toast.error("No se pudo eliminar el mensaje.");
        } finally {
            setConfirmId(null);
        }
    };

    const handleDeleteSubscriber = async (id: string) => {
        try {
            await deleteSubscriber.mutateAsync(id);

            toast.success("Suscriptor eliminado.");
        } catch (error) {
            console.error(error);

            toast.error("No se pudo eliminar el suscriptor.");
        } finally {
            setConfirmId(null);
        }
    };

    const copyEmails = async () => {
        const emails = filteredSubscribers.map((item) => item.email);

        try {
            await navigator.clipboard.writeText(emails.join(", "));

            toast.success(
                `${emails.length} correo${emails.length !== 1 ? "s" : ""} copiado${emails.length !== 1 ? "s" : ""}.`
            );
        } catch {
            toast.error("No se pudieron copiar los correos.");
        }
    };

    // Enlace genérico para pegar al final de cada newsletter
    // enviado a mano (Ley 19.496 art. 28 B: opción de baja).
    const copyUnsubscribeLink = async () => {
        try {
            await navigator.clipboard.writeText(
                `${window.location.origin}/newsletter/baja`
            );

            toast.success("Enlace de baja copiado. Pégalo al final del correo.");
        } catch {
            toast.error("No se pudo copiar el enlace.");
        }
    };

    // =====================================================
    // CLASES REUTILIZABLES
    // =====================================================

    const tabClass = (isActive: boolean) =>
        `er-cut-sm inline-flex items-center gap-2 px-5 py-3 text-base font-bold uppercase tracking-widest transition-colors ${
            isActive
                ? "bg-[#fcee0a] text-black"
                : "text-gray-400 shadow-[inset_0_0_0_1px_rgba(0,240,255,0.35)] hover:text-[#00f0ff]"
        }`;

    const chipClass = (isActive: boolean) =>
        `er-mono er-cut-sm px-3 py-2 text-[10px] uppercase tracking-widest transition-colors ${
            isActive
                ? "bg-[#00f0ff]/15 text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.6)]"
                : "text-gray-500 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] hover:text-white"
        }`;

    const isLoading =
        tab === "messages" ? isMessagesLoading : isSubscribersLoading;

    const isError = tab === "messages" ? isMessagesError : isSubscribersError;

    // =====================================================
    // PÁGINA
    // =====================================================

    return (
        <section className="er-root">

            {/* ================================= */}
            {/* HEADER */}
            {/* ================================= */}

            <div className="mb-8">
                <div className="flex items-center gap-3">
                    <div className="er-hazard h-3 w-16" />

                    <p className="er-mono text-[11px] uppercase tracking-[0.35em] text-[#fcee0a]">
                        NetRunner // Comunicaciones
                    </p>
                </div>

                <h1
                    className="er-glitch mt-3 text-5xl font-bold uppercase tracking-wider text-white sm:text-6xl"
                    data-text="Mensajes"
                >
                    Mensajes
                </h1>

                <p className="er-mono mt-3 text-sm text-gray-400">
                    &gt; Mensajes del formulario de Contacto y suscriptores del
                    Newsletter
                    <span className="er-blink text-[#fcee0a]">_</span>
                </p>
            </div>

            {/* ================================= */}
            {/* PESTAÑAS Y FILTROS */}
            {/* ================================= */}

            <div className="mb-5 flex flex-wrap gap-3">
                <button
                    type="button"
                    onClick={() => changeTab("messages")}
                    className={tabClass(tab === "messages")}
                >
                    <Mail size={16} />
                    Contacto
                    {unreadCount > 0 && (
                        <span className="er-mono bg-[#ff2a6d] px-1.5 text-[11px] leading-5 text-white">
                            {unreadCount}
                        </span>
                    )}
                </button>

                <button
                    type="button"
                    onClick={() => changeTab("subscribers")}
                    className={tabClass(tab === "subscribers")}
                >
                    <Users size={16} />
                    Newsletter
                    <span className="er-mono text-[11px] opacity-70">
                        {subscribers.length}
                    </span>
                </button>
            </div>

            <div className="er-frame er-accent-cyan er-cut mb-5">
                <div className="er-inner er-cut flex flex-col gap-3 p-4 md:flex-row md:items-center">
                    <div className="relative flex-1">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00f0ff]/60"
                        />

                        <input
                            id="admin-messages-search"
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder={
                                tab === "messages"
                                    ? "Buscar por nombre, correo o texto..."
                                    : "Buscar correo..."
                            }
                            className="er-input er-mono er-cut-sm w-full py-3 pl-10 pr-4 text-sm"
                        />
                    </div>

                    {tab === "messages" ? (
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => setMessageFilter("all")}
                                className={chipClass(messageFilter === "all")}
                            >
                                Todos
                            </button>

                            <button
                                type="button"
                                onClick={() => setMessageFilter("unread")}
                                className={chipClass(messageFilter === "unread")}
                            >
                                Sin leer ({unreadCount})
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                onClick={copyEmails}
                                disabled={filteredSubscribers.length === 0}
                                className="er-btn-ghost er-cut-sm er-mono inline-flex items-center justify-center gap-2 px-4 py-3 text-[10px] uppercase tracking-widest disabled:opacity-40"
                            >
                                <Copy size={14} />
                                Copiar correos
                            </button>

                            <button
                                type="button"
                                onClick={copyUnsubscribeLink}
                                title="Pégalo al final de cada newsletter: es obligatorio dar la opción de baja"
                                className="er-btn-ghost er-cut-sm er-mono inline-flex items-center justify-center gap-2 px-4 py-3 text-[10px] uppercase tracking-widest"
                            >
                                <Copy size={14} />
                                Copiar enlace de baja
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* ================================= */}
            {/* CONTENIDO */}
            {/* ================================= */}

            {isLoading ? (
                <p className="er-mono text-sm uppercase tracking-widest text-[#00f0ff]">
                    &gt; Cargando
                    <span className="er-blink">_</span>
                </p>
            ) : isError ? (
                <div className="er-frame er-accent-pink er-cut">
                    <div className="er-inner er-cut p-6">
                        <p className="er-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2a6d]">
                            // Error de sistema
                        </p>

                        <p className="mt-2 text-xl font-bold uppercase tracking-wide text-[#ff2a6d]">
                            No pudimos cargar{" "}
                            {tab === "messages"
                                ? "los mensajes"
                                : "los suscriptores"}
                            .
                        </p>
                    </div>
                </div>
            ) : tab === "messages" ? (
                /* ---------- MENSAJES ---------- */
                filteredMessages.length > 0 ? (
                    <div className="flex flex-col gap-4">
                        {filteredMessages.map((message) => (
                            <article
                                key={message.id}
                                className={`er-frame er-cut ${
                                    message.is_read
                                        ? "er-accent-cyan opacity-75"
                                        : "er-accent-yellow"
                                }`}
                            >
                                <div className="er-inner er-cut p-5 sm:p-6">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-3">
                                                {!message.is_read && (
                                                    <span
                                                        aria-label="Sin leer"
                                                        className="h-2.5 w-2.5 shrink-0 bg-[#fcee0a] shadow-[0_0_8px_#fcee0a]"
                                                    />
                                                )}

                                                <p className="text-xl font-semibold uppercase tracking-wide text-gray-100">
                                                    {message.name}
                                                </p>

                                                <span className="er-mono er-cut-sm bg-[#00f0ff]/10 px-2 py-1 text-[10px] uppercase tracking-widest text-[#00f0ff] shadow-[inset_0_0_0_1px_rgba(0,240,255,0.4)]">
                                                    {message.subject}
                                                </span>
                                            </div>

                                            <p className="er-mono mt-1 break-all text-xs text-gray-500">
                                                {message.email}
                                            </p>
                                        </div>

                                        <p className="er-mono shrink-0 text-[11px] text-gray-600">
                                            {formatDate(message.created_at)}
                                        </p>
                                    </div>

                                    <p className="er-mono mt-4 whitespace-pre-wrap break-words border-t border-dashed border-white/10 pt-4 text-sm leading-7 text-gray-300">
                                        {message.message}
                                    </p>

                                    {/* Acciones */}
                                    <div className="mt-5 flex flex-wrap items-center gap-3">
                                        <a
                                            href={`mailto:${encodeURIComponent(
                                                message.email
                                            )}?subject=${encodeURIComponent(
                                                `Re: ${message.subject} - NetRunner`
                                            )}`}
                                            onClick={() =>
                                                !message.is_read &&
                                                toggleRead(message.id, true)
                                            }
                                            className="er-cut-sm er-mono inline-flex items-center gap-2 bg-[#fcee0a] px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-black transition hover:bg-[#00f0ff]"
                                        >
                                            <Reply size={13} />
                                            Responder
                                        </a>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                toggleRead(
                                                    message.id,
                                                    !message.is_read
                                                )
                                            }
                                            disabled={setRead.isPending}
                                            className="er-mono inline-flex items-center gap-2 px-2 py-2 text-[10px] uppercase tracking-widest text-[#00f0ff] transition-colors hover:text-white disabled:opacity-50"
                                        >
                                            {message.is_read ? (
                                                <Mail size={13} />
                                            ) : (
                                                <MailOpen size={13} />
                                            )}
                                            {message.is_read
                                                ? "Marcar como no leído"
                                                : "Marcar como leído"}
                                        </button>

                                        {confirmId === message.id ? (
                                            <span className="ml-auto flex items-center gap-2">
                                                <span className="er-mono text-[10px] uppercase tracking-widest text-[#ff2a6d]">
                                                    ¿Eliminar?
                                                </span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDeleteMessage(
                                                            message.id
                                                        )
                                                    }
                                                    disabled={
                                                        deleteMessage.isPending
                                                    }
                                                    className="er-cut-sm er-mono bg-[#ff2a6d] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black disabled:opacity-50"
                                                >
                                                    Sí
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setConfirmId(null)
                                                    }
                                                    className="er-mono px-1.5 py-1.5 text-[10px] uppercase tracking-widest text-gray-500 hover:text-white"
                                                >
                                                    No
                                                </button>
                                            </span>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setConfirmId(message.id)
                                                }
                                                className="er-mono ml-auto inline-flex items-center gap-2 px-2 py-2 text-[10px] uppercase tracking-widest text-[#ff2a6d] transition-colors hover:text-white"
                                            >
                                                <Trash2 size={13} />
                                                Eliminar
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="er-frame er-accent-yellow er-cut">
                        <div className="er-inner er-cut p-12 text-center">
                            <Mail size={30} className="mx-auto text-gray-700" />

                            <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                                {messages.length === 0
                                    ? "Aún no hay mensajes"
                                    : "Sin resultados"}
                            </p>

                            <p className="er-mono mt-2 text-xs text-gray-600">
                                &gt;{" "}
                                {messages.length === 0
                                    ? "Aquí llegan los mensajes de la página de Contacto"
                                    : "Prueba con otros filtros"}
                                <span className="er-blink">_</span>
                            </p>
                        </div>
                    </div>
                )
            ) : (
                /* ---------- SUSCRIPTORES ---------- */
                <div className="er-frame er-accent-yellow er-cut">
                    <div className="er-inner er-cut overflow-x-auto">
                        {filteredSubscribers.length > 0 ? (
                            <table className="w-full min-w-[560px]">
                                <thead>
                                    <tr className="border-b border-[#fcee0a]/20 bg-[#fcee0a]/[0.03]">
                                        <th className="er-mono px-5 py-4 text-left text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70">
                                            Correo
                                        </th>

                                        <th className="er-mono px-5 py-4 text-left text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70">
                                            Suscrito el
                                        </th>

                                        <th className="er-mono px-5 py-4 text-right text-[10px] font-normal uppercase tracking-[0.2em] text-[#00f0ff]/70">
                                            Acción
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredSubscribers.map((subscriber) => (
                                        <tr
                                            key={subscriber.id}
                                            className="er-row border-b border-white/5 last:border-0"
                                        >
                                            <td className="px-5 py-4 text-base font-semibold text-gray-100">
                                                {subscriber.email}
                                            </td>

                                            <td className="er-mono px-5 py-4 text-xs text-gray-500">
                                                {formatDate(subscriber.created_at)}
                                            </td>

                                            <td className="px-5 py-4 text-right">
                                                {confirmId === subscriber.id ? (
                                                    <span className="inline-flex items-center gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleDeleteSubscriber(
                                                                    subscriber.id
                                                                )
                                                            }
                                                            disabled={
                                                                deleteSubscriber.isPending
                                                            }
                                                            className="er-cut-sm er-mono bg-[#ff2a6d] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-black disabled:opacity-50"
                                                        >
                                                            Eliminar
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setConfirmId(null)
                                                            }
                                                            className="er-mono px-1.5 py-1.5 text-[10px] uppercase tracking-widest text-gray-500 hover:text-white"
                                                        >
                                                            No
                                                        </button>
                                                    </span>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setConfirmId(
                                                                subscriber.id
                                                            )
                                                        }
                                                        aria-label={`Eliminar ${subscriber.email}`}
                                                        title="Eliminar"
                                                        className="text-[#ff2a6d] transition-colors hover:text-white"
                                                    >
                                                        <Trash2 size={15} />
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="p-12 text-center">
                                <Users
                                    size={30}
                                    className="mx-auto text-gray-700"
                                />

                                <p className="mt-4 text-lg font-bold uppercase tracking-wider text-gray-400">
                                    {subscribers.length === 0
                                        ? "Aún no hay suscriptores"
                                        : "Sin resultados"}
                                </p>

                                <p className="er-mono mt-2 text-xs text-gray-600">
                                    &gt;{" "}
                                    {subscribers.length === 0
                                        ? "Aquí llegan los correos del Newsletter del Home"
                                        : "Prueba con otro correo"}
                                    <span className="er-blink">_</span>
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ================================= */}
            {/* FRANJA INFERIOR */}
            {/* ================================= */}

            <div className="mt-8 flex items-center gap-3">
                <div className="er-hazard h-2 w-24" />

                <div className="h-px flex-1 bg-gradient-to-r from-[#fcee0a]/40 to-transparent" />

                <p className="er-mono text-[9px] uppercase tracking-[0.3em] text-gray-600">
                    NetRunner · Night City Ops
                </p>
            </div>
        </section>
    );
};
