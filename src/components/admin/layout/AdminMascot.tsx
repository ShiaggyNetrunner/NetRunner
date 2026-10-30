import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type PointerEvent,
} from "react";

import {
    Bot,
    X,
} from "lucide-react";

import {
    useLocation,
} from "react-router-dom";

import {
    useAdminDashboard,
} from "../../../hooks/admin/dashboard/useAdminDashboard";

import {
    useAdminContactMessages,
} from "../../../hooks/admin/messages/useAdminMessages";

// =====================================================
// CONFIGURACIÓN
// =====================================================

// Sprite con fondo transparente. Si no existe, se muestra un marcador.
const SPRITE_URL = "/img/admin-mascot.webp";

// Hacia dónde mira el sprite original ("right" o "left").
const SPRITE_FACES: "right" | "left" = "left";

// Acercamiento de la cara: imagen y posición de la cara en ella (%).
// Con una imagen solo de la cabeza en alta resolución se ve más nítido.
const CLOSEUP_URL = SPRITE_URL;
const FACE_X = 55;
const FACE_Y = 31;
const CLOSEUP_MS = 2800;

const MASCOT_NAME = "CAPRI";

const STORAGE_KEY = "nr-admin-mascot-hidden";

const WALK_SPEED = 70; // px por segundo
const EDGE = 16;
const SLEEP_AFTER = 90_000;
const BUBBLE_MS = 6500;

const IDLE_LINES = [
    "Escaneando la red… sin ICE a la vista.",
    "Si algo falla, échale la culpa a un daemon.",
    "Precios en CLP, nada de monedas raras por acá.",
    "Yo vigilo el panel, tú vende cartas.",
    "¿Otro café? Yo funciono a pura electricidad.",
    "Recuerda revisar el stock antes del fin de semana.",
];

const CLICK_LINES = [
    "¡Ey! Eso hace cosquillas en el implante.",
    "Conexión neural estable. Sigue trabajando.",
    "¿Necesitas algo? Estoy en línea.",
    "No me hackees, choom.",
    "Ping recibido. Pong.",
];

const DRAG_LINES = [
    "¡Ey, bájame!",
    "Wiii… digo, ¡suéltame!",
    "Esto no estaba en mi protocolo.",
    "¿A dónde me llevas, choom?",
];

const DROP_LINES = [
    "Aterrizaje completado.",
    "Uf. Sigo entera.",
    "La próxima vez avisa.",
];

const DRAG_THRESHOLD = 5; // px antes de considerar que es arrastre
const FALL_MS = 550;

const CLOSEUP_LINES = [
    "¿Sigues ahí, choom?",
    "Te estoy vigilando.",
    "No te duermas en el panel.",
    "Conexión directa. Hola.",
];

// =====================================================
// UTILIDADES
// =====================================================

const random = (min: number, max: number) =>
    min + Math.random() * (max - min);

const pick = <T,>(list: T[]) =>
    list[Math.floor(Math.random() * list.length)];

const plural = (count: number, one: string, many: string) =>
    `${count} ${count === 1 ? one : many}`;

const readHidden = () => {
    try {
        return localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
        return false;
    }
};

const writeHidden = (hidden: boolean) => {
    try {
        localStorage.setItem(STORAGE_KEY, hidden ? "1" : "0");
    } catch {
        // Sin almacenamiento: solo dura la sesión
    }
};

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

interface MascotStats {
    ready: boolean;
    toDispatch: number;
    processing: number;
    outOfStock: number;
    lowStock: number;
    customers: number;
    unread: number;
}

// Frase según la sección actual, usando solo datos ya cargados
const getSectionLine = (pathname: string, stats: MascotStats) => {
    if (!stats.ready) {
        return "Conectando con el panel… dame un segundo.";
    }

    if (pathname.startsWith("/admin/pedidos")) {
        if (stats.toDispatch > 0) {
            return `Hay ${plural(stats.toDispatch, "pedido pagado", "pedidos pagados")} esperando preparación.`;
        }

        return stats.processing > 0
            ? `${plural(stats.processing, "pedido", "pedidos")} en preparación. No olvides el tracking al enviar.`
            : "Cola de pedidos limpia. Buen trabajo.";
    }

    if (
        pathname.startsWith("/admin/productos") ||
        pathname.startsWith("/admin/inventario")
    ) {
        if (stats.outOfStock > 0) {
            return `Ojo: ${plural(stats.outOfStock, "producto sin stock", "productos sin stock")}.`;
        }

        return stats.lowStock > 0
            ? `${plural(stats.lowStock, "producto tiene", "productos tienen")} stock bajo (3 o menos).`
            : "Inventario estable. Nada en rojo.";
    }

    if (pathname.startsWith("/admin/catalogo")) {
        return "Juegos, sets, cartas y sellados: todo el catálogo en un solo nodo.";
    }

    if (pathname.startsWith("/admin/clientes")) {
        return `${plural(stats.customers, "cliente conectado", "clientes conectados")} a la red NetRunner.`;
    }

    if (pathname.startsWith("/admin/mensajes")) {
        return stats.unread > 0
            ? `Tienes ${plural(stats.unread, "mensaje sin leer", "mensajes sin leer")}.`
            : "Bandeja al día. Nadie te está buscando… por ahora.";
    }

    if (pathname.startsWith("/admin/imagenes")) {
        return "Las imágenes de la tienda van en buckets públicos, o no se verán.";
    }

    if (stats.toDispatch > 0) {
        return `Bienvenido de vuelta. ${plural(stats.toDispatch, "pedido espera", "pedidos esperan")} despacho.`;
    }

    if (stats.unread > 0) {
        return `Bienvenido de vuelta. Tienes ${plural(stats.unread, "mensaje nuevo", "mensajes nuevos")}.`;
    }

    return "Bienvenido de vuelta. Todo tranquilo en el panel.";
};

// Alertas que puede soltar mientras pasea
const getAlertLines = (stats: MascotStats) => {
    if (!stats.ready) {
        return [];
    }

    const lines: string[] = [];

    if (stats.toDispatch > 0) {
        lines.push(`Recordatorio: ${plural(stats.toDispatch, "pedido", "pedidos")} por preparar.`);
    }

    if (stats.outOfStock > 0) {
        lines.push(`${plural(stats.outOfStock, "producto", "productos")} sin stock. ¿Reponemos?`);
    }

    if (stats.unread > 0) {
        lines.push(`${plural(stats.unread, "mensaje", "mensajes")} de contacto sin leer.`);
    }

    return lines;
};

// =====================================================
// COMPONENTE
// =====================================================

export const AdminMascot = () => {
    const { pathname } = useLocation();

    const { data: dashboard, isSuccess: dashboardReady } = useAdminDashboard();

    const { data: messages } = useAdminContactMessages();

    const stats: MascotStats = {
        ready: dashboardReady,
        toDispatch: dashboard?.orders.filter((order) => order.status === "confirmed").length ?? 0,
        processing: dashboard?.orders.filter((order) => order.status === "processing").length ?? 0,
        outOfStock: dashboard?.products.filter((product) => product.stock === 0).length ?? 0,
        lowStock: dashboard?.products.filter((product) => product.stock > 0 && product.stock <= 3).length ?? 0,
        customers: dashboard?.customers.length ?? 0,
        unread: messages?.filter((message) => !message.is_read).length ?? 0,
    };

    // Copia para los timers, sin reiniciarlos cada vez que cambian los datos
    const statsRef = useRef(stats);

    useEffect(() => {
        statsRef.current = stats;
    });

    const mascotRef = useRef<HTMLDivElement>(null);

    const [hidden, setHidden] = useState(readHidden);
    const [reducedMotion] = useState(prefersReducedMotion);

    const [x, setX] = useState(() =>
        typeof window === "undefined" ? 0 : window.innerWidth - 160
    );
    const xRef = useRef(x);

    const [duration, setDuration] = useState(0);
    const [facing, setFacing] = useState<"right" | "left">("left");
    const [moving, setMoving] = useState(false);
    const [jumping, setJumping] = useState(false);
    const [glitching, setGlitching] = useState(false);
    const [sleeping, setSleeping] = useState(false);
    const [spriteFailed, setSpriteFailed] = useState(false);
    const [closeUp, setCloseUp] = useState<string | null>(null);

    const [bubble, setBubble] = useState<string | null>(null);
    const bubbleTimer = useRef<number | undefined>(undefined);

    const clickTimes = useRef<number[]>([]);

    // Altura sobre el suelo (0 = abajo, negativo = más arriba)
    const [y, setY] = useState(0);
    const yRef = useRef(0);

    const [dragging, setDragging] = useState(false);
    const [falling, setFalling] = useState(false);

    const dragStart = useRef<{ pointerX: number; pointerY: number; x: number; y: number } | null>(null);
    const didDrag = useRef(false);

    // ==========================================
    // HELPERS
    // ==========================================

    const say = useCallback((text: string, ms = BUBBLE_MS) => {
        window.clearTimeout(bubbleTimer.current);
        setBubble(text);
        bubbleTimer.current = window.setTimeout(() => setBubble(null), ms);
    }, []);

    const maxX = () =>
        window.innerWidth - (mascotRef.current?.offsetWidth ?? 140) - EDGE;

    const minY = () =>
        -(window.innerHeight - (mascotRef.current?.offsetHeight ?? 200) - EDGE);

    const moveTo = (target: number, seconds: number) => {
        setFacing(target > xRef.current ? "right" : "left");
        setDuration(seconds);
        setX(target);
        xRef.current = target;
    };

    useEffect(() => () => window.clearTimeout(bubbleTimer.current), []);

    // ==========================================
    // ACERCAMIENTO DE LA CARA
    // ==========================================

    const startCloseUp = useCallback(() => {
        if (reducedMotion || spriteFailed) {
            return;
        }

        const alerts = getAlertLines(statsRef.current);

        window.clearTimeout(bubbleTimer.current);
        setBubble(null);
        setCloseUp(alerts.length > 0 && Math.random() < 0.5 ? pick(alerts) : pick(CLOSEUP_LINES));
    }, [reducedMotion, spriteFailed]);

    useEffect(() => {
        if (!closeUp) {
            return;
        }

        const timer = window.setTimeout(() => setCloseUp(null), CLOSEUP_MS);

        return () => window.clearTimeout(timer);
    }, [closeUp]);

    // De repente, cada algunos minutos
    useEffect(() => {
        if (hidden || sleeping) {
            return;
        }

        let timer: number | undefined;

        const schedule = () => {
            timer = window.setTimeout(() => {
                if (document.visibilityState === "visible") {
                    startCloseUp();
                }

                schedule();
            }, random(180_000, 360_000));
        };

        schedule();

        return () => window.clearTimeout(timer);
    }, [hidden, sleeping, startCloseUp]);

    // ==========================================
    // PASEO
    // ==========================================

    useEffect(() => {
        if (hidden || sleeping || reducedMotion || dragging) {
            return;
        }

        let timer: number | undefined;

        const nextStep = () => {
            timer = window.setTimeout(() => {
                const target = random(EDGE, Math.max(EDGE, maxX()));
                const distance = Math.abs(target - xRef.current);

                if (distance < 40) {
                    nextStep();
                    return;
                }

                const seconds = distance / WALK_SPEED;

                setMoving(true);
                moveTo(target, seconds);

                timer = window.setTimeout(() => {
                    setMoving(false);
                    nextStep();
                }, seconds * 1000);
            }, random(2500, 6000));
        };

        nextStep();

        return () => {
            window.clearTimeout(timer);
            setMoving(false);
        };
    }, [hidden, sleeping, reducedMotion, dragging]);

    // Mantenerla dentro de la pantalla al cambiar el tamaño
    useEffect(() => {
        const onResize = () => {
            const limit = Math.max(EDGE, maxX());

            if (xRef.current > limit) {
                moveTo(limit, 0);
            }

            if (yRef.current < Math.min(0, minY())) {
                yRef.current = Math.min(0, minY());
                setY(yRef.current);
            }
        };

        onResize();
        window.addEventListener("resize", onResize);

        return () => window.removeEventListener("resize", onResize);
    }, [hidden]);

    // ==========================================
    // COMENTARIOS POR SECCIÓN
    // ==========================================

    useEffect(() => {
        if (hidden) {
            return;
        }

        const timer = window.setTimeout(
            () => say(getSectionLine(pathname, statsRef.current)),
            700
        );

        return () => window.clearTimeout(timer);
    }, [pathname, dashboardReady, hidden, say]);

    // Charla de vez en cuando
    useEffect(() => {
        if (hidden || sleeping) {
            return;
        }

        const interval = window.setInterval(() => {
            const alerts = getAlertLines(statsRef.current);
            const useAlert = alerts.length > 0 && Math.random() < 0.5;

            say(useAlert ? pick(alerts) : pick(IDLE_LINES));
        }, random(35_000, 50_000));

        return () => window.clearInterval(interval);
    }, [hidden, sleeping, say]);

    // ==========================================
    // DORMIR SI NO HAY ACTIVIDAD
    // ==========================================

    useEffect(() => {
        if (hidden) {
            return;
        }

        let lastActivity = Date.now();

        const onActivity = () => {
            lastActivity = Date.now();

            setSleeping((wasSleeping) => {
                if (wasSleeping) {
                    say("¡Ya volví! Sistemas en línea.");
                }

                return false;
            });
        };

        const check = window.setInterval(() => {
            if (Date.now() - lastActivity > SLEEP_AFTER) {
                setSleeping((wasSleeping) => {
                    if (!wasSleeping) {
                        say("Zzz… modo ahorro de energía.", 4000);
                    }

                    return true;
                });
            }
        }, 5000);

        const events = ["pointermove", "pointerdown", "keydown", "scroll"] as const;

        events.forEach((event) =>
            window.addEventListener(event, onActivity, { passive: true })
        );

        return () => {
            window.clearInterval(check);

            events.forEach((event) =>
                window.removeEventListener(event, onActivity)
            );
        };
    }, [hidden, say]);

    // ==========================================
    // INTERACCIÓN
    // ==========================================

    const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
        if (event.button !== 0) {
            return;
        }

        event.currentTarget.setPointerCapture(event.pointerId);

        didDrag.current = false;
        dragStart.current = {
            pointerX: event.clientX,
            pointerY: event.clientY,
            x: xRef.current,
            y: yRef.current,
        };
    };

    const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
        const start = dragStart.current;

        if (!start) {
            return;
        }

        const dx = event.clientX - start.pointerX;
        const dy = event.clientY - start.pointerY;

        if (!didDrag.current) {
            if (Math.hypot(dx, dy) < DRAG_THRESHOLD) {
                return;
            }

            didDrag.current = true;
            setDragging(true);
            setMoving(false);
            say(pick(DRAG_LINES));
        }

        const nextX = Math.min(Math.max(start.x + dx, EDGE), Math.max(EDGE, maxX()));
        const nextY = Math.min(Math.max(start.y + dy, Math.min(0, minY())), 0);

        setDuration(0);
        setX(nextX);
        xRef.current = nextX;
        setY(nextY);
        yRef.current = nextY;
    };

    const handlePointerUp = () => {
        dragStart.current = null;

        if (!didDrag.current) {
            return;
        }

        setDragging(false);

        // Cae de vuelta al suelo
        if (yRef.current < 0) {
            setFalling(true);
            setY(0);
            yRef.current = 0;

            window.setTimeout(() => {
                setFalling(false);
                setJumping(true);
                window.setTimeout(() => setJumping(false), 500);
                say(pick(DROP_LINES));
            }, FALL_MS);
        }
    };

    const handleClick = () => {
        // El clic que termina un arrastre no cuenta
        if (didDrag.current) {
            didDrag.current = false;
            return;
        }

        const now = Date.now();

        clickTimes.current = [...clickTimes.current.filter((time) => now - time < 2000), now];

        // Muchos clics seguidos: se teletransporta con glitch
        if (clickTimes.current.length >= 5 && !reducedMotion) {
            clickTimes.current = [];
            setGlitching(true);
            moveTo(random(EDGE, Math.max(EDGE, maxX())), 0);
            say("¡Demasiados pings! Me reubico…");
            window.setTimeout(() => setGlitching(false), 450);
            return;
        }

        setJumping(true);
        window.setTimeout(() => setJumping(false), 500);
        say(pick(CLICK_LINES));
    };

    const hide = () => {
        writeHidden(true);
        setHidden(true);
        setBubble(null);
    };

    const show = () => {
        writeHidden(false);
        setHidden(false);
    };

    // ==========================================
    // RENDER
    // ==========================================

    if (hidden) {
        return (
            <button
                type="button"
                onClick={show}
                className="er-mascot-summon er-cut-sm er-mono"
                aria-label={`Mostrar a ${MASCOT_NAME}`}
            >
                <Bot size={14} />
                {MASCOT_NAME}
            </button>
        );
    }

    const flipped = facing !== SPRITE_FACES;
    const bubbleSide = x > window.innerWidth / 2 ? "is-right" : "is-left";

    // Se inclina hacia donde avanza
    const lean = moving ? (facing === "right" ? "7deg" : "-7deg") : "0deg";

    // Si la suben mucho, el globo va debajo para no salirse de la pantalla
    const bubbleBelow = y < -window.innerHeight * 0.5;

    return (
        <>
        {/* ================================= */}
        {/* ACERCAMIENTO A PANTALLA */}
        {/* ================================= */}

        {closeUp && (
            <div className="er-mascot-closeup" aria-hidden="true">
                <div
                    className="er-mascot-closeup-face"
                    style={{
                        "--er-face-x": `${flipped ? 100 - FACE_X : FACE_X}%`,
                        "--er-face-y": `${FACE_Y}%`,
                    } as CSSProperties}
                >
                    <img
                        src={CLOSEUP_URL}
                        alt=""
                        draggable={false}
                        className={flipped ? "is-flipped" : ""}
                    />
                </div>

                <p className="er-mascot-closeup-text er-mono">
                    {closeUp}
                </p>
            </div>
        )}

        <div
            ref={mascotRef}
            className={`er-mascot ${glitching ? "er-mascot-glitch" : ""} ${closeUp ? "is-away" : ""} ${dragging ? "is-dragging" : ""} ${falling ? "is-falling" : ""}`}
            style={{
                transform: `translate(${x}px, ${y}px)`,
                transitionDuration: falling ? `${FALL_MS}ms` : `${duration}s`,
            }}
        >
            {/* ================================= */}
            {/* GLOBO DE DIÁLOGO */}
            {/* ================================= */}

            <div role="status" aria-live="polite">
                {bubble && (
                    <div className={`er-mascot-bubble ${bubbleSide} ${bubbleBelow ? "is-below" : ""} er-frame er-accent-cyan er-cut-sm`}>
                        <div className="er-inner er-cut-sm px-3 py-2">
                            <p className="er-mono text-[10px] uppercase tracking-[0.25em] text-[#00f0ff]">
                                {MASCOT_NAME}.exe
                            </p>

                            <p className="mt-1 text-sm font-semibold leading-snug text-white">
                                {bubble}
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* ================================= */}
            {/* OCULTAR */}
            {/* ================================= */}

            <button
                type="button"
                onClick={hide}
                className="er-mascot-close"
                aria-label={`Ocultar a ${MASCOT_NAME}`}
                title="Ocultar"
            >
                <X size={12} />
            </button>

            {/* ================================= */}
            {/* PERSONAJE */}
            {/* ================================= */}

            <button
                type="button"
                onClick={handleClick}
                onDoubleClick={startCloseUp}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`er-mascot-body ${jumping ? "er-mascot-jump" : ""}`}
                style={{ "--er-lean": lean } as CSSProperties}
                aria-label={`${MASCOT_NAME}, mascota del panel. Arrástrala para moverla; doble clic para acercarla.`}
            >
                <span className={`er-mascot-bob ${moving ? "er-mascot-walk" : ""} ${sleeping ? "er-mascot-sleep" : ""}`}>
                    {spriteFailed ? (
                        <span className="er-mascot-placeholder er-cut-sm er-mono">
                            {MASCOT_NAME}
                            <br />
                            sin sprite
                        </span>
                    ) : (
                        <span className={`er-mascot-flip ${flipped ? "is-flipped" : ""}`}>
                            <img
                                src={SPRITE_URL}
                                alt=""
                                draggable={false}
                                onError={() => setSpriteFailed(true)}
                                className="er-mascot-sprite"
                            />

                            {/* Copia que aparece en franjas para el glitch */}
                            <img
                                src={SPRITE_URL}
                                alt=""
                                draggable={false}
                                className="er-mascot-ghost"
                            />
                        </span>
                    )}
                </span>
            </button>
        </div>
        </>
    );
};
