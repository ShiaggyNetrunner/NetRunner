import { RiInstagramFill } from "react-icons/ri";
import { FaTiktok } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

export const navbarLinks = [
    {
        id: 1,
        name: 'Home',
        href: '/'
    },
    {
        id: 2,
        name: 'Juegos',
        href: '/juegos'
    },
    {
        id: 3,
        name: 'Singles',
        href: '/singles'
    },
    {
        id: 4,
        name: 'Productos',
        href: '/productos'
    },
    {
        id: 10,
        name: 'Sobre Nosotros',
        href: '/nosotros'
    },
];

export const socialLinks = [
	{
		id: 1,
		title: 'Instagram',
		href: 'https://www.instagram.com/netrunner_tcg/',
		icon: <RiInstagramFill />,
	},
	{
		id: 2,
		title: 'TikTok',
		href: 'https://www.tiktok.com/@netrunner_tcg',
		icon: <FaTiktok />,
	},
	{
		id: 3,
		title: 'YouTube',
		href: 'https://www.youtube.com/@netrunner_tcg',
		icon: <FaYoutube />,
	},
];

export const helpLinks = [
    {
        id: 1,
        name: 'Preguntas frecuentes',
        href: '/preguntas-frecuentes',
    },
    {
        id: 2,
        name: 'Envíos',
        href: '/envios',
    },
    {
        id: 3,
        name: 'Cambios y devoluciones',
        href: '/cambios-y-devoluciones',
    },
    {
        id: 4,
        name: 'Contacto',
        href: '/contacto',
    },
];
