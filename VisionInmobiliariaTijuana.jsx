import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  FileText,
  Calculator,
  Users,
  Video,
  Search,
  SlidersHorizontal,
  LayoutGrid,
  Map as MapIcon,
  Plus,
  Minus,
  Crosshair,
  CheckCircle2,
  AlertTriangle,
  X,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  UserPlus,
  BookOpen,
  Home,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  Scale,
  ClipboardCheck,
  Edit3,
  Upload,
  Share2,
  Briefcase,
  Trash2,
  LogOut,
  RotateCcw,
  Layers,
  KeyRound,
  Send,
} from "lucide-react";

/**
 * Paleta oficial @vision_arena_azul:
 * - Arena suave: #F7F3EB y #EFE6D5
 * - Tarjetas claras: #FCFBF8
 * - Azul pizarra oscuro: #16324F / #0F243A
 * - Oro metálico 24k: #C89D3C / #E6C26B
 */
const PALETTE = {
  sandBase: "#F7F3EB",
  sandWarm: "#EFE6D5",
  cardSurface: "#FCFBF8",
  slateNavy: "#16324F",
  slateNavyDeep: "#0F243A",
  gold24k: "#C89D3C",
  goldLight: "#E6C26B",
  borderSand: "#DFD3BE",
  textPrimary: "#13293D",
  textMuted: "#52657A",
};

const STORAGE_KEYS = {
  properties: "vision_tij_properties_v2",
  users: "vision_tij_users_v2",
  session: "vision_tij_session_v2",
  deviceSavedCreds: "vision_tij_device_creds_v2",
  leads: "vision_tij_leads_v2",
  captures: "vision_tij_captures_v2",
  blogPosts: "vision_tij_blog_v2",
  notaries: "vision_tij_notaries_v2",
  contractTemplate: "vision_tij_contract_tpl_v2",
};

// Codificación/ofuscación local para credenciales guardadas en este dispositivo (no criptografía de servidor)
function encodeDeviceCreds(username, password) {
  try {
    const payload = JSON.stringify({ u: username, p: password, savedAt: Date.now() });
    return btoa(unescape(encodeURIComponent(payload)));
  } catch {
    return "";
  }
}

function decodeDeviceCreds(raw) {
  if (!raw || typeof raw !== "string") return null;
  try {
    const json = decodeURIComponent(escape(atob(raw)));
    const parsed = JSON.parse(json);
    if (parsed && typeof parsed.u === "string" && typeof parsed.p === "string") {
      return { username: parsed.u, password: parsed.p };
    }
    return null;
  } catch {
    return null;
  }
}

function formatMoney(amount, currency = "MXN") {
  const num = Number(amount || 0);
  return `${num.toLocaleString("es-MX")} ${currency}`;
}

function safeLoad(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeSave(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignorar errores de cuota de almacenamiento
  }
}

// Logotipo SVG oficial en oro metálico 24k
function VisionLogo({ size = 44, showSubtext = true }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-label="Logotipo VISIÓN Inmobiliaria Tijuana"
      >
        <defs>
          <linearGradient id="gold24kGrad" x1="12" y1="10" x2="88" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D982" />
            <stop offset="48%" stopColor="#C89D3C" />
            <stop offset="100%" stopColor="#946B18" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="94"
          height="94"
          rx="18"
          fill="#0F243A"
          stroke="url(#gold24kGrad)"
          strokeWidth="2.5"
        />
        <circle cx="50" cy="34" r="10" fill="url(#gold24kGrad)" />
        <g stroke="url(#gold24kGrad)" strokeWidth="2.2" strokeLinecap="round">
          <line x1="50" y1="13" x2="50" y2="20" />
          <line x1="34" y1="18" x2="38" y2="23" />
          <line x1="66" y1="18" x2="62" y2="23" />
          <line x1="25" y1="30" x2="31" y2="32" />
          <line x1="75" y1="30" x2="69" y2="32" />
          <line x1="29" y1="42" x2="35" y2="39" />
          <line x1="71" y1="42" x2="65" y2="39" />
        </g>
        <path
          d="M33 49L50 37L67 49V66H33V49Z"
          fill="#0F243A"
          stroke="url(#gold24kGrad)"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M46 66V55C46 52.8 47.8 51 50 51C52.2 51 54 52.8 54 55V66"
          stroke="url(#gold24kGrad)"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M24 68C33 62 42 73 51 67C60 61 68 71 77 65"
          stroke="url(#gold24kGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M17 22L50 84L83 22"
          stroke="url(#gold24kGrad)"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="leading-tight">
        <div className="font-serif text-base sm:text-lg font-bold tracking-wide text-[#F7F3EB]">
          VISIÓN <span className="text-[#E6C26B] font-semibold">Inmobiliaria Tijuana</span>
        </div>
        {showSubtext && (
          <div className="text-[11px] tracking-wider uppercase text-[#DFD3BE]">
            RED VISION inmobiliaria • Lic. Adriana Arroyo • Fol. TIJ20260041
          </div>
        )}
      </div>
    </div>
  );
}

const INITIAL_USERS = [
  {
    id: "USR-DIR-01",
    nombre: "Lic. Adriana Arroyo",
    usuario: "adrianadirectora",
    password: "", // Nunca precargada ni expuesta en UI
    rol: "Directora",
    folio: "TIJ20260041",
    telefono: "664 797 6755",
    correo: "lic.adrianainmobiliaria@gmail.com",
    estado: "Aprobado",
    bolsaInmobiliaria: true,
    comisionCompartidaPct: 50,
    permisos: {
      verInventarioExterno: true,
      publicarPropiedades: true,
      gestionarFueraBolsa: true,
      editarPermisos: true,
      verDatosSensibles: true,
    },
  },
  {
    id: "USR-ASE-02",
    nombre: "Sofía Castellanos",
    usuario: "sofiacomercial",
    password: "",
    rol: "Asesor",
    folio: "ASE-TIJ-02",
    telefono: "664 312 4419",
    correo: "sofia.visiontij@ejemplo.mx",
    estado: "Aprobado",
    bolsaInmobiliaria: true,
    comisionCompartidaPct: 35,
    permisos: {
      verInventarioExterno: true,
      publicarPropiedades: true,
      gestionarFueraBolsa: false,
      editarPermisos: false,
      verDatosSensibles: true,
    },
  },
  {
    id: "USR-COL-03",
    nombre: "Javier Espinoza",
    usuario: "javiercampo",
    password: "",
    rol: "Colaborador",
    folio: "COL-TIJ-03",
    telefono: "664 509 8820",
    correo: "javier.visiontij@ejemplo.mx",
    estado: "Aprobado",
    bolsaInmobiliaria: true,
    comisionCompartidaPct: 25,
    permisos: {
      verInventarioExterno: false,
      publicarPropiedades: false,
      gestionarFueraBolsa: false,
      editarPermisos: false,
      verDatosSensibles: false,
    },
  },
  {
    id: "USR-AGT-04",
    nombre: "Mtro. Carlos Mendoza",
    usuario: "carlosagente",
    password: "",
    rol: "Agente Profesional",
    folio: "LIC-BC-2026-884",
    telefono: "664 810 2290",
    correo: "carlos.agente@ejemplo.mx",
    estado: "Aprobado",
    bolsaInmobiliaria: true,
    comisionCompartidaPct: 40,
    permisos: {
      verInventarioExterno: true,
      publicarPropiedades: true,
      gestionarFueraBolsa: false,
      editarPermisos: false,
      verDatosSensibles: false,
    },
  },
  {
    id: "USR-PER-05",
    nombre: "Ing. Arq. Patricia Valdés",
    usuario: "patriciaperito",
    password: "",
    rol: "Perito",
    folio: "PER-VAL-TIJ-109",
    telefono: "664 622 7731",
    correo: "patricia.perito@ejemplo.mx",
    estado: "Aprobado",
    bolsaInmobiliaria: false,
    comisionCompartidaPct: 0,
    permisos: {
      verInventarioExterno: true,
      publicarPropiedades: false,
      gestionarFueraBolsa: false,
      editarPermisos: false,
      verDatosSensibles: true,
    },
  },
];

const INITIAL_PROPERTIES = [
  {
    id: "PROP-TIJ-104",
    titulo: "Residencia Ejecutiva en Renta — Chapultepec / Hipódromo",
    operacion: "Renta",
    tipo: "Residencia",
    municipio: "Tijuana",
    zona: "Chapultepec",
    colonia: "Chapultepec / Hipódromo",
    precio: 28000,
    moneda: "MXN",
    periodo: "/ mes",
    terrenoM2: 200,
    construccionM2: 220,
    recamaras: 3,
    banos: 3,
    estacionamientos: 2,
    estatus: "Disponible próximamente",
    bolsaInmobiliaria: true,
    comisionPorcentaje: 4,
    propietarioId: "USR-DIR-01",
    asesorAsignado: "Lic. Adriana Arroyo",
    visibilidad: {
      direccionExacta: "Asesor",
      claveCatastral: "Solo Directora",
      folioReal: "Solo Directora",
      partida: "Solo Directora",
      colindancias: "Asesor",
      etapaInfonavit: "Asesor",
    },
    datosPrivados: {
      direccionExacta: "Blvd. Agua Caliente / Privada Chapultepec #412, Tijuana, B.C.",
      claveCatastral: "CH-412-098-11",
      folioReal: "FR-TIJ-884120",
      partida: "P-10492-2025",
      colindancias: "Norte 10m con Privada; Sur 10m con área común; Oriente 20m; Poniente 20m.",
      etapaInfonavit: "Operación patrimonial / avalúo vigente",
    },
    googleMapsPinUrl: "https://maps.google.com/?q=32.5112,-117.0085",
    century21RefUrl: "https://www.century21mexico.com/propiedades/tijuana-baja-california",
    videoLinks: [
      { canal: "Facebook Reel", url: "https://facebook.com/reel/vision-tijuana-104" },
      { canal: "Instagram Reel", url: "https://instagram.com/reel/vision-tijuana-104" },
    ],
    imagenes: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    ],
    mapX: 44,
    mapY: 43,
    descripcion:
      "Residencia en zona consolidada de Tijuana con acceso ágil hacia Zona Río e Hipódromo. Se coordina visita previa verificación de perfil.",
    reelGuion:
      "Voz en off (sin rostro): 'En Chapultepec, Tijuana, residencia de 220 m² cerca de Hipódromo y Zona Río. Agenda con validación previa.'",
  },
  {
    id: "PROP-TIJ-101",
    titulo: "Residencia en Privada — Casa Blanca / Las Torres",
    operacion: "Venta",
    tipo: "Casa",
    municipio: "Tijuana",
    zona: "Casa Blanca",
    colonia: "Casa Blanca / Las Torres",
    precio: 2350000,
    moneda: "MXN",
    periodo: "",
    terrenoM2: 135,
    construccionM2: 148,
    recamaras: 3,
    banos: 2.5,
    estacionamientos: 2,
    estatus: "Disponible",
    bolsaInmobiliaria: true,
    comisionPorcentaje: 5,
    propietarioId: "USR-DIR-01",
    asesorAsignado: "Sofía Castellanos",
    visibilidad: {
      direccionExacta: "Asesor",
      claveCatastral: "Solo Directora",
      folioReal: "Solo Directora",
      partida: "Solo Directora",
      colindancias: "Asesor",
      etapaInfonavit: "Asesor",
    },
    datosPrivados: {
      direccionExacta: "Privada Las Torres #88, Casa Blanca, Tijuana, B.C.",
      claveCatastral: "CB-880-304-07",
      folioReal: "FR-TIJ-773019",
      partida: "P-08831-2024",
      colindancias: "Norte 7.5m con calle interna; Sur 7.5m con lote 19; Oriente 18m; Poniente 18m.",
      etapaInfonavit: "Pre-calificación MUO 1060+ y avalúo listo para notaría",
    },
    googleMapsPinUrl: "https://maps.google.com/?q=32.4875,-116.9240",
    century21RefUrl: "https://www.century21mexico.com/propiedades/tijuana-baja-california",
    videoLinks: [
      { canal: "Instagram Reel", url: "https://instagram.com/reel/vision-casablanca-101" },
    ],
    imagenes: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    ],
    mapX: 64,
    mapY: 63,
    descripcion:
      "Casa en privada con acceso controlado en el corredor Casa Blanca / Las Torres. Apta para crédito Infonavit (MUO), Cofinavit, bancario o contado.",
    reelGuion:
      "Voz en off (sin rostro): 'Entre Casa Blanca y Las Torres, vivienda en privada de 148 m² con opción Infonavit o crédito bancario.'",
  },
  {
    id: "PROP-TIJ-102",
    titulo: "Casa Remodelada en Privada — El Florido",
    operacion: "Venta",
    tipo: "Casa",
    municipio: "Tijuana",
    zona: "El Florido",
    colonia: "El Florido / Zona Este",
    precio: 1850000,
    moneda: "MXN",
    periodo: "",
    terrenoM2: 120,
    construccionM2: 135,
    recamaras: 3,
    banos: 2,
    estacionamientos: 2,
    estatus: "En proceso de renta",
    bolsaInmobiliaria: false,
    comisionPorcentaje: 5,
    propietarioId: "USR-ASE-02",
    asesorAsignado: "Sofía Castellanos",
    visibilidad: {
      direccionExacta: "Solo Directora",
      claveCatastral: "Solo Directora",
      folioReal: "Solo Directora",
      partida: "Solo Directora",
      colindancias: "Solo Directora",
      etapaInfonavit: "Asesor",
    },
    datosPrivados: {
      direccionExacta: "Circuito El Florido #219, Tijuana, B.C.",
      claveCatastral: "FL-219-550-02",
      folioReal: "FR-TIJ-652910",
      partida: "P-05120-2023",
      colindancias: "Norte 6.67m; Sur 6.67m; Oriente 18m; Poniente 18m.",
      etapaInfonavit: "Revisión de liberación de gravamen y expediente notarial",
    },
    googleMapsPinUrl: "https://maps.google.com/?q=32.4750,-116.8690",
    century21RefUrl: "https://www.century21mexico.com/propiedades/tijuana-baja-california",
    videoLinks: [
      { canal: "Facebook Reel", url: "https://facebook.com/reel/vision-florido-102" },
    ],
    imagenes: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
    ],
    mapX: 80,
    mapY: 75,
    descripcion:
      "Propiedad remodelada en El Florido con seguimiento documental y estatus de operación actualizado.",
    reelGuion:
      "Voz en off (sin rostro): 'En El Florido, Tijuana: espacios remodelados y acompañamiento notarial en cada etapa.'",
  },
  {
    id: "PROP-TIJ-103",
    titulo: "Terreno Habitacional — 2 min de Casa Blanca y Las Torres",
    operacion: "Venta",
    tipo: "Terreno",
    municipio: "Tijuana",
    zona: "Casa Blanca",
    colonia: "Cerca de Casa Blanca y Las Torres",
    precio: 1120000,
    moneda: "MXN",
    periodo: "",
    terrenoM2: 180,
    construccionM2: 0,
    recamaras: 0,
    banos: 0,
    estacionamientos: 2,
    estatus: "Disponible",
    bolsaInmobiliaria: true,
    comisionPorcentaje: 6,
    propietarioId: "USR-DIR-01",
    asesorAsignado: "Lic. Adriana Arroyo",
    visibilidad: {
      direccionExacta: "Asesor",
      claveCatastral: "Solo Directora",
      folioReal: "Solo Directora",
      partida: "Solo Directora",
      colindancias: "Asesor",
      etapaInfonavit: "Asesor",
    },
    datosPrivados: {
      direccionExacta: "Fracción San Antonio / 2 min Casa Blanca y Las Torres, Tijuana, B.C.",
      claveCatastral: "CB-180-901-14",
      folioReal: "FR-TIJ-910442",
      partida: "P-11904-2026",
      colindancias: "Norte 10m; Sur 10m; Oriente 18m; Poniente 18m.",
      etapaInfonavit: "Terreno / crédito directo o contado con escritura",
    },
    googleMapsPinUrl: "https://maps.google.com/?q=32.4910,-116.9180",
    century21RefUrl: "https://www.century21mexico.com/propiedades/tijuana-baja-california",
    videoLinks: [
      { canal: "Instagram Reel", url: "https://instagram.com/reel/vision-terreno-103" },
    ],
    imagenes: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    ],
    mapX: 69,
    mapY: 57,
    descripcion:
      "Terreno de 180 m² a 2 minutos de Casa Blanca y Las Torres con acceso rápido y proyección patrimonial en Tijuana.",
    reelGuion:
      "Voz en off (sin rostro): 'A 2 minutos de Casa Blanca y Las Torres: 180 m² para proyecto habitacional en Tijuana.'",
  },
  {
    id: "PROP-TIJ-105",
    titulo: "Departamento en Renta — Zona Río / Paseo de los Héroes",
    operacion: "Renta",
    tipo: "Departamento",
    municipio: "Tijuana",
    zona: "Zona Río",
    colonia: "Zona Río Tijuana",
    precio: 22500,
    moneda: "MXN",
    periodo: "/ mes",
    terrenoM2: 95,
    construccionM2: 95,
    recamaras: 2,
    banos: 2,
    estacionamientos: 1,
    estatus: "Contrato por vencer",
    bolsaInmobiliaria: true,
    comisionPorcentaje: 4,
    propietarioId: "USR-DIR-01",
    asesorAsignado: "Lic. Adriana Arroyo",
    visibilidad: {
      direccionExacta: "Asesor",
      claveCatastral: "Solo Directora",
      folioReal: "Solo Directora",
      partida: "Solo Directora",
      colindancias: "Solo Directora",
      etapaInfonavit: "Asesor",
    },
    datosPrivados: {
      direccionExacta: "Av. Paseo de los Héroes #1050, Zona Río, Tijuana, B.C.",
      claveCatastral: "ZR-105-412-09",
      folioReal: "FR-TIJ-551092",
      partida: "P-04321-2024",
      colindancias: "Unidad 4B, nivel 4, con cajón asignado.",
      etapaInfonavit: "Contrato vigente próximo a vencer; lista de espera calificada",
    },
    googleMapsPinUrl: "https://maps.google.com/?q=32.5268,-117.0182",
    century21RefUrl: "https://www.century21mexico.com/propiedades/tijuana-baja-california",
    videoLinks: [],
    imagenes: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    ],
    mapX: 38,
    mapY: 29,
    descripcion:
      "Departamento en Zona Río con conectividad directa a garitas y vialidades principales. Estatus de contrato próximo a vencer.",
    reelGuion:
      "Voz en off (sin rostro): 'En Zona Río, Tijuana: ubicación céntrica con seguimiento puntual de disponibilidad.'",
  },
  {
    id: "PROP-TIJ-106",
    titulo: "Casa Familiar — Playas de Tijuana Sección Costa",
    operacion: "Renta",
    tipo: "Casa",
    municipio: "Tijuana",
    zona: "Playas de Tijuana",
    colonia: "Playas de Tijuana",
    precio: 24000,
    moneda: "MXN",
    periodo: "/ mes",
    terrenoM2: 160,
    construccionM2: 155,
    recamaras: 3,
    banos: 2,
    estacionamientos: 2,
    estatus: "Rentada",
    bolsaInmobiliaria: false,
    comisionPorcentaje: 4,
    propietarioId: "USR-DIR-01",
    asesorAsignado: "Lic. Adriana Arroyo",
    visibilidad: {
      direccionExacta: "Solo Directora",
      claveCatastral: "Solo Directora",
      folioReal: "Solo Directora",
      partida: "Solo Directora",
      colindancias: "Solo Directora",
      etapaInfonavit: "Solo Directora",
    },
    datosPrivados: {
      direccionExacta: "Paseo Ensenada #612, Playas de Tijuana, B.C.",
      claveCatastral: "PT-612-201-05",
      folioReal: "FR-TIJ-332190",
      partida: "P-02987-2023",
      colindancias: "Frente 8m sobre vialidad local; fondo 20m.",
      etapaInfonavit: "Rentada con contrato vigente",
    },
    googleMapsPinUrl: "https://maps.google.com/?q=32.5335,-117.1225",
    century21RefUrl: "https://www.century21mexico.com/propiedades/tijuana-baja-california",
    videoLinks: [],
    imagenes: [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80",
    ],
    mapX: 16,
    mapY: 56,
    descripcion:
      "Propiedad ubicada en Playas de Tijuana actualmente rentada; disponible para consulta de referencia de mercado.",
    reelGuion:
      "Voz en off (sin rostro): 'En Playas de Tijuana, referencia de mercado y administración profesional.'",
  },
];

const INITIAL_LEADS = [
  {
    id: "LEAD-TIJ-01",
    nombre: "Valeria Soto",
    canal: "WhatsApp",
    telefono: "664 310 8821",
    interes: "PROP-TIJ-101 • Casa Blanca / Las Torres",
    presupuesto: 2350000,
    ingresoMensual: 54000,
    deudaMensual: 8500,
    puntajeMuo: 1090,
    mopScore: 1,
    buroAlCorriente: true,
    asesor: "Sofía Castellanos",
    etapa: "Pre-Calificado MUO",
    notas: "Solicitó ubicación y recorrido; cumple requisitos iniciales.",
  },
  {
    id: "LEAD-TIJ-02",
    nombre: "Rodrigo Beltrán",
    canal: "Facebook",
    telefono: "664 592 4410",
    interes: "PROP-TIJ-103 • Terreno cerca de Casa Blanca y Las Torres",
    presupuesto: 1150000,
    ingresoMensual: 29000,
    deudaMensual: 14500,
    puntajeMuo: 940,
    mopScore: 4,
    buroAlCorriente: false,
    asesor: "Lic. Adriana Arroyo",
    etapa: "En Revisión / Filtro",
    notas: "DTI elevado y MOP 4; requiere orientación previa.",
  },
  {
    id: "LEAD-TIJ-03",
    nombre: "Daniela Ríos",
    canal: "Instagram",
    telefono: "664 701 1934",
    interes: "PROP-TIJ-104 • Chapultepec / Hipódromo",
    presupuesto: 28000,
    ingresoMensual: 78000,
    deudaMensual: 9000,
    puntajeMuo: 1120,
    mopScore: 1,
    buroAlCorriente: true,
    asesor: "Lic. Adriana Arroyo",
    etapa: "Cita Agendada",
    notas: "Solvencia comprobable para renta en Chapultepec.",
  },
];

const INITIAL_CAPTURES = [
  {
    id: "CAP-TIJ-201",
    propietario: "Roberto Navarro",
    telefono: "664 402 9918",
    operacion: "Venta",
    tipo: "Terreno",
    colonia: "Cerca de Casa Blanca y Las Torres, Tijuana",
    precioSolicitado: 1180000,
    terrenoM2: 180,
    construccionM2: 0,
    bolsaInmobiliaria: true,
    comisionPorcentaje: 6,
    estado: "Pendiente de Aprobación",
    notas: "Escritura pública y predial al corriente; pendiente validar colindancias.",
  },
];

const INITIAL_BLOG = [
  {
    id: "BLOG-01",
    titulo: "Guía Infonavit 2026 y Puntaje MUO en Tijuana, B.C.",
    categoria: "Crédito & Escrituración",
    estado: "En Construcción",
    resumen:
      "Claves prácticas para revisar tu puntaje MUO, historial crediticio, gastos notariales y tiempos en Tijuana.",
    guionReel:
      "Gancho: '¿Vas a tramitar Infonavit en Tijuana este 2026?' Paso 1: revisa tu puntaje MUO y buró. Paso 2: verifica escritura y avalúo. Paso 3: planea gastos notariales.",
  },
  {
    id: "BLOG-02",
    titulo: "Casa Blanca, Las Torres y El Florido: Conectividad y Plusvalía",
    categoria: "Zonas de Tijuana",
    estado: "En Construcción",
    resumen:
      "Análisis de accesos, demanda habitacional, terrenos y viviendas en privada en Tijuana.",
    guionReel:
      "Gancho: '¿Qué revisar antes de comprar casa o terreno cerca de Casa Blanca y Las Torres?' Revisa vialidades, régimen de privada y documentación registral.",
  },
];

const INITIAL_NOTARIES_EXPERTS = [
  {
    id: "NOT-01",
    nombre: "Notaría Pública No. 14 — Tijuana, B.C.",
    especialidad: "Escrituración, Cancelación de Hipoteca y Compraventa",
    contacto: "Zona Río / Tijuana, B.C.",
    telefono: "664 684 0000",
  },
  {
    id: "PER-01",
    nombre: "Ing. Arq. Patricia Valdés — Perito Valuador",
    especialidad: "Avalúo Comercial, Infonavit y Dictamen Técnico en Tijuana",
    contacto: "Folio PER-VAL-TIJ-109 • Tijuana, B.C.",
    telefono: "664 622 7731",
  },
];

const DEFAULT_CONTRACT_TEMPLATE = `CONTRATO DE INTERMEDIACIÓN INMOBILIARIA Y PROMESA DE COMPRAVENTA
VISIÓN Inmobiliaria Tijuana (RED VISION inmobiliaria) — Lic. Adriana Arroyo (Folio Estatal TIJ20260041)
Plaza: Tijuana, Baja California, México | Tel/WhatsApp: 664 797 6755 | lic.adrianainmobiliaria@gmail.com

CLÁUSULA PRIMERA (PARTES): Comparecen por una parte el Propietario/Vendedor y por otra parte el Adquirente/Prospecto, con la intermediación de VISIÓN Inmobiliaria Tijuana (RED VISION inmobiliaria).
CLÁUSULA SEGUNDA (INMUEBLE): {{INMUEBLE}}, ubicado en Tijuana, Baja California, con precio de operación de {{PRECIO}}.
CLÁUSULA TERCERA (BOLSA INMOBILIARIA Y COMISIÓN): Cuando el inmueble participe en BOLSA INMOBILIARIA, la comisión pactada ({{COMISION_PCT}}% sobre el valor final de venta) se distribuye conforme a los acuerdos registrados entre las partes intervinientes.
CLÁUSULA CUARTA (ESCRITURACIÓN Y NOTARÍA): La formalización se realizará en escritura pública ante notaría en Tijuana, B.C., sujeta a verificación registral, fiscal y crediticia (incluyendo Infonavit / MUO cuando aplique).`;

const TIJUANA_ZONES = [
  { nombre: "Playas de Tijuana", x: 15, y: 56 },
  { nombre: "Zona Río", x: 38, y: 28 },
  { nombre: "Chapultepec", x: 43, y: 42 },
  { nombre: "Casa Blanca", x: 64, y: 63 },
  { nombre: "Las Torres", x: 73, y: 67 },
  { nombre: "El Florido", x: 81, y: 75 },
];

const RENTAL_STATUSES = [
  "Disponible",
  "En proceso de renta",
  "Rentada",
  "Contrato por vencer",
  "Disponible próximamente",
];

const PREVIEW_MODES = [
  { id: "directora", label: "Vista Real Directora", role: "Directora" },
  { id: "publico", label: "Ver como Público", role: "Público" },
  { id: "asesor", label: "Ver como Asesor", role: "Asesor" },
  { id: "colaborador", label: "Ver como Colaborador", role: "Colaborador" },
  { id: "agente", label: "Ver como Agente Profesional", role: "Agente Profesional" },
  { id: "perito", label: "Ver como Perito", role: "Perito" },
];

export default function App() {
  // Persistencia en localStorage
  const [properties, setProperties] = useState(() =>
    safeLoad(STORAGE_KEYS.properties, INITIAL_PROPERTIES)
  );
  const [users, setUsers] = useState(() => safeLoad(STORAGE_KEYS.users, INITIAL_USERS));
  const [session, setSession] = useState(() =>
    safeLoad(STORAGE_KEYS.session, { isAuthenticated: false, userId: null })
  );
  const [deviceSavedCreds, setDeviceSavedCreds] = useState(() =>
    safeLoad(STORAGE_KEYS.deviceSavedCreds, null)
  );
  const [leads, setLeads] = useState(() => safeLoad(STORAGE_KEYS.leads, INITIAL_LEADS));
  const [captures, setCaptures] = useState(() =>
    safeLoad(STORAGE_KEYS.captures, INITIAL_CAPTURES)
  );
  const [blogPosts] = useState(() => safeLoad(STORAGE_KEYS.blogPosts, INITIAL_BLOG));
  const [notaries] = useState(() => safeLoad(STORAGE_KEYS.notaries, INITIAL_NOTARIES_EXPERTS));
  const [contractTemplate, setContractTemplate] = useState(() =>
    safeLoad(STORAGE_KEYS.contractTemplate, DEFAULT_CONTRACT_TEMPLATE)
  );

  useEffect(() => safeSave(STORAGE_KEYS.properties, properties), [properties]);
  useEffect(() => safeSave(STORAGE_KEYS.users, users), [users]);
  useEffect(() => safeSave(STORAGE_KEYS.session, session), [session]);
  useEffect(() => safeSave(STORAGE_KEYS.deviceSavedCreds, deviceSavedCreds), [deviceSavedCreds]);
  useEffect(() => safeSave(STORAGE_KEYS.leads, leads), [leads]);
  useEffect(() => safeSave(STORAGE_KEYS.captures, captures), [captures]);
  useEffect(() => safeSave(STORAGE_KEYS.blogPosts, blogPosts), [blogPosts]);
  useEffect(() => safeSave(STORAGE_KEYS.notaries, notaries), [notaries]);
  useEffect(() => safeSave(STORAGE_KEYS.contractTemplate, contractTemplate), [contractTemplate]);

  // Navegación principal
  const [activeTab, setActiveTab] = useState("comprar"); // 'comprar' | 'vender' | 'blog' | 'notarias' | 'crear-cuenta' | 'crm'
  const [previewMode, setPreviewMode] = useState("directora"); // 'directora' | 'publico' | 'asesor' | 'colaborador' | 'agente' | 'perito'

  // Modales y notificaciones
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [detailProperty, setDetailProperty] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);

  const notify = (text) => {
    setToastMsg(text);
    setTimeout(() => setToastMsg(null), 3200);
  };

  // Usuario real autenticado
  const realUser = useMemo(() => {
    if (!session?.isAuthenticated || !session?.userId) return null;
    return users.find((u) => u.id === session.userId) || null;
  }, [session, users]);

  const isDirectorReal = realUser?.rol === "Directora";

  // Rol efectivo considerando modo de previsualización de la Directora (sin cerrar sesión de Directora)
  const effectiveRole = useMemo(() => {
    if (!session?.isAuthenticated || !realUser) return "Público";
    if (isDirectorReal && previewMode !== "directora") {
      const found = PREVIEW_MODES.find((m) => m.id === previewMode);
      return found ? found.role : "Directora";
    }
    return realUser.rol;
  }, [session, realUser, isDirectorReal, previewMode]);

  const isPublicView = !session?.isAuthenticated || effectiveRole === "Público";
  const canEditInCurrentView =
    !isPublicView &&
    (effectiveRole === "Directora" ||
      effectiveRole === "Asesor" ||
      effectiveRole === "Agente Profesional" ||
      (effectiveRole === "Colaborador" && realUser?.permisos?.publicarPropiedades));

  // Modal de inicio de sesión (nunca precarga credenciales de Directora ni contraseñas por defecto)
  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
    saveOnDevice: false,
  });
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  const openLoginModal = () => {
    setLoginError("");
    const saved = decodeDeviceCreds(deviceSavedCreds);
    if (saved) {
      setLoginForm({
        username: saved.username,
        password: saved.password,
        saveOnDevice: true,
      });
    } else {
      setLoginForm({
        username: "",
        password: "",
        saveOnDevice: false,
      });
    }
    setShowLoginPassword(false);
    setShowLoginModal(true);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError("");
    const uClean = loginForm.username.trim().toLowerCase();
    const pClean = loginForm.password;

    if (!uClean || !pClean) {
      setLoginError("Ingresa tu usuario y contraseña.");
      return;
    }

    const foundUser = users.find((u) => u.usuario.toLowerCase() === uClean);
    if (!foundUser) {
      setLoginError("Usuario no encontrado. Verifica o crea una cuenta en CREAR CUENTA.");
      return;
    }
    if (foundUser.estado === "Suspendido") {
      setLoginError("Esta cuenta se encuentra suspendida. Contacta a Dirección.");
      return;
    }
    if (foundUser.estado === "Pendiente") {
      setLoginError("Tu cuenta está pendiente de aprobación por Dirección.");
      return;
    }

    // Si el usuario tiene contraseña configurada, validar coincidencia; si es cuenta inicial sin clave asignada, exigir mínimo 8 caracteres para activar acceso
    if (foundUser.password) {
      if (foundUser.password !== pClean) {
        setLoginError("Contraseña incorrecta.");
        return;
      }
    } else if (pClean.length < 8) {
      setLoginError("Configura o ingresa una contraseña de al menos 8 caracteres.");
      return;
    } else {
      // Guardar contraseña inicial establecida por el usuario en su sesión de dispositivo
      setUsers((prev) =>
        prev.map((item) =>
          item.id === foundUser.id ? { ...item, password: pClean } : item
        )
      );
    }

    if (loginForm.saveOnDevice) {
      setDeviceSavedCreds(encodeDeviceCreds(foundUser.usuario, pClean));
    } else {
      setDeviceSavedCreds(null);
    }

    setSession({ isAuthenticated: true, userId: foundUser.id });
    setPreviewMode("directora");
    setShowLoginModal(false);
    setActiveTab("crm");
    notify(`Sesión iniciada como ${foundUser.nombre} (${foundUser.rol}).`);
  };

  const handleLogout = () => {
    setSession({ isAuthenticated: false, userId: null });
    setPreviewMode("directora");
    if (activeTab === "crm") setActiveTab("comprar");
    notify("Sesión cerrada correctamente.");
  };

  // Formulario CREAR CUENTA ("PARTICIPA EN BOLSA INMOBILIARIA")
  const [regForm, setRegForm] = useState({
    nombre: "",
    usuario: "",
    password: "",
    telefono: "",
    correo: "",
    rol: "Asesor",
    licenciaNumero: "",
    participaBolsaInmobiliaria: true,
    comisionCompartidaPct: 40,
  });
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [regError, setRegError] = useState("");

  const handleCreateAccount = (e) => {
    e.preventDefault();
    setRegError("");
    if (!regForm.nombre.trim() || !regForm.usuario.trim()) {
      setRegError("Completa nombre y nombre de usuario.");
      return;
    }
    if (regForm.password.length < 8) {
      setRegError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    if (regForm.rol === "Agente Profesional" && !regForm.licenciaNumero.trim()) {
      setRegError("El número de licencia es obligatorio para Agente Profesional Inmobiliario.");
      return;
    }
    const exists = users.some(
      (u) => u.usuario.toLowerCase() === regForm.usuario.trim().toLowerCase()
    );
    if (exists) {
      setRegError("Ese nombre de usuario ya está registrado.");
      return;
    }

    const newUser = {
      id: `USR-${Date.now().toString().slice(-4)}`,
      nombre: regForm.nombre.trim(),
      usuario: regForm.usuario.trim(),
      password: regForm.password,
      rol: regForm.rol,
      folio:
        regForm.rol === "Agente Profesional"
          ? regForm.licenciaNumero.trim()
          : `RED-TIJ-${Math.floor(100 + Math.random() * 899)}`,
      telefono: regForm.telefono.trim() || "664 000 0000",
      correo: regForm.correo.trim() || "contacto@visiontijuana.mx",
      estado: "Aprobado",
      bolsaInmobiliaria: Boolean(regForm.participaBolsaInmobiliaria),
      comisionCompartidaPct: Number(regForm.comisionCompartidaPct) || 35,
      permisos: {
        verInventarioExterno: regForm.rol !== "Colaborador",
        publicarPropiedades:
          regForm.rol === "Asesor" || regForm.rol === "Agente Profesional",
        gestionarFueraBolsa: false,
        editarPermisos: false,
        verDatosSensibles: false,
      },
    };

    setUsers((prev) => [...prev, newUser]);
    setSession({ isAuthenticated: true, userId: newUser.id });
    setPreviewMode("directora");
    setActiveTab("crm");
    setRegForm({
      nombre: "",
      usuario: "",
      password: "",
      telefono: "",
      correo: "",
      rol: "Asesor",
      licenciaNumero: "",
      participaBolsaInmobiliaria: true,
      comisionCompartidaPct: 40,
    });
    notify(`Cuenta creada para ${newUser.nombre}.`);
  };

  // Filtros del catálogo y mapa interactivo de Tijuana
  const [operacionFilter, setOperacionFilter] = useState("Todas");
  const [tipoFilter, setTipoFilter] = useState("Todos");
  const [estatusFilter, setEstatusFilter] = useState("Todos");
  const [zonaFilter, setZonaFilter] = useState("Todas");
  const [queryText, setQueryText] = useState("");
  const [viewMode, setViewMode] = useState("split"); // 'split' | 'grid'

  // Estado del mapa estilo Century 21 (centrado en Tijuana, zoom, cluster, pan, buscar al mover)
  const [mapZoom, setMapZoom] = useState(1);
  const [clusterEnabled, setClusterEnabled] = useState(false);
  const [searchOnMove, setSearchOnMove] = useState(true);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDraggingMap, setIsDraggingMap] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, startX: 0, startY: 0 });
  const [selectedPropId, setSelectedPropId] = useState("PROP-TIJ-104");

  const visibleProperties = useMemo(() => {
    return properties.filter((p) => {
      // Regla de privacidad de propiedades compartidas fuera de Bolsa Inmobiliaria:
      // Si la propiedad no está en Bolsa Inmobiliaria y es de otro usuario, solo se muestra en vista pública/interna según permisos
      if (!isPublicView && effectiveRole === "Colaborador" && !realUser?.permisos?.verInventarioExterno) {
        if (p.propietarioId !== realUser?.id && !p.bolsaInmobiliaria) return false;
      }

      if (operacionFilter !== "Todas" && p.operacion !== operacionFilter) return false;
      if (tipoFilter !== "Todos" && p.tipo !== tipoFilter) return false;
      if (estatusFilter !== "Todos" && p.estatus !== estatusFilter) return false;
      if (zonaFilter !== "Todas" && !p.colonia.toLowerCase().includes(zonaFilter.toLowerCase()) && p.zona !== zonaFilter) {
        return false;
      }
      if (queryText.trim()) {
        const q = queryText.toLowerCase();
        const match =
          p.titulo.toLowerCase().includes(q) ||
          p.colonia.toLowerCase().includes(q) ||
          p.zona.toLowerCase().includes(q) ||
          p.tipo.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [
    properties,
    isPublicView,
    effectiveRole,
    realUser,
    operacionFilter,
    tipoFilter,
    estatusFilter,
    zonaFilter,
    queryText,
  ]);

  const activeProperty = useMemo(() => {
    return (
      visibleProperties.find((p) => p.id === selectedPropId) ||
      visibleProperties[0] ||
      properties[0]
    );
  }, [visibleProperties, selectedPropId, properties]);

  // Agrupación / cluster cuando mapZoom < 0.96 o clusterEnabled está activo
  const mapClustersOrPins = useMemo(() => {
    const useClusters = clusterEnabled || mapZoom < 0.96;
    if (!useClusters) {
      return visibleProperties.map((p) => ({ kind: "pin", property: p }));
    }
    const groups = new Map();
    visibleProperties.forEach((p) => {
      const key = p.zona || "Tijuana";
      if (!groups.has(key)) {
        groups.set(key, {
          kind: "cluster",
          zona: key,
          x: p.mapX,
          y: p.mapY,
          items: [p],
        });
      } else {
        const g = groups.get(key);
        g.items.push(p);
      }
    });
    return Array.from(groups.values());
  }, [visibleProperties, clusterEnabled, mapZoom]);

  const handleMapMouseDown = (e) => {
    setIsDraggingMap(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startX: panOffset.x,
      startY: panOffset.y,
    };
  };

  const handleMapMouseMove = (e) => {
    if (!isDraggingMap) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const nextX = Math.max(-90, Math.min(90, dragStartRef.current.startX + dx));
    const nextY = Math.max(-70, Math.min(70, dragStartRef.current.startY + dy));
    setPanOffset({ x: nextX, y: nextY });
  };

  const handleMapMouseUp = () => {
    if (!isDraggingMap) return;
    setIsDraggingMap(false);
    if (searchOnMove) {
      notify("Mapa actualizado en Tijuana según desplazamiento.");
    }
  };

  const handleCenterMap = () => {
    setPanOffset({ x: 0, y: 0 });
    setMapZoom(1);
    setClusterEnabled(false);
    notify("Mapa centrado en Tijuana, B.C.");
  };

  // Permiso para ver campo privado según rol efectivo y configuración del inmueble
  const canViewPrivateField = (prop, fieldKey) => {
    if (isPublicView) return false;
    if (effectiveRole === "Directora") return true;
    const rule = prop?.visibilidad?.[fieldKey] || "Solo Directora";
    if (rule === "Público") return true;
    if (rule === "Asesor") {
      return (
        effectiveRole === "Asesor" ||
        effectiveRole === "Agente Profesional" ||
        effectiveRole === "Perito"
      );
    }
    return false;
  };

  // Formulario Quiero Vender / Rentar mi Propiedad (envía a aprobación de propietarios)
  const [ownerForm, setOwnerForm] = useState({
    propietario: "",
    telefono: "",
    operacion: "Venta",
    tipo: "Terreno",
    colonia: "Cerca de Casa Blanca y Las Torres, Tijuana",
    precioSolicitado: "1250000",
    terrenoM2: "180",
    construccionM2: "0",
    bolsaInmobiliaria: true,
    comisionPorcentaje: 5,
    notas: "",
  });

  const handleOwnerSubmit = (e) => {
    e.preventDefault();
    if (!ownerForm.propietario.trim() || !ownerForm.telefono.trim()) return;
    const newCap = {
      id: `CAP-TIJ-${Date.now().toString().slice(-4)}`,
      propietario: ownerForm.propietario.trim(),
      telefono: ownerForm.telefono.trim(),
      operacion: ownerForm.operacion,
      tipo: ownerForm.tipo,
      colonia: ownerForm.colonia.trim(),
      precioSolicitado: Number(ownerForm.precioSolicitado) || 0,
      terrenoM2: Number(ownerForm.terrenoM2) || 0,
      construccionM2: Number(ownerForm.construccionM2) || 0,
      bolsaInmobiliaria: Boolean(ownerForm.bolsaInmobiliaria),
      comisionPorcentaje: Number(ownerForm.comisionPorcentaje) || 5,
      estado: "Pendiente de Aprobación",
      notas: ownerForm.notas.trim() || "Solicitud enviada desde portal web.",
    };
    setCaptures((prev) => [newCap, ...prev]);
    setOwnerForm({
      propietario: "",
      telefono: "",
      operacion: "Venta",
      tipo: "Terreno",
      colonia: "Cerca de Casa Blanca y Las Torres, Tijuana",
      precioSolicitado: "1250000",
      terrenoM2: "180",
      construccionM2: "0",
      bolsaInmobiliaria: true,
      comisionPorcentaje: 5,
      notas: "",
    });
    notify("Solicitud enviada a revisión y aprobación en CRM.");
  };

  // CRM: Alta y Edición completa de propiedades en Inventario / Bolsa Inmobiliaria
  const [crmTab, setCrmTab] = useState("inventario"); // 'inventario' | 'muo' | 'leads' | 'captaciones' | 'sofi' | 'contratos' | 'equipo'
  const [editingPropId, setEditingPropId] = useState(null);
  const [propForm, setPropForm] = useState({
    titulo: "",
    operacion: "Venta",
    tipo: "Casa",
    zona: "Casa Blanca",
    colonia: "Casa Blanca / Las Torres",
    precio: 1850000,
    terrenoM2: 140,
    construccionM2: 130,
    recamaras: 3,
    banos: 2,
    estacionamientos: 2,
    estatus: "Disponible",
    bolsaInmobiliaria: true,
    comisionPorcentaje: 5,
    asesorAsignado: "Lic. Adriana Arroyo",
    direccionExacta: "",
    claveCatastral: "",
    folioReal: "",
    partida: "",
    colindancias: "",
    etapaInfonavit: "",
    googleMapsPinUrl: "https://maps.google.com/?q=32.5149,-117.0382",
    videoUrl: "",
    videoCanal: "Facebook Reel",
    imagenUrl: "",
    imagenes: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    ],
    videoLinks: [],
    descripcion: "",
    reelGuion: "",
    visibilidad: {
      direccionExacta: "Asesor",
      claveCatastral: "Solo Directora",
      folioReal: "Solo Directora",
      partida: "Solo Directora",
      colindancias: "Asesor",
      etapaInfonavit: "Asesor",
    },
  });

  const startNewProperty = () => {
    setEditingPropId(null);
    setPropForm({
      titulo: "",
      operacion: "Venta",
      tipo: "Casa",
      zona: "Casa Blanca",
      colonia: "Casa Blanca / Las Torres",
      precio: 1850000,
      terrenoM2: 140,
      construccionM2: 130,
      recamaras: 3,
      banos: 2,
      estacionamientos: 2,
      estatus: "Disponible",
      bolsaInmobiliaria: true,
      comisionPorcentaje: 5,
      asesorAsignado: realUser?.nombre || "Lic. Adriana Arroyo",
      direccionExacta: "",
      claveCatastral: "",
      folioReal: "",
      partida: "",
      colindancias: "",
      etapaInfonavit: "",
      googleMapsPinUrl: "https://maps.google.com/?q=32.5149,-117.0382",
      videoUrl: "",
      videoCanal: "Facebook Reel",
      imagenUrl: "",
      imagenes: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      ],
      videoLinks: [],
      descripcion: "",
      reelGuion: "",
      visibilidad: {
        direccionExacta: "Asesor",
        claveCatastral: "Solo Directora",
        folioReal: "Solo Directora",
        partida: "Solo Directora",
        colindancias: "Asesor",
        etapaInfonavit: "Asesor",
      },
    });
  };

  const startEditProperty = (prop) => {
    setEditingPropId(prop.id);
    setPropForm({
      titulo: prop.titulo,
      operacion: prop.operacion,
      tipo: prop.tipo,
      zona: prop.zona,
      colonia: prop.colonia,
      precio: prop.precio,
      terrenoM2: prop.terrenoM2,
      construccionM2: prop.construccionM2,
      recamaras: prop.recamaras,
      banos: prop.banos,
      estacionamientos: prop.estacionamientos,
      estatus: prop.estatus,
      bolsaInmobiliaria: Boolean(prop.bolsaInmobiliaria),
      comisionPorcentaje: prop.comisionPorcentaje ?? 5,
      asesorAsignado: prop.asesorAsignado || "Lic. Adriana Arroyo",
      direccionExacta: prop.datosPrivados?.direccionExacta || "",
      claveCatastral: prop.datosPrivados?.claveCatastral || "",
      folioReal: prop.datosPrivados?.folioReal || "",
      partida: prop.datosPrivados?.partida || "",
      colindancias: prop.datosPrivados?.colindancias || "",
      etapaInfonavit: prop.datosPrivados?.etapaInfonavit || "",
      googleMapsPinUrl: prop.googleMapsPinUrl || "https://maps.google.com/?q=32.5149,-117.0382",
      videoUrl: "",
      videoCanal: "Facebook Reel",
      imagenUrl: "",
      imagenes: prop.imagenes?.length ? prop.imagenes : [],
      videoLinks: prop.videoLinks?.length ? prop.videoLinks : [],
      descripcion: prop.descripcion || "",
      reelGuion: prop.reelGuion || "",
      visibilidad: prop.visibilidad || {
        direccionExacta: "Asesor",
        claveCatastral: "Solo Directora",
        folioReal: "Solo Directora",
        partida: "Solo Directora",
        colindancias: "Asesor",
        etapaInfonavit: "Asesor",
      },
    });
    setCrmTab("inventario");
    notify(`Editando ${prop.id}.`);
  };

  const handleImageFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setPropForm((prev) => ({
            ...prev,
            imagenes: [...prev.imagenes, reader.result],
          }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddImageUrl = () => {
    if (!propForm.imagenUrl.trim()) return;
    setPropForm((prev) => ({
      ...prev,
      imagenes: [...prev.imagenes, prev.imagenUrl.trim()],
      imagenUrl: "",
    }));
  };

  const handleAddVideoLink = () => {
    if (!propForm.videoUrl.trim()) return;
    setPropForm((prev) => ({
      ...prev,
      videoLinks: [
        ...prev.videoLinks,
        { canal: prev.videoCanal, url: prev.videoUrl.trim() },
      ],
      videoUrl: "",
    }));
  };

  const handleSaveProperty = (e) => {
    e.preventDefault();
    if (!propForm.titulo.trim() || !propForm.colonia.trim()) return;

    const finalVideos = [...propForm.videoLinks];
    if (propForm.videoUrl.trim()) {
      finalVideos.push({ canal: propForm.videoCanal, url: propForm.videoUrl.trim() });
    }

    const finalImages = propForm.imagenes.length
      ? propForm.imagenes
      : [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
        ];

    if (editingPropId) {
      setProperties((prev) =>
        prev.map((p) => {
          if (p.id !== editingPropId) return p;
          return {
            ...p,
            titulo: propForm.titulo.trim(),
            operacion: propForm.operacion,
            tipo: propForm.tipo,
            zona: propForm.zona,
            colonia: propForm.colonia.trim(),
            precio: Number(propForm.precio) || 0,
            periodo: propForm.operacion === "Renta" ? "/ mes" : "",
            terrenoM2: Number(propForm.terrenoM2) || 0,
            construccionM2: Number(propForm.construccionM2) || 0,
            recamaras: Number(propForm.recamaras) || 0,
            banos: Number(propForm.banos) || 0,
            estacionamientos: Number(propForm.estacionamientos) || 0,
            estatus: propForm.estatus,
            bolsaInmobiliaria: Boolean(propForm.bolsaInmobiliaria),
            comisionPorcentaje: Number(propForm.comisionPorcentaje) || 0,
            asesorAsignado: propForm.asesorAsignado,
            googleMapsPinUrl: propForm.googleMapsPinUrl.trim(),
            videoLinks: finalVideos,
            imagenes: finalImages,
            descripcion: propForm.descripcion,
            reelGuion: propForm.reelGuion,
            visibilidad: propForm.visibilidad,
            datosPrivados: {
              direccionExacta: propForm.direccionExacta,
              claveCatastral: propForm.claveCatastral,
              folioReal: propForm.folioReal,
              partida: propForm.partida,
              colindancias: propForm.colindancias,
              etapaInfonavit: propForm.etapaInfonavit,
            },
          };
        })
      );
      notify(`Propiedad ${editingPropId} actualizada correctamente.`);
    } else {
      const newId = `PROP-TIJ-${Math.floor(300 + Math.random() * 699)}`;
      const created = {
        id: newId,
        titulo: propForm.titulo.trim(),
        operacion: propForm.operacion,
        tipo: propForm.tipo,
        municipio: "Tijuana",
        zona: propForm.zona,
        colonia: propForm.colonia.trim(),
        precio: Number(propForm.precio) || 0,
        moneda: "MXN",
        periodo: propForm.operacion === "Renta" ? "/ mes" : "",
        terrenoM2: Number(propForm.terrenoM2) || 0,
        construccionM2: Number(propForm.construccionM2) || 0,
        recamaras: Number(propForm.recamaras) || 0,
        banos: Number(propForm.banos) || 0,
        estacionamientos: Number(propForm.estacionamientos) || 0,
        estatus: propForm.estatus,
        bolsaInmobiliaria: Boolean(propForm.bolsaInmobiliaria),
        comisionPorcentaje: Number(propForm.comisionPorcentaje) || 0,
        propietarioId: realUser?.id || "USR-DIR-01",
        asesorAsignado: propForm.asesorAsignado,
        visibilidad: propForm.visibilidad,
        datosPrivados: {
          direccionExacta: propForm.direccionExacta,
          claveCatastral: propForm.claveCatastral,
          folioReal: propForm.folioReal,
          partida: propForm.partida,
          colindancias: propForm.colindancias,
          etapaInfonavit: propForm.etapaInfonavit,
        },
        googleMapsPinUrl: propForm.googleMapsPinUrl.trim(),
        century21RefUrl: "https://www.century21mexico.com/propiedades/tijuana-baja-california",
        videoLinks: finalVideos,
        imagenes: finalImages,
        mapX: 52,
        mapY: 50,
        descripcion: propForm.descripcion,
        reelGuion: propForm.reelGuion,
      };
      setProperties((prev) => [created, ...prev]);
      notify(`Propiedad ${newId} agregada al inventario.`);
    }
    startNewProperty();
  };

  // Pre-calificador MUO 2026
  const [muoForm, setMuoForm] = useState({
    ingresoMensual: 52000,
    deudaMensual: 8000,
    puntajeMuo: 1085,
    mopScore: 1,
    buroAlCorriente: true,
    subcuenta: 195000,
  });

  const muoResult = useMemo(() => {
    const dti =
      muoForm.ingresoMensual > 0
        ? Math.round((muoForm.deudaMensual / muoForm.ingresoMensual) * 100)
        : 100;
    const puntosOk = Number(muoForm.puntajeMuo) >= 1060;
    const mopOk = Number(muoForm.mopScore) <= 2 && muoForm.buroAlCorriente;
    const dtiOk = dti <= 40;
    const aprobado = puntosOk && mopOk && dtiOk;
    const montoEstimado = aprobado
      ? Math.round(Number(muoForm.ingresoMensual) * 44 + Number(muoForm.subcuenta) * 0.85)
      : 0;
    return { dti, puntosOk, mopOk, dtiOk, aprobado, montoEstimado };
  }, [muoForm]);

  // Leads omnicanal
  const [newLeadForm, setNewLeadForm] = useState({
    nombre: "",
    canal: "WhatsApp",
    telefono: "",
    interes: "PROP-TIJ-101 • Casa Blanca / Las Torres",
    presupuesto: 2350000,
    puntajeMuo: 1080,
    mopScore: 1,
    asesor: "Sofía Castellanos",
    notas: "",
  });

  const handleAddLead = (e) => {
    e.preventDefault();
    if (!newLeadForm.nombre.trim()) return;
    const item = {
      id: `LEAD-TIJ-${Date.now().toString().slice(-4)}`,
      nombre: newLeadForm.nombre.trim(),
      canal: newLeadForm.canal,
      telefono: newLeadForm.telefono.trim() || "664 000 0000",
      interes: newLeadForm.interes,
      presupuesto: Number(newLeadForm.presupuesto) || 0,
      ingresoMensual: 48000,
      deudaMensual: 7000,
      puntajeMuo: Number(newLeadForm.puntajeMuo) || 1060,
      mopScore: Number(newLeadForm.mopScore) || 1,
      buroAlCorriente: Number(newLeadForm.mopScore) <= 2,
      asesor: newLeadForm.asesor,
      etapa: "Nuevo Prospecto",
      notas: newLeadForm.notas.trim() || "Lead captado en CRM.",
    };
    setLeads((prev) => [item, ...prev]);
    setNewLeadForm({ ...newLeadForm, nombre: "", telefono: "", notas: "" });
    notify("Prospecto agregado al CRM.");
  };

  // Aprobar / rechazar captaciones de propietarios
  const handleApproveCapture = (cap) => {
    setCaptures((prev) =>
      prev.map((c) => (c.id === cap.id ? { ...c, estado: "Aprobada" } : c))
    );
    const newId = `PROP-TIJ-${Math.floor(400 + Math.random() * 599)}`;
    const createdProp = {
      id: newId,
      titulo: `${cap.tipo} en ${cap.operacion} — ${cap.colonia}`,
      operacion: cap.operacion,
      tipo: cap.tipo,
      municipio: "Tijuana",
      zona: cap.colonia.includes("Casa Blanca") ? "Casa Blanca" : "Tijuana",
      colonia: cap.colonia,
      precio: cap.precioSolicitado,
      moneda: "MXN",
      periodo: cap.operacion === "Renta" ? "/ mes" : "",
      terrenoM2: cap.terrenoM2,
      construccionM2: cap.construccionM2,
      recamaras: cap.tipo === "Terreno" ? 0 : 3,
      banos: cap.tipo === "Terreno" ? 0 : 2,
      estacionamientos: 2,
      estatus: "Disponible",
      bolsaInmobiliaria: cap.bolsaInmobiliaria,
      comisionPorcentaje: cap.comisionPorcentaje || 5,
      propietarioId: realUser?.id || "USR-DIR-01",
      asesorAsignado: realUser?.nombre || "Lic. Adriana Arroyo",
      visibilidad: {
        direccionExacta: "Asesor",
        claveCatastral: "Solo Directora",
        folioReal: "Solo Directora",
        partida: "Solo Directora",
        colindancias: "Asesor",
        etapaInfonavit: "Asesor",
      },
      datosPrivados: {
        direccionExacta: cap.colonia,
        claveCatastral: "Por capturar",
        folioReal: "Por capturar",
        partida: "Por capturar",
        colindancias: cap.notas,
        etapaInfonavit: "Expediente inicial",
      },
      googleMapsPinUrl: "https://maps.google.com/?q=32.4895,-116.9210",
      century21RefUrl: "https://www.century21mexico.com/propiedades/tijuana-baja-california",
      videoLinks: [],
      imagenes: [
        cap.tipo === "Terreno"
          ? "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"
          : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      ],
      mapX: 66,
      mapY: 61,
      descripcion: cap.notas,
      reelGuion: `Voz en off (sin rostro): '${cap.tipo} en ${cap.colonia}, Tijuana, disponible con asesoría de VISIÓN Inmobiliaria.'`,
    };
    setProperties((prev) => [createdProp, ...prev]);
    notify(`Captación aprobada e incorporada como ${newId}.`);
  };

  // SOFI IA generador de copy, SEO y guion de Reel sin rostro
  const [sofiPropId, setSofiPropId] = useState("PROP-TIJ-101");
  const sofiProp = useMemo(
    () => properties.find((p) => p.id === sofiPropId) || properties[0],
    [properties, sofiPropId]
  );
  const sofiOutput = useMemo(() => {
    if (!sofiProp) return "";
    const comisionMonto = Math.round(
      (Number(sofiProp.precio || 0) * Number(sofiProp.comisionPorcentaje || 0)) / 100
    );
    return [
      `[COPY COMERCIAL — ${sofiProp.id}]`,
      `${sofiProp.titulo} | $${formatMoney(sofiProp.precio, sofiProp.moneda)} ${sofiProp.periodo}`,
      `Zona: ${sofiProp.colonia}, Tijuana, B.C. | Terreno: ${sofiProp.terrenoM2} m² | Const.: ${sofiProp.construccionM2} m²`,
      `Bolsa Inmobiliaria: ${sofiProp.bolsaInmobiliaria ? `Sí (${sofiProp.comisionPorcentaje}% comisión / $${formatMoney(comisionMonto)} est.)` : "No (Inventario directo)"}`,
      "",
      `[SEO TIJUANA]`,
      `Palabras clave: ${sofiProp.tipo.toLowerCase()} en ${sofiProp.operacion.toLowerCase()} en Tijuana, ${sofiProp.zona}, VISIÓN Inmobiliaria Tijuana, Lic. Adriana Arroyo.`,
      "",
      `[GUION REEL SIN ROSTRO (VOZ EN OFF)]`,
      sofiProp.reelGuion ||
        `Voz en off: 'Conoce esta opción en ${sofiProp.colonia}, Tijuana. Solicita información y pre-calificación con VISIÓN Inmobiliaria Tijuana.'`,
    ].join("\n");
  }, [sofiProp]);

  // Contrato editable y carga/reemplazo de plantilla
  const [contractEditableText, setContractEditableText] = useState(() => {
    const p0 = INITIAL_PROPERTIES[1];
    return contractTemplate
      .replace("{{INMUEBLE}}", `${p0.titulo} (${p0.id})`)
      .replace("{{PRECIO}}", `$${formatMoney(p0.precio)}`)
      .replace("{{COMISION_PCT}}", String(p0.comisionPorcentaje || 5));
  });

  const handleTemplateFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setContractTemplate(reader.result);
        setContractEditableText(reader.result);
        notify("Plantilla de contrato actualizada.");
      }
    };
    reader.readAsText(file);
  };

  // Gestión de equipo: aprobar/suspender, contraseña temporal con eye toggle, eliminar, permisos
  const [tempPassMap, setTempPassMap] = useState({});
  const [visibleTempPassId, setVisibleTempPassId] = useState(null);

  const handleGenerateTempPassword = (userId) => {
    const temp = `VIS-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.floor(
      10 + Math.random() * 89
    )}`;
    setTempPassMap((prev) => ({ ...prev, [userId]: temp }));
    setVisibleTempPassId(userId);
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, password: temp } : u))
    );
    notify("Contraseña temporal generada.");
  };

  const handleToggleUserStatus = (userId) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId || u.rol === "Directora") return u;
        const nextEstado = u.estado === "Aprobado" ? "Suspendido" : "Aprobado";
        return { ...u, estado: nextEstado };
      })
    );
  };

  const handleDeleteUser = (userId) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId || u.rol === "Directora"));
    notify("Colaborador eliminado del equipo.");
  };

  const handleToggleUserPerm = (userId, permKey) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        return {
          ...u,
          permisos: {
            ...u.permisos,
            [permKey]: !u.permisos?.[permKey],
          },
        };
      })
    );
  };

  const handleCopy = (key, text) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
    notify("Copiado al portapapeles.");
  };

  const handleSharePropertyLink = (prop) => {
    const shareText = `${prop.titulo} (${prop.colonia}, Tijuana) — $${formatMoney(
      prop.precio,
      prop.moneda
    )} ${prop.periodo} | Ubicación: ${prop.googleMapsPinUrl}`;
    handleCopy(`share-${prop.id}`, shareText);
  };

  const currentPreviewObj = PREVIEW_MODES.find((m) => m.id === previewMode) || PREVIEW_MODES[0];

  return (
    <div
      className="min-h-screen flex flex-col text-[#13293D]"
      style={{ backgroundColor: PALETTE.sandBase }}
    >
      {/* BANNER FIJO SUPERIOR CUANDO LA DIRECTORA PREVISUALIZA OTRO ROL (SIN CERRAR SU SESIÓN) */}
      {isDirectorReal && previewMode !== "directora" && (
        <div
          className="fixed top-0 inset-x-0 z-50 border-b border-[#E6C26B] px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
          style={{ backgroundColor: PALETTE.slateNavyDeep, color: PALETTE.sandBase }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#C89D3C] text-[#0F243A] font-bold uppercase text-[10px]">
              Previsualización Activa: {currentPreviewObj.label}
            </span>
            <span className="text-[#DFD3BE]">
              Visible: <strong>{effectiveRole}</strong> • Edición en tiempo real:{" "}
              <strong>{canEditInCurrentView ? "Habilitada" : "Solo lectura"}</strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPreviewMode("directora")}
            className="px-3 py-1 rounded-lg bg-[#E6C26B] text-[#0F243A] font-bold flex items-center gap-1 hover:bg-[#C89D3C] transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Volver a Vista Real Directora
          </button>
        </div>
      )}

      {/* NOTIFICACIÓN FLOTANTE */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl bg-[#16324F] text-[#F7F3EB] border border-[#C89D3C] px-4 py-3 text-xs font-medium shadow-lg flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#E6C26B] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* ENCABEZADO PRINCIPAL */}
      <header
        className={`sticky z-30 border-b border-[#C89D3C]/40 ${
          isDirectorReal && previewMode !== "directora" ? "top-11 sm:top-9" : "top-0"
        }`}
        style={{ backgroundColor: PALETTE.slateNavy }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("comprar")}
            className="text-left focus:outline-none"
          >
            <VisionLogo size={42} showSubtext={true} />
          </button>

          <nav className="flex flex-wrap items-center gap-1.5 text-xs">
            {[
              { id: "comprar", label: "Quiero Comprar / Rentar", icon: Home },
              { id: "vender", label: "Quiero Vender / Rentar", icon: Plus },
              { id: "blog", label: "Blog Tijuana", icon: BookOpen },
              { id: "notarias", label: "Notarías y Peritos", icon: Scale },
              { id: "crear-cuenta", label: "CREAR CUENTA", icon: UserPlus },
            ].map((item) => {
              const IconComp = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-lg font-medium flex items-center gap-1.5 transition ${
                    active
                      ? "bg-[#C89D3C] text-[#0F243A] font-bold"
                      : "text-[#F7F3EB] hover:bg-white/10 border border-transparent hover:border-[#C89D3C]/40"
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {session?.isAuthenticated && (
              <button
                type="button"
                onClick={() => setActiveTab("crm")}
                className={`px-3 py-2 rounded-lg font-semibold flex items-center gap-1.5 border transition ${
                  activeTab === "crm"
                    ? "bg-[#EFE6D5] text-[#16324F] border-[#C89D3C]"
                    : "bg-[#0F243A] text-[#E6C26B] border-[#C89D3C]"
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>CRM</span>
              </button>
            )}

            {!session?.isAuthenticated ? (
              <button
                type="button"
                onClick={openLoginModal}
                className="px-3.5 py-2 rounded-lg font-semibold flex items-center gap-1.5 bg-[#0F243A] text-[#E6C26B] border border-[#C89D3C] hover:bg-[#C89D3C] hover:text-[#0F243A] transition"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Iniciar Sesión</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-2 rounded-lg font-semibold flex items-center gap-1.5 bg-[#0F243A] text-[#F7F3EB] border border-[#DFD3BE]/40 hover:border-[#E6C26B] transition"
              >
                <LogOut className="w-3.5 h-3.5 text-[#E6C26B]" />
                <span>Cerrar Sesión</span>
              </button>
            )}
          </nav>
        </div>

        {/* Selector de rol de previsualización exclusivo para Directora autenticada */}
        {isDirectorReal && (
          <div className="border-t border-[#C89D3C]/25 bg-[#0F243A] px-4 sm:px-6 py-1.5">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#DFD3BE]">
              <span className="font-semibold text-[#E6C26B]">
                Control de Vista Directora (Lic. Adriana Arroyo):
              </span>
              <div className="flex flex-wrap items-center gap-1">
                {PREVIEW_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPreviewMode(m.id)}
                    className={`px-2 py-0.5 rounded font-medium transition ${
                      previewMode === m.id
                        ? "bg-[#C89D3C] text-[#0F243A] font-bold"
                        : "bg-white/5 text-[#F7F3EB] hover:bg-white/15"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* CUERPO PRINCIPAL */}
      <main
        className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6 ${
          isDirectorReal && previewMode !== "directora" ? "pt-10" : ""
        }`}
      >
        {/* ============================================================
            PESTAÑA 1: QUIERO COMPRAR / RENTAR + MAPA TIJUANA (CENTURY 21)
           ============================================================ */}
        {activeTab === "comprar" && (
          <>
            <section
              className="rounded-2xl p-5 sm:p-6 border border-[#DFD3BE]"
              style={{ backgroundColor: PALETTE.sandWarm }}
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#16324F] bg-[#FCFBF8] px-3 py-1 rounded-full border border-[#C89D3C]/50 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#C89D3C]" />
                    Tijuana, Baja California • RED VISION inmobiliaria
                  </div>
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#16324F]">
                    Catálogo y Mapa Interactivo en Tijuana
                  </h1>
                  <p className="text-sm text-[#52657A] mt-1">
                    Explora casas, residencias, terrenos y rentas en Tijuana. El pin exacto de Google Maps se reserva para prospectos y equipo autorizado.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="https://www.century21mexico.com/propiedades/tijuana-baja-california"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#FCFBF8] text-[#16324F] border border-[#C89D3C] flex items-center gap-1.5 hover:bg-[#EFE6D5]"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#C89D3C]" />
                    Referencia Century 21 Tijuana
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewMode("split")}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 border ${
                      viewMode === "split"
                        ? "bg-[#16324F] text-[#F7F3EB] border-[#16324F]"
                        : "bg-[#FCFBF8] text-[#16324F] border-[#DFD3BE]"
                    }`}
                  >
                    <MapIcon className="w-3.5 h-3.5" /> Lista + Mapa
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 border ${
                      viewMode === "grid"
                        ? "bg-[#16324F] text-[#F7F3EB] border-[#16324F]"
                        : "bg-[#FCFBF8] text-[#16324F] border-[#DFD3BE]"
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" /> Cuadrícula
                  </button>
                </div>
              </div>

              {/* Filtros */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#52657A] mb-1">
                    Operación
                  </label>
                  <select
                    value={operacionFilter}
                    onChange={(e) => setOperacionFilter(e.target.value)}
                    className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] px-3 py-2 text-sm"
                  >
                    <option value="Todas">Todas</option>
                    <option value="Venta">Venta</option>
                    <option value="Renta">Renta</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#52657A] mb-1">
                    Tipo de Inmueble
                  </label>
                  <select
                    value={tipoFilter}
                    onChange={(e) => setTipoFilter(e.target.value)}
                    className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] px-3 py-2 text-sm"
                  >
                    <option value="Todos">Todos</option>
                    <option value="Casa">Casa</option>
                    <option value="Residencia">Residencia</option>
                    <option value="Terreno">Terreno</option>
                    <option value="Departamento">Departamento</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#52657A] mb-1">
                    Estatus / Renta
                  </label>
                  <select
                    value={estatusFilter}
                    onChange={(e) => setEstatusFilter(e.target.value)}
                    className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] px-3 py-2 text-sm"
                  >
                    <option value="Todos">Todos los estatus</option>
                    {RENTAL_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#52657A] mb-1">
                    Zona Tijuana
                  </label>
                  <select
                    value={zonaFilter}
                    onChange={(e) => setZonaFilter(e.target.value)}
                    className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] px-3 py-2 text-sm"
                  >
                    <option value="Todas">Todas las zonas</option>
                    <option value="Casa Blanca">Casa Blanca / Las Torres</option>
                    <option value="Chapultepec">Chapultepec / Hipódromo</option>
                    <option value="El Florido">El Florido</option>
                    <option value="Zona Río">Zona Río</option>
                    <option value="Playas de Tijuana">Playas de Tijuana</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#52657A] mb-1">
                    Buscar Colonia o Folio
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#52657A] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={queryText}
                      onChange={(e) => setQueryText(e.target.value)}
                      placeholder="Ej. Casa Blanca, PROP-TIJ..."
                      className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] pl-9 pr-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Lista + Mapa */}
            <div
              className={
                viewMode === "split"
                  ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                  : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              }
            >
              <div className={viewMode === "split" ? "lg:col-span-7 space-y-4" : "contents"}>
                {visibleProperties.map((prop) => {
                  const isSelected = activeProperty?.id === prop.id;
                  const coverImg = prop.imagenes?.[0];
                  return (
                    <article
                      key={prop.id}
                      onClick={() => setSelectedPropId(prop.id)}
                      className={`rounded-2xl overflow-hidden border transition cursor-pointer ${
                        viewMode === "split" ? "flex flex-col sm:flex-row" : "flex flex-col"
                      } ${
                        isSelected
                          ? "border-[#C89D3C] ring-1 ring-[#C89D3C]"
                          : "border-[#DFD3BE] hover:border-[#C89D3C]"
                      }`}
                      style={{ backgroundColor: PALETTE.cardSurface }}
                    >
                      <div
                        className={`relative shrink-0 bg-[#EFE6D5] ${
                          viewMode === "split" ? "sm:w-56 h-48 sm:h-auto" : "h-48 w-full"
                        }`}
                      >
                        <img
                          src={coverImg}
                          alt={prop.titulo}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#16324F] text-[#E6C26B] border border-[#C89D3C]/60">
                          {prop.estatus}
                        </span>
                        {prop.bolsaInmobiliaria && (
                          <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold bg-[#C89D3C] text-[#0F243A]">
                            BOLSA INMOBILIARIA ({prop.comisionPorcentaje}%)
                          </span>
                        )}
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold uppercase tracking-wider text-[#C89D3C]">
                              {prop.operacion} • {prop.tipo}
                            </span>
                            <span className="text-[#52657A]">{prop.id}</span>
                          </div>
                          <h2 className="font-serif text-lg font-bold text-[#16324F] mt-0.5">
                            {prop.titulo}
                          </h2>
                          <p className="text-xs text-[#52657A] flex items-center gap-1 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-[#C89D3C] shrink-0" />
                            {prop.colonia}, {prop.municipio}, B.C.
                          </p>
                          <div className="mt-2.5 text-xl font-bold text-[#16324F]">
                            ${formatMoney(prop.precio, prop.moneda)}{" "}
                            <span className="text-xs font-normal text-[#52657A]">
                              {prop.periodo}
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs border-t border-[#EFE6D5] pt-2">
                            <span>
                              <strong>Terreno:</strong> {prop.terrenoM2} m²
                            </span>
                            {prop.construccionM2 > 0 && (
                              <span>
                                <strong>Const.:</strong> {prop.construccionM2} m²
                              </span>
                            )}
                            {prop.recamaras > 0 && (
                              <span>
                                <strong>Rec.:</strong> {prop.recamaras}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDetailProperty(prop);
                            }}
                            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A]"
                          >
                            Ver Ficha
                          </button>

                          {!isPublicView && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSharePropertyLink(prop);
                              }}
                              className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#EFE6D5] text-[#16324F] border border-[#C89D3C]/50 flex items-center gap-1 hover:bg-[#E5D7BC]"
                            >
                              <Share2 className="w-3.5 h-3.5 text-[#C89D3C]" />
                              Compartir Ubicación
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Mapa Interactivo de Tijuana estilo Century 21 */}
              {viewMode === "split" && (
                <aside
                  className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-[#DFD3BE] overflow-hidden bg-white"
                >
                  <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-white">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Tijuana, B.C. • Zoom {Math.round(mapZoom * 100)}%
                      </div>
                      <div className="text-sm font-bold text-[#16324F]">
                        {activeProperty ? activeProperty.colonia : "Tijuana"}
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setSearchOnMove((v) => !v)}
                        className={`px-2 py-1 rounded text-[11px] font-semibold border ${
                          searchOnMove
                            ? "bg-[#16324F] text-[#E6C26B] border-[#16324F]"
                            : "bg-white text-slate-600 border-slate-300"
                        }`}
                      >
                        Buscar al mover
                      </button>
                      <button
                        type="button"
                        onClick={() => setClusterEnabled((c) => !c)}
                        className={`p-1.5 rounded border ${
                          clusterEnabled
                            ? "bg-[#C89D3C] text-[#0F243A] border-[#C89D3C]"
                            : "bg-white text-slate-700 border-slate-300"
                        }`}
                        title="Agrupar / Cluster"
                        aria-label="Agrupar pines"
                      >
                        <Layers className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setMapZoom((z) => Math.min(1.35, +(z + 0.12).toFixed(2)))}
                        className="p-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-100"
                        aria-label="Acercar"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setMapZoom((z) => Math.max(0.85, +(z - 0.12).toFixed(2)))}
                        className="p-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-100"
                        aria-label="Alejar"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleCenterMap}
                        className="p-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-100"
                        aria-label="Centrar en Tijuana"
                      >
                        <Crosshair className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Lienzo arrastrable */}
                  <div
                    onMouseDown={handleMapMouseDown}
                    onMouseMove={handleMapMouseMove}
                    onMouseUp={handleMapMouseUp}
                    onMouseLeave={handleMapMouseUp}
                    className={`relative h-[430px] w-full bg-white overflow-hidden select-none ${
                      isDraggingMap ? "cursor-grabbing" : "cursor-grab"
                    }`}
                  >
                    <div
                      className="w-full h-full transition-transform duration-150 origin-center relative"
                      style={{
                        transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${mapZoom})`,
                      }}
                    >
                      <svg
                        viewBox="0 0 600 440"
                        className="w-full h-full"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect width="600" height="440" fill="#FFFFFF" />
                        <rect x="0" y="0" width="54" height="440" fill="#E3EFF8" />
                        <line x1="54" y1="0" x2="54" y2="440" stroke="#9EC2DF" strokeWidth="1.5" />
                        <rect x="195" y="95" width="76" height="42" rx="6" fill="#E6F3E8" />
                        <rect x="365" y="215" width="90" height="48" rx="6" fill="#E6F3E8" />
                        <g fill="#F6F7F9" stroke="#E2E6EC" strokeWidth="1">
                          <rect x="95" y="65" width="80" height="55" rx="4" />
                          <rect x="280" y="65" width="95" height="55" rx="4" />
                          <rect x="395" y="65" width="115" height="55" rx="4" />
                          <rect x="95" y="150" width="90" height="65" rx="4" />
                          <rect x="205" y="155" width="110" height="60" rx="4" />
                          <rect x="335" y="150" width="120" height="52" rx="4" />
                          <rect x="120" y="245" width="115" height="75" rx="4" />
                          <rect x="255" y="245" width="95" height="70" rx="4" />
                          <rect x="370" y="280" width="130" height="70" rx="4" />
                        </g>
                        <g stroke="#DCE1E7" fill="none" strokeLinecap="round">
                          <path d="M54 135 H580" strokeWidth="6" />
                          <path d="M54 230 H580" strokeWidth="8" />
                          <path d="M54 335 H580" strokeWidth="5" />
                          <path d="M185 15 V425" strokeWidth="5" />
                          <path d="M328 15 V425" strokeWidth="7" />
                          <path d="M468 15 V425" strokeWidth="6" />
                        </g>
                      </svg>

                      {TIJUANA_ZONES.map((z) => (
                        <div
                          key={z.nombre}
                          style={{ left: `${z.x}%`, top: `${z.y}%` }}
                          className="-translate-x-1/2 -translate-y-1/2 absolute px-2 py-0.5 rounded bg-white/95 border border-slate-200 text-[10px] font-semibold text-slate-600 pointer-events-none"
                        >
                          {z.nombre}
                        </div>
                      ))}

                      {mapClustersOrPins.map((entry, idx) => {
                        if (entry.kind === "cluster") {
                          return (
                            <button
                              key={`cluster-${entry.zona}-${idx}`}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setClusterEnabled(false);
                                setMapZoom(1.12);
                                setSelectedPropId(entry.items[0].id);
                              }}
                              style={{ left: `${entry.x}%`, top: `${entry.y}%` }}
                              className="-translate-x-1/2 -translate-y-1/2 absolute z-20 px-2.5 py-1.5 rounded-full bg-[#16324F] text-[#E6C26B] border-2 border-[#C89D3C] text-xs font-bold shadow"
                            >
                              {entry.items.length} en {entry.zona}
                            </button>
                          );
                        }
                        const p = entry.property;
                        const isSel = activeProperty?.id === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPropId(p.id);
                            }}
                            style={{ left: `${p.mapX}%`, top: `${p.mapY}%` }}
                            className={`-translate-x-1/2 -translate-y-full absolute flex flex-col items-center transition ${
                              isSel ? "z-20 scale-110" : "z-10 hover:scale-105"
                            }`}
                          >
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold shadow-sm whitespace-nowrap ${
                                isSel
                                  ? "bg-[#16324F] text-[#E6C26B] border border-[#C89D3C]"
                                  : "bg-white text-[#16324F] border border-slate-300"
                              }`}
                            >
                              ${(p.precio / 1000).toFixed(0)}k
                            </span>
                            <MapPin
                              className={`w-6 h-6 -mt-0.5 ${
                                isSel
                                  ? "text-[#C89D3C] fill-[#16324F]"
                                  : "text-[#16324F] fill-[#E6C26B]"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tarjeta flotante inferior del pin activo */}
                  {activeProperty && (
                    <div className="p-4 border-t border-slate-200 bg-[#FCFBF8] space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold text-[#C89D3C]">
                            {activeProperty.estatus} • {activeProperty.operacion}
                          </div>
                          <div className="text-sm font-bold text-[#16324F] truncate">
                            {activeProperty.titulo}
                          </div>
                          <div className="text-xs text-[#52657A]">
                            ${formatMoney(activeProperty.precio, activeProperty.moneda)}{" "}
                            {activeProperty.periodo}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDetailProperty(activeProperty)}
                          className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB]"
                        >
                          Ver Ficha
                        </button>
                      </div>

                      {/* El pin exacto de Google Maps NO se publica en listados públicos */}
                      {!isPublicView && activeProperty.googleMapsPinUrl ? (
                        <div className="pt-1 flex items-center justify-between text-xs">
                          <span className="text-[#52657A]">Pin interno para prospectos/equipo:</span>
                          <a
                            href={activeProperty.googleMapsPinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-[#16324F] underline flex items-center gap-1"
                          >
                            Abrir en Google Maps <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      ) : (
                        <div className="text-[11px] text-[#52657A] flex items-center gap-1">
                          <Lock className="w-3 h-3 text-[#C89D3C]" />
                          Ubicación exacta de Google Maps disponible al contactar o iniciar sesión.
                        </div>
                      )}
                    </div>
                  )}
                </aside>
              )}
            </div>
          </>
        )}

        {/* ============================================================
            PESTAÑA 2: QUIERO VENDER / RENTAR
           ============================================================ */}
        {activeTab === "vender" && (
          <section
            className="max-w-4xl mx-auto rounded-2xl p-6 sm:p-8 border border-[#DFD3BE]"
            style={{ backgroundColor: PALETTE.cardSurface }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-[#C89D3C]">
              Captación de Propietarios • Tijuana, B.C.
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#16324F] mt-1">
              Quiero Vender / Rentar mi Propiedad
            </h1>
            <p className="text-sm text-[#52657A] mt-1 mb-6">
              Tu solicitud pasa a revisión y aprobación de propietarios dentro del CRM.
            </p>

            <form onSubmit={handleOwnerSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Nombre del Propietario *
                </label>
                <input
                  type="text"
                  required
                  value={ownerForm.propietario}
                  onChange={(e) => setOwnerForm({ ...ownerForm, propietario: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Teléfono / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={ownerForm.telefono}
                  onChange={(e) => setOwnerForm({ ...ownerForm, telefono: e.target.value })}
                  placeholder="664 797 6755"
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Operación
                </label>
                <select
                  value={ownerForm.operacion}
                  onChange={(e) => setOwnerForm({ ...ownerForm, operacion: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                >
                  <option value="Venta">Venta</option>
                  <option value="Renta">Renta</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Tipo de Inmueble
                </label>
                <select
                  value={ownerForm.tipo}
                  onChange={(e) => setOwnerForm({ ...ownerForm, tipo: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                >
                  <option value="Terreno">Terreno</option>
                  <option value="Casa">Casa</option>
                  <option value="Residencia">Residencia</option>
                  <option value="Departamento">Departamento</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Colonia o Zona en Tijuana
                </label>
                <input
                  type="text"
                  value={ownerForm.colonia}
                  onChange={(e) => setOwnerForm({ ...ownerForm, colonia: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Precio Solicitado (MXN)
                </label>
                <input
                  type="number"
                  value={ownerForm.precioSolicitado}
                  onChange={(e) =>
                    setOwnerForm({ ...ownerForm, precioSolicitado: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Terreno (m²)
                </label>
                <input
                  type="number"
                  value={ownerForm.terrenoM2}
                  onChange={(e) => setOwnerForm({ ...ownerForm, terrenoM2: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  % Comisión Compartida (Bolsa Inmobiliaria)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={ownerForm.comisionPorcentaje}
                  onChange={(e) =>
                    setOwnerForm({ ...ownerForm, comisionPorcentaje: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2 flex items-center gap-2">
                <input
                  id="owner-bolsa"
                  type="checkbox"
                  checked={ownerForm.bolsaInmobiliaria}
                  onChange={(e) =>
                    setOwnerForm({ ...ownerForm, bolsaInmobiliaria: e.target.checked })
                  }
                  className="rounded border-[#C89D3C]"
                />
                <label htmlFor="owner-bolsa" className="text-xs font-semibold text-[#16324F]">
                  Participa en BOLSA INMOBILIARIA
                </label>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Notas / Documentación
                </label>
                <textarea
                  rows={3}
                  value={ownerForm.notas}
                  onChange={(e) => setOwnerForm({ ...ownerForm, notas: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A]"
                >
                  Enviar Propiedad a Aprobación
                </button>
              </div>
            </form>
          </section>
        )}

        {/* ============================================================
            PESTAÑA 3: BLOG TIJUANA
           ============================================================ */}
        {activeTab === "blog" && (
          <section className="space-y-6">
            <div
              className="rounded-2xl p-6 border border-[#DFD3BE]"
              style={{ backgroundColor: PALETTE.sandWarm }}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#C89D3C]">
                Contenido Local • Tijuana, B.C.
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#16324F] mt-1">
                Blog Tijuana y Guiones de Reel sin Rostro
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="rounded-2xl p-6 border border-[#DFD3BE] space-y-3"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#C89D3C]">{post.categoria}</span>
                    <span className="px-2 py-0.5 rounded bg-[#EFE6D5] text-[#16324F] font-semibold">
                      {post.estado}
                    </span>
                  </div>
                  <h2 className="font-serif text-xl font-bold text-[#16324F]">{post.titulo}</h2>
                  <p className="text-xs sm:text-sm text-[#52657A]">{post.resumen}</p>
                  <div className="p-3.5 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] text-xs">
                    <strong>Guion Reel (voz en off):</strong> {post.guionReel}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(post.id, `${post.titulo}\n\n${post.guionReel}`)}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB] inline-flex items-center gap-1.5"
                  >
                    {copiedKey === post.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E6C26B]" /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#E6C26B]" /> Copiar Guion
                      </>
                    )}
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================
            PESTAÑA 4: NOTARÍAS Y PERITOS
           ============================================================ */}
        {activeTab === "notarias" && (
          <section className="space-y-6">
            <div
              className="rounded-2xl p-6 border border-[#DFD3BE]"
              style={{ backgroundColor: PALETTE.sandWarm }}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#C89D3C]">
                Respaldo Legal y Valuación • Tijuana, B.C.
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#16324F] mt-1">
                Notarías y Peritos Valuadores
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {notaries.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl p-6 border border-[#DFD3BE] space-y-2"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <div className="font-serif text-lg font-bold text-[#16324F]">{item.nombre}</div>
                  <div className="text-xs font-semibold text-[#C89D3C]">{item.especialidad}</div>
                  <div className="text-xs text-[#52657A]">{item.contacto}</div>
                  <div className="text-xs font-semibold text-[#16324F] pt-1">
                    Tel: {item.telefono}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================
            PESTAÑA 5: CREAR CUENTA (PARTICIPA EN BOLSA INMOBILIARIA)
           ============================================================ */}
        {activeTab === "crear-cuenta" && (
          <section
            className="max-w-3xl mx-auto rounded-2xl p-6 sm:p-8 border border-[#DFD3BE]"
            style={{ backgroundColor: PALETTE.cardSurface }}
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#C89D3C]">
              RED VISION inmobiliaria • Registro de Cuenta
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#16324F] mt-1 mb-5">
              CREAR CUENTA
            </h1>

            {regError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-300 text-xs text-red-800 font-medium">
                {regError}
              </div>
            )}

            <form onSubmit={handleCreateAccount} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  required
                  value={regForm.nombre}
                  onChange={(e) => setRegForm({ ...regForm, nombre: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Nombre de Usuario *
                </label>
                <input
                  type="text"
                  required
                  value={regForm.usuario}
                  onChange={(e) => setRegForm({ ...regForm, usuario: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Contraseña (mínimo 8 caracteres) *
                </label>
                <div className="relative">
                  <input
                    type={showRegPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={regForm.password}
                    onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                    className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] pl-3.5 pr-10 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword((s) => !s)}
                    className="absolute right-2.5 top-2 text-[#52657A]"
                    aria-label="Mostrar u ocultar contraseña"
                  >
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Rol
                </label>
                <select
                  value={regForm.rol}
                  onChange={(e) => setRegForm({ ...regForm, rol: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                >
                  <option value="Asesor">Asesor</option>
                  <option value="Colaborador">Colaborador</option>
                  <option value="Agente Profesional">Agente Profesional</option>
                  <option value="Perito">Perito</option>
                </select>
              </div>

              {regForm.rol === "Agente Profesional" && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#16324F] mb-1">
                    Número de Licencia de Agente Profesional Inmobiliario *
                  </label>
                  <input
                    type="text"
                    required
                    value={regForm.licenciaNumero}
                    onChange={(e) => setRegForm({ ...regForm, licenciaNumero: e.target.value })}
                    placeholder="Ej. LIC-BC-2026-000"
                    className="w-full rounded-xl bg-[#F7F3EB] border border-[#C89D3C] px-3.5 py-2 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  value={regForm.telefono}
                  onChange={(e) => setRegForm({ ...regForm, telefono: e.target.value })}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  % Comisión Compartida (sobre valor final de venta)
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max="100"
                  value={regForm.comisionCompartidaPct}
                  onChange={(e) =>
                    setRegForm({ ...regForm, comisionCompartidaPct: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2 flex items-center gap-2 p-3 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5]">
                <input
                  id="reg-bolsa"
                  type="checkbox"
                  checked={regForm.participaBolsaInmobiliaria}
                  onChange={(e) =>
                    setRegForm({
                      ...regForm,
                      participaBolsaInmobiliaria: e.target.checked,
                    })
                  }
                />
                <label htmlFor="reg-bolsa" className="text-xs font-bold text-[#16324F]">
                  PARTICIPA EN BOLSA INMOBILIARIA
                </label>
              </div>

              <div className="sm:col-span-2 flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A]"
                >
                  Crear Cuenta y Entrar al CRM
                </button>
              </div>
            </form>
          </section>
        )}

        {/* ============================================================
            PESTAÑA 6: CRM (INVENTARIO / BOLSA, EDITAR, PERMISOS, MUO, LEADS, CAPTACIONES, SOFI, CONTRATOS, EQUIPO)
           ============================================================ */}
        {activeTab === "crm" && session?.isAuthenticated && (
          <section className="space-y-6">
            <div
              className="rounded-2xl p-5 sm:p-6 border border-[#DFD3BE] flex flex-col md:flex-row md:items-center justify-between gap-4"
              style={{ backgroundColor: PALETTE.sandWarm }}
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#C89D3C]">
                  CRM Inmobiliario • Rol Activo: {effectiveRole}
                </div>
                <h1 className="font-serif text-2xl font-bold text-[#16324F] mt-0.5">
                  {realUser?.nombre} — {realUser?.folio}
                </h1>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: "inventario", label: "Inventario / Bolsa", icon: Building2 },
                  { id: "muo", label: "Pre-Calificador MUO 2026", icon: Calculator },
                  { id: "leads", label: "Leads", icon: Users },
                  { id: "captaciones", label: "Captaciones", icon: ClipboardCheck },
                  { id: "sofi", label: "SOFI IA", icon: Sparkles },
                  { id: "contratos", label: "Contratos", icon: FileText },
                  { id: "equipo", label: "Equipo", icon: ShieldCheck },
                ].map((t) => {
                  const IconC = t.icon;
                  const active = crmTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setCrmTab(t.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border ${
                        active
                          ? "bg-[#16324F] text-[#F7F3EB] border-[#16324F]"
                          : "bg-[#FCFBF8] text-[#16324F] border-[#DFD3BE]"
                      }`}
                    >
                      <IconC className="w-3.5 h-3.5 text-[#C89D3C]" />
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6A. INVENTARIO / BOLSA INMOBILIARIA + ALTA / EDICIÓN COMPLETA */}
            {crmTab === "inventario" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Formulario Crear / Editar Propiedad */}
                <div
                  className="lg:col-span-6 rounded-2xl p-6 border border-[#DFD3BE] space-y-4"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#EFE6D5] pb-3">
                    <h2 className="font-serif text-xl font-bold text-[#16324F]">
                      {editingPropId
                        ? `Editar Propiedad (${editingPropId})`
                        : "Nueva Propiedad en Inventario / Bolsa"}
                    </h2>
                    {editingPropId && (
                      <button
                        type="button"
                        onClick={startNewProperty}
                        className="text-xs font-semibold text-[#C89D3C] underline"
                      >
                        Cancelar edición
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleSaveProperty} className="space-y-3 text-sm">
                    <div>
                      <label className="block text-xs font-semibold text-[#16324F] mb-1">
                        Título de la Propiedad *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={!canEditInCurrentView}
                        value={propForm.titulo}
                        onChange={(e) => setPropForm({ ...propForm, titulo: e.target.value })}
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#16324F] mb-1">
                          Operación
                        </label>
                        <select
                          disabled={!canEditInCurrentView}
                          value={propForm.operacion}
                          onChange={(e) => setPropForm({ ...propForm, operacion: e.target.value })}
                          className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        >
                          <option value="Venta">Venta</option>
                          <option value="Renta">Renta</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#16324F] mb-1">
                          Tipo
                        </label>
                        <select
                          disabled={!canEditInCurrentView}
                          value={propForm.tipo}
                          onChange={(e) => setPropForm({ ...propForm, tipo: e.target.value })}
                          className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        >
                          <option value="Casa">Casa</option>
                          <option value="Residencia">Residencia</option>
                          <option value="Terreno">Terreno</option>
                          <option value="Departamento">Departamento</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#16324F] mb-1">
                          Estatus
                        </label>
                        <select
                          disabled={!canEditInCurrentView}
                          value={propForm.estatus}
                          onChange={(e) => setPropForm({ ...propForm, estatus: e.target.value })}
                          className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        >
                          {RENTAL_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#16324F] mb-1">
                          Colonia / Zona Tijuana *
                        </label>
                        <input
                          type="text"
                          required
                          disabled={!canEditInCurrentView}
                          value={propForm.colonia}
                          onChange={(e) => setPropForm({ ...propForm, colonia: e.target.value })}
                          className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#16324F] mb-1">
                          Precio (MXN)
                        </label>
                        <input
                          type="number"
                          disabled={!canEditInCurrentView}
                          value={propForm.precio}
                          onChange={(e) => setPropForm({ ...propForm, precio: e.target.value })}
                          className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#16324F] mb-1">
                          Terreno m²
                        </label>
                        <input
                          type="number"
                          disabled={!canEditInCurrentView}
                          value={propForm.terrenoM2}
                          onChange={(e) => setPropForm({ ...propForm, terrenoM2: e.target.value })}
                          className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#16324F] mb-1">
                          Const. m²
                        </label>
                        <input
                          type="number"
                          disabled={!canEditInCurrentView}
                          value={propForm.construccionM2}
                          onChange={(e) =>
                            setPropForm({ ...propForm, construccionM2: e.target.value })
                          }
                          className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#16324F] mb-1">
                          % Comisión Venta
                        </label>
                        <input
                          type="number"
                          step="0.5"
                          disabled={!canEditInCurrentView}
                          value={propForm.comisionPorcentaje}
                          onChange={(e) =>
                            setPropForm({
                              ...propForm,
                              comisionPorcentaje: e.target.value,
                            })
                          }
                          className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        />
                      </div>
                    </div>

                    {/* Marcar como Bolsa Inmobiliaria */}
                    <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#C89D3C]/40 flex items-center justify-between gap-2">
                      <label className="flex items-center gap-2 text-xs font-bold text-[#16324F] cursor-pointer">
                        <input
                          type="checkbox"
                          disabled={!canEditInCurrentView}
                          checked={propForm.bolsaInmobiliaria}
                          onChange={(e) =>
                            setPropForm({
                              ...propForm,
                              bolsaInmobiliaria: e.target.checked,
                            })
                          }
                        />
                        Marcar como Bolsa Inmobiliaria
                      </label>
                      <span className="text-[11px] text-[#52657A]">
                        {propForm.bolsaInmobiliaria
                          ? "Comisión compartida"
                          : "Gestión individual"}
                      </span>
                    </div>

                    {/* Datos privados y visibilidad por campo */}
                    <div className="p-3.5 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] space-y-2.5">
                      <div className="text-xs font-bold text-[#16324F]">
                        Expediente, Reglas de Visibilidad y Pin Google Maps (Privado)
                      </div>

                      {[
                        { key: "direccionExacta", label: "Dirección Exacta" },
                        { key: "claveCatastral", label: "Clave Catastral" },
                        { key: "folioReal", label: "Folio Real" },
                        { key: "partida", label: "Partida" },
                        { key: "colindancias", label: "Colindancias" },
                        { key: "etapaInfonavit", label: "Etapa / INFONAVIT" },
                      ].map((field) => (
                        <div
                          key={field.key}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                        >
                          <input
                            type="text"
                            disabled={!canEditInCurrentView}
                            placeholder={field.label}
                            value={propForm[field.key]}
                            onChange={(e) =>
                              setPropForm({ ...propForm, [field.key]: e.target.value })
                            }
                            className="sm:col-span-8 rounded-lg bg-[#FCFBF8] border border-[#DFD3BE] px-2.5 py-1.5 text-xs"
                          />
                          <select
                            disabled={effectiveRole !== "Directora"}
                            value={propForm.visibilidad[field.key]}
                            onChange={(e) =>
                              setPropForm({
                                ...propForm,
                                visibilidad: {
                                  ...propForm.visibilidad,
                                  [field.key]: e.target.value,
                                },
                              })
                            }
                            className="sm:col-span-4 rounded-lg bg-[#FCFBF8] border border-[#DFD3BE] px-2 py-1.5 text-[11px] font-semibold"
                          >
                            <option value="Público">Público</option>
                            <option value="Asesor">Asesor</option>
                            <option value="Solo Directora">Solo Directora</option>
                          </select>
                        </div>
                      ))}

                      <div>
                        <label className="block text-[11px] font-semibold text-[#52657A] mb-1">
                          Enlace Google Maps (no público en catálogo general)
                        </label>
                        <input
                          type="url"
                          disabled={!canEditInCurrentView}
                          value={propForm.googleMapsPinUrl}
                          onChange={(e) =>
                            setPropForm({ ...propForm, googleMapsPinUrl: e.target.value })
                          }
                          className="w-full rounded-lg bg-[#FCFBF8] border border-[#DFD3BE] px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    {/* Carga de imágenes (archivo o URL) y enlaces de video publicados */}
                    <div className="p-3.5 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] space-y-2.5">
                      <div className="text-xs font-bold text-[#16324F]">
                        Imágenes y Enlaces de Video (Facebook / Instagram / Reels)
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="px-3 py-1.5 rounded-lg bg-[#16324F] text-[#F7F3EB] text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5">
                          <Upload className="w-3.5 h-3.5 text-[#E6C26B]" />
                          Subir Fotos
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            disabled={!canEditInCurrentView}
                            onChange={handleImageFileUpload}
                            className="hidden"
                          />
                        </label>
                        <input
                          type="url"
                          disabled={!canEditInCurrentView}
                          placeholder="O pegar URL de imagen..."
                          value={propForm.imagenUrl}
                          onChange={(e) => setPropForm({ ...propForm, imagenUrl: e.target.value })}
                          className="flex-1 min-w-[160px] rounded-lg bg-[#FCFBF8] border border-[#DFD3BE] px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          disabled={!canEditInCurrentView}
                          onClick={handleAddImageUrl}
                          className="px-2.5 py-1.5 rounded-lg bg-[#EFE6D5] text-[#16324F] text-xs font-semibold border border-[#C89D3C]/50"
                        >
                          Agregar URL
                        </button>
                      </div>

                      {propForm.imagenes.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {propForm.imagenes.map((img, i) => (
                            <div key={`${i}-${img.slice(0, 12)}`} className="relative w-16 h-12 rounded overflow-hidden border border-[#C89D3C]">
                              <img src={img} alt="Vista previa" className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() =>
                                  setPropForm((prev) => ({
                                    ...prev,
                                    imagenes: prev.imagenes.filter((_, idx) => idx !== i),
                                  }))
                                }
                                className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#0F243A] text-white flex items-center justify-center text-[10px]"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <select
                          disabled={!canEditInCurrentView}
                          value={propForm.videoCanal}
                          onChange={(e) => setPropForm({ ...propForm, videoCanal: e.target.value })}
                          className="rounded-lg bg-[#FCFBF8] border border-[#DFD3BE] px-2 py-1.5 text-xs"
                        >
                          <option value="Facebook Reel">Facebook Reel</option>
                          <option value="Instagram Reel">Instagram Reel</option>
                          <option value="Video Publicado">Video Publicado</option>
                        </select>
                        <input
                          type="url"
                          disabled={!canEditInCurrentView}
                          placeholder="Enlace de video/reel publicado..."
                          value={propForm.videoUrl}
                          onChange={(e) => setPropForm({ ...propForm, videoUrl: e.target.value })}
                          className="flex-1 min-w-[160px] rounded-lg bg-[#FCFBF8] border border-[#DFD3BE] px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          disabled={!canEditInCurrentView}
                          onClick={handleAddVideoLink}
                          className="px-2.5 py-1.5 rounded-lg bg-[#EFE6D5] text-[#16324F] text-xs font-semibold border border-[#C89D3C]/50"
                        >
                          Añadir Video
                        </button>
                      </div>

                      {propForm.videoLinks.length > 0 && (
                        <div className="space-y-1 text-xs">
                          {propForm.videoLinks.map((v, idx) => (
                            <div
                              key={`${v.url}-${idx}`}
                              className="flex items-center justify-between bg-[#FCFBF8] px-2.5 py-1 rounded border border-[#EFE6D5]"
                            >
                              <span className="truncate">
                                <strong>{v.canal}:</strong> {v.url}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setPropForm((prev) => ({
                                    ...prev,
                                    videoLinks: prev.videoLinks.filter((_, i) => i !== idx),
                                  }))
                                }
                                className="text-red-700 text-[11px] font-semibold ml-2"
                              >
                                Quitar
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={!canEditInCurrentView}
                      className="w-full py-2.5 rounded-xl text-sm font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A] disabled:opacity-50"
                    >
                      {editingPropId ? "Guardar Cambios de Propiedad" : "Guardar Propiedad"}
                    </button>
                  </form>
                </div>

                {/* Lista de Propiedades en Inventario / Bolsa */}
                <div
                  className="lg:col-span-6 rounded-2xl p-6 border border-[#DFD3BE] space-y-3"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <h2 className="font-serif text-xl font-bold text-[#16324F]">
                    Inventario Registrado ({properties.length})
                  </h2>

                  {properties.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#16324F]">
                          {p.id} • {p.estatus}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            p.bolsaInmobiliaria
                              ? "bg-[#C89D3C] text-[#0F243A]"
                              : "bg-[#FCFBF8] text-[#52657A] border border-[#DFD3BE]"
                          }`}
                        >
                          {p.bolsaInmobiliaria
                            ? `Bolsa Inmobiliaria (${p.comisionPorcentaje}%)`
                            : `Individual (${p.comisionPorcentaje}%)`}
                        </span>
                      </div>

                      <div className="font-serif font-bold text-sm text-[#16324F]">{p.titulo}</div>
                      <div className="text-xs text-[#52657A]">
                        ${formatMoney(p.precio, p.moneda)} {p.periodo} • {p.colonia} • Asesor:{" "}
                        {p.asesorAsignado}
                      </div>

                      {/* Datos sensibles según rol efectivo y regla del campo */}
                      <div className="text-xs bg-[#FCFBF8] p-2.5 rounded-lg border border-[#EFE6D5] space-y-1">
                        <div>
                          <strong>Dirección exacta:</strong>{" "}
                          {canViewPrivateField(p, "direccionExacta")
                            ? p.datosPrivados?.direccionExacta
                            : "Restringido por visibilidad"}
                        </div>
                        <div>
                          <strong>Clave catastral / Folio real:</strong>{" "}
                          {canViewPrivateField(p, "claveCatastral")
                            ? `${p.datosPrivados?.claveCatastral} / ${p.datosPrivados?.folioReal}`
                            : "Solo Directora / Autorizado"}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={!canEditInCurrentView}
                          onClick={() => startEditProperty(p)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB] inline-flex items-center gap-1 disabled:opacity-40"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-[#E6C26B]" />
                          Editar Propiedad
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSharePropertyLink(p)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FCFBF8] text-[#16324F] border border-[#C89D3C]/60 inline-flex items-center gap-1"
                        >
                          <Share2 className="w-3.5 h-3.5 text-[#C89D3C]" />
                          Compartir Ubicación
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6B. PRE-CALIFICADOR MUO 2026 */}
            {crmTab === "muo" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div
                  className="lg:col-span-6 rounded-2xl p-6 border border-[#DFD3BE] space-y-3"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <h2 className="font-serif text-xl font-bold text-[#16324F]">
                    Pre-Calificador Infonavit MUO 2026
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Ingreso Mensual (MXN)
                      </label>
                      <input
                        type="number"
                        value={muoForm.ingresoMensual}
                        onChange={(e) =>
                          setMuoForm({ ...muoForm, ingresoMensual: Number(e.target.value) })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Deuda Mensual (MXN)
                      </label>
                      <input
                        type="number"
                        value={muoForm.deudaMensual}
                        onChange={(e) =>
                          setMuoForm({ ...muoForm, deudaMensual: Number(e.target.value) })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Puntaje MUO</label>
                      <input
                        type="number"
                        value={muoForm.puntajeMuo}
                        onChange={(e) =>
                          setMuoForm({ ...muoForm, puntajeMuo: Number(e.target.value) })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">MOP Buró (1–9)</label>
                      <input
                        type="number"
                        min="1"
                        max="9"
                        value={muoForm.mopScore}
                        onChange={(e) =>
                          setMuoForm({ ...muoForm, mopScore: Number(e.target.value) })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Subcuenta Vivienda (MXN)
                      </label>
                      <input
                        type="number"
                        value={muoForm.subcuenta}
                        onChange={(e) =>
                          setMuoForm({ ...muoForm, subcuenta: Number(e.target.value) })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>
                    <div className="flex items-end pb-2">
                      <label className="flex items-center gap-2 text-xs font-semibold">
                        <input
                          type="checkbox"
                          checked={muoForm.buroAlCorriente}
                          onChange={(e) =>
                            setMuoForm({ ...muoForm, buroAlCorriente: e.target.checked })
                          }
                        />
                        Buró al corriente
                      </label>
                    </div>
                  </div>
                </div>

                <div
                  className="lg:col-span-6 rounded-2xl p-6 border border-[#C89D3C] space-y-3"
                  style={{ backgroundColor: PALETTE.sandWarm }}
                >
                  <h3 className="font-serif text-xl font-bold text-[#16324F]">Dictamen MUO 2026</h3>
                  <div className="p-4 rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] space-y-2 text-sm">
                    <div>
                      <strong>Relación Deuda/Ingreso (DTI):</strong> {muoResult.dti}% (Límite ≤ 40%)
                    </div>
                    <div>
                      <strong>Puntaje MUO (≥ 1060):</strong>{" "}
                      {muoResult.puntosOk ? "Cumple" : "No cumple"}
                    </div>
                    <div>
                      <strong>Historial / MOP (≤ 2):</strong>{" "}
                      {muoResult.mopOk ? "Aprobado" : "Observación / Rechazo"}
                    </div>
                    <div className="pt-2 border-t border-[#EFE6D5] text-base font-bold text-[#16324F]">
                      {muoResult.aprobado
                        ? `APROBADO — Crédito Estimado: $${formatMoney(muoResult.montoEstimado)}`
                        : "NO APTO POR HISTORIAL / DTI / PUNTAJE"}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 6C. LEADS OMNICANAL */}
            {crmTab === "leads" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={handleAddLead}
                  className="lg:col-span-5 rounded-2xl p-6 border border-[#DFD3BE] space-y-3"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <h2 className="font-serif text-xl font-bold text-[#16324F]">Nuevo Lead</h2>
                  <input
                    type="text"
                    required
                    placeholder="Nombre del prospecto *"
                    value={newLeadForm.nombre}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, nombre: e.target.value })}
                    className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={newLeadForm.canal}
                      onChange={(e) => setNewLeadForm({ ...newLeadForm, canal: e.target.value })}
                      className="rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2 text-sm"
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Facebook">Facebook</option>
                      <option value="Instagram">Instagram</option>
                    </select>
                    <input
                      type="tel"
                      placeholder="Teléfono"
                      value={newLeadForm.telefono}
                      onChange={(e) => setNewLeadForm({ ...newLeadForm, telefono: e.target.value })}
                      className="rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2 text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Propiedad / zona de interés"
                    value={newLeadForm.interes}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, interes: e.target.value })}
                    className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl text-sm font-semibold bg-[#16324F] text-[#F7F3EB]"
                  >
                    Agregar Lead
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {leads.map((ld) => (
                    <div
                      key={ld.id}
                      className="rounded-2xl p-4 border border-[#DFD3BE] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      style={{ backgroundColor: PALETTE.cardSurface }}
                    >
                      <div>
                        <div className="text-xs font-bold text-[#C89D3C]">
                          {ld.id} • {ld.canal} • {ld.etapa}
                        </div>
                        <div className="font-serif font-bold text-base text-[#16324F]">
                          {ld.nombre} ({ld.telefono})
                        </div>
                        <div className="text-xs text-[#52657A]">
                          Interés: {ld.interes} • Asesor: {ld.asesor}
                        </div>
                      </div>
                      <div className="text-xs font-bold text-[#16324F]">
                        MUO: {ld.puntajeMuo} | MOP: {ld.mopScore}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6D. CAPTACIONES DE PROPIETARIOS (APROBACIÓN) */}
            {crmTab === "captaciones" && (
              <div className="space-y-3">
                {captures.map((cap) => (
                  <div
                    key={cap.id}
                    className="rounded-2xl p-5 border border-[#DFD3BE] flex flex-col md:flex-row md:items-center justify-between gap-4"
                    style={{ backgroundColor: PALETTE.cardSurface }}
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-[#C89D3C]">
                        {cap.id} • {cap.estado} • Bolsa:{" "}
                        {cap.bolsaInmobiliaria ? `Sí (${cap.comisionPorcentaje}%)` : "No"}
                      </div>
                      <div className="font-serif text-lg font-bold text-[#16324F]">
                        {cap.propietario} — {cap.tipo} en {cap.operacion}
                      </div>
                      <div className="text-xs text-[#52657A]">
                        {cap.colonia} • ${formatMoney(cap.precioSolicitado)} MXN • Tel:{" "}
                        {cap.telefono}
                      </div>
                    </div>

                    {cap.estado === "Pendiente de Aprobación" && canEditInCurrentView && (
                      <button
                        type="button"
                        onClick={() => handleApproveCapture(cap)}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-[#16324F] text-[#E6C26B] shrink-0"
                      >
                        Aprobar e Incorporar
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* 6E. SOFI IA (COPY, SEO, GUION REEL SIN ROSTRO) */}
            {crmTab === "sofi" && (
              <div
                className="rounded-2xl p-6 border border-[#DFD3BE] space-y-4"
                style={{ backgroundColor: PALETTE.cardSurface }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-[#16324F]">Propiedad:</label>
                    <select
                      value={sofiPropId}
                      onChange={(e) => setSofiPropId(e.target.value)}
                      className="rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2 text-xs font-semibold"
                    >
                      {properties.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.id} — {p.titulo}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("sofi", sofiOutput)}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB] inline-flex items-center gap-1.5"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#E6C26B]" /> Copiar Todo
                  </button>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm p-4 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5]">
                  {sofiOutput}
                </pre>
              </div>
            )}

            {/* 6F. CONTRATOS EDITABLES + CARGA/REEMPLAZO DE PLANTILLA */}
            {crmTab === "contratos" && (
              <div
                className="rounded-2xl p-6 border border-[#DFD3BE] space-y-4"
                style={{ backgroundColor: PALETTE.cardSurface }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-serif text-xl font-bold text-[#16324F]">
                    Contrato Editable y Plantilla
                  </h2>
                  <div className="flex items-center gap-2">
                    <label className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#EFE6D5] text-[#16324F] border border-[#C89D3C] cursor-pointer inline-flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5" />
                      Subir / Reemplazar Plantilla (.txt/.md)
                      <input
                        type="file"
                        accept=".txt,.md,text/plain"
                        onChange={handleTemplateFileUpload}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => handleCopy("contrato-edit", contractEditableText)}
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB] inline-flex items-center gap-1.5"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#E6C26B]" /> Copiar Contrato
                    </button>
                  </div>
                </div>

                <textarea
                  rows={12}
                  value={contractEditableText}
                  onChange={(e) => setContractEditableText(e.target.value)}
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] p-4 text-xs sm:text-sm font-mono leading-relaxed"
                />
              </div>
            )}

            {/* 6G. EQUIPO Y MATRIZ DE PERMISOS DE DIRECTORA */}
            {crmTab === "equipo" && (
              <div
                className="rounded-2xl p-6 border border-[#DFD3BE] space-y-4"
                style={{ backgroundColor: PALETTE.cardSurface }}
              >
                <h2 className="font-serif text-xl font-bold text-[#16324F]">
                  Equipo, Contraseñas Temporales y Permisos
                </h2>

                <div className="space-y-4">
                  {users.map((u) => {
                    const isDir = u.rol === "Directora";
                    return (
                      <div
                        key={u.id}
                        className="p-4 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <div className="font-bold text-sm text-[#16324F]">
                              {u.nombre}{" "}
                              <span className="text-xs font-normal text-[#52657A]">
                                (@{u.usuario} • {u.rol} • {u.estado})
                              </span>
                            </div>
                            <div className="text-xs text-[#52657A]">
                              Bolsa Inmobiliaria: {u.bolsaInmobiliaria ? "Sí" : "No"} • Comisión:{" "}
                              {u.comisionCompartidaPct}%
                            </div>
                          </div>

                          {effectiveRole === "Directora" && !isDir && (
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleGenerateTempPassword(u.id)}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#16324F] text-[#E6C26B] inline-flex items-center gap-1"
                              >
                                <KeyRound className="w-3.5 h-3.5" /> Clave Temporal
                              </button>

                              {tempPassMap[u.id] && (
                                <div className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#FCFBF8] border border-[#C89D3C] text-xs font-mono">
                                  <span>
                                    {visibleTempPassId === u.id
                                      ? tempPassMap[u.id]
                                      : "••••••••"}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setVisibleTempPassId((cur) =>
                                        cur === u.id ? null : u.id
                                      )
                                    }
                                    aria-label="Ver u ocultar clave temporal"
                                  >
                                    {visibleTempPassId === u.id ? (
                                      <EyeOff className="w-3.5 h-3.5" />
                                    ) : (
                                      <Eye className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>
                              )}

                              <button
                                type="button"
                                onClick={() => handleToggleUserStatus(u.id)}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#FCFBF8] text-[#16324F] border border-[#DFD3BE]"
                              >
                                {u.estado === "Aprobado" ? "Suspender" : "Aprobar"}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteUser(u.id)}
                                className="p-1.5 rounded-lg bg-red-50 text-red-700 border border-red-200"
                                aria-label="Eliminar usuario"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Matriz de permisos de Directora */}
                        {effectiveRole === "Directora" && !isDir && (
                          <div className="flex flex-wrap gap-2 pt-1 border-t border-[#E5D7BC] text-xs">
                            {[
                              { key: "verInventarioExterno", label: "Ver inventario externo" },
                              { key: "publicarPropiedades", label: "Publicar propiedades" },
                              { key: "gestionarFueraBolsa", label: "Gestionar fuera de Bolsa" },
                              { key: "verDatosSensibles", label: "Ver datos sensibles" },
                            ].map((perm) => {
                              const active = Boolean(u.permisos?.[perm.key]);
                              return (
                                <button
                                  key={perm.key}
                                  type="button"
                                  onClick={() => handleToggleUserPerm(u.id, perm.key)}
                                  className={`px-2.5 py-1 rounded-lg font-semibold border ${
                                    active
                                      ? "bg-[#16324F] text-[#F7F3EB] border-[#16324F]"
                                      : "bg-[#FCFBF8] text-[#52657A] border-[#DFD3BE]"
                                  }`}
                                >
                                  {perm.label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* PIE DE PÁGINA */}
      <footer
        className="border-t border-[#C89D3C]/40 text-[#F7F3EB] mt-10"
        style={{ backgroundColor: PALETTE.slateNavy }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="space-y-2">
            <VisionLogo size={36} showSubtext={false} />
            <p className="text-[#DFD3BE]">
              VISIÓN Inmobiliaria Tijuana (RED VISION inmobiliaria) • Lic. Adriana Arroyo • Folio{" "}
              <strong className="text-[#E6C26B]">TIJ20260041</strong> • Tijuana, B.C.
            </p>
          </div>

          <div className="space-y-1">
            <div className="font-semibold uppercase tracking-wider text-[#E6C26B]">
              Contacto Directo
            </div>
            <div className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#C89D3C]" />
              <span>664 797 6755</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#DFD3BE]">
              <Mail className="w-3.5 h-3.5 text-[#C89D3C]" />
              <span>lic.adrianainmobiliaria@gmail.com</span>
            </div>
          </div>

          <div className="md:text-right text-[#DFD3BE]/80">
            © {new Date().getFullYear()} VISIÓN Inmobiliaria Tijuana.
          </div>
        </div>
      </footer>

      {/* MODAL FICHA DE PROPIEDAD */}
      {detailProperty && (
        <div className="fixed inset-0 z-50 bg-[#0F243A]/70 flex items-center justify-center p-4">
          <div
            className="max-w-2xl w-full rounded-2xl border border-[#C89D3C] overflow-hidden max-h-[90vh] overflow-y-auto"
            style={{ backgroundColor: PALETTE.cardSurface }}
          >
            <div className="relative h-56 bg-[#EFE6D5]">
              <img
                src={detailProperty.imagenes?.[0]}
                alt={detailProperty.titulo}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-md text-xs font-bold bg-[#16324F] text-[#E6C26B]">
                {detailProperty.estatus}
              </span>
              <button
                type="button"
                onClick={() => setDetailProperty(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#16324F] text-[#F7F3EB] flex items-center justify-center"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#C89D3C]">
                  {detailProperty.id} • {detailProperty.operacion} • {detailProperty.tipo}
                </span>
                <span className="text-lg font-bold text-[#16324F]">
                  ${formatMoney(detailProperty.precio, detailProperty.moneda)}{" "}
                  {detailProperty.periodo}
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-[#16324F]">
                {detailProperty.titulo}
              </h2>

              <p className="text-sm text-[#13293D]">{detailProperty.descripcion}</p>

              {detailProperty.videoLinks?.length > 0 && (
                <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] text-xs space-y-1">
                  <div className="font-bold text-[#16324F]">Videos publicados en canales:</div>
                  {detailProperty.videoLinks.map((v, idx) => (
                    <div key={`${v.url}-${idx}`}>
                      <strong>{v.canal}:</strong>{" "}
                      <a
                        href={v.url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline text-[#16324F]"
                      >
                        {v.url}
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {!isPublicView ? (
                <div className="p-3 rounded-xl bg-[#EFE6D5] border border-[#C89D3C]/40 text-xs space-y-1">
                  <div>
                    <strong>Dirección exacta:</strong>{" "}
                    {canViewPrivateField(detailProperty, "direccionExacta")
                      ? detailProperty.datosPrivados?.direccionExacta
                      : "Restringido"}
                  </div>
                  <div>
                    <strong>Pin Google Maps:</strong>{" "}
                    <a
                      href={detailProperty.googleMapsPinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline font-semibold"
                    >
                      {detailProperty.googleMapsPinUrl}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-[#52657A]">
                  Para recibir ubicación exacta y recorrido, comunícate al 664 797 6755 o inicia sesión.
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setDetailProperty(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#16324F] text-[#F7F3EB]"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL INICIAR SESIÓN (NUNCA PRECARGA CREDENCIALES DE DIRECTORA) */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 bg-[#0F243A]/70 flex items-center justify-center p-4">
          <div
            className="max-w-md w-full rounded-2xl p-6 border border-[#C89D3C] space-y-4"
            style={{ backgroundColor: PALETTE.cardSurface }}
          >
            <div className="flex items-center justify-between border-b border-[#EFE6D5] pb-3">
              <h2 className="font-serif text-xl font-bold text-[#16324F]">Iniciar Sesión</h2>
              <button
                type="button"
                onClick={() => setShowLoginModal(false)}
                className="w-8 h-8 rounded-lg bg-[#F7F3EB] flex items-center justify-center"
                aria-label="Cerrar modal de inicio de sesión"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Usuario
                </label>
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  placeholder="Ingresa tu usuario"
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Contraseña
                </label>
                <div className="relative">
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="Ingresa tu contraseña"
                    className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] pl-3.5 pr-10 py-2"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((s) => !s)}
                    className="absolute right-2.5 top-2 text-[#52657A]"
                    aria-label="Mostrar u ocultar contraseña"
                  >
                    {showLoginPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-[#13293D] pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={loginForm.saveOnDevice}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, saveOnDevice: e.target.checked })
                  }
                />
                <span>Guardar usuario y contraseña en este dispositivo</span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-sm font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A]"
              >
                Entrar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
