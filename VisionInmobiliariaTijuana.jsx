import React, { useMemo, useState } from "react";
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
  UserPlus,
  BookOpen,
  Home,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  Scale,
  ClipboardCheck,
  Wrench,
} from "lucide-react";

/**
 * Paleta de diseño @vision_arena_azul:
 * - Superficie arena Cancún: #F7F3EB y #EFE6D5
 * - Tarjetas claras: #FCFBF8
 * - Azul pizarra oscuro: #16324F
 * - Oro metálico 24k: #C89D3C
 */
const PALETTE = {
  sandBase: "#F7F3EB",
  sandWarm: "#EFE6D5",
  cardSurface: "#FCFBF8",
  slateNavy: "#16324F",
  slateNavyDeep: "#0F243A",
  gold24k: "#C89D3C",
  goldLight: "#E2C06E",
  borderSand: "#DFD3BE",
  textPrimary: "#13293D",
  textMuted: "#52657A",
};

// Logotipo SVG personalizado: monograma "V", casa con arco (#8), sol con rayos (#5) y ola dorada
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
            <stop offset="0%" stopColor="#F0D27A" />
            <stop offset="45%" stopColor="#C89D3C" />
            <stop offset="100%" stopColor="#9A721E" />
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
        {/* Sol con rayos (#5) */}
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
        {/* Casa con ventana de arco (#8) */}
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
        {/* Ola inferior dorada */}
        <path
          d="M24 68C33 62 42 73 51 67C60 61 68 71 77 65"
          stroke="url(#gold24kGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Monograma V envolvente */}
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
          VISIÓN <span className="text-[#E2C06E] font-semibold">Inmobiliaria Tijuana</span>
        </div>
        {showSubtext && (
          <div className="text-[11px] tracking-wider uppercase text-[#DFD3BE]">
            Lic. Adriana Arroyo • Fol. TIJ20260041
          </div>
        )}
      </div>
    </div>
  );
}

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
    estatus: "APARTADA",
    tieneReel: true,
    escrituraLimpia: true,
    gravamen: "Libre de gravamen",
    imagen:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    mapX: 44,
    mapY: 42,
    descripcion:
      "Residencia moderna en zona consolidada de Tijuana con acceso rápido a Vía Rápida y Zona Río, ideal para ejecutivos o familias con solvencia comprobable.",
    reelGuion:
      "Voz en off: 'A minutos de Zona Río y Hipódromo, esta residencia en Chapultepec ofrece 220 m² de construcción y 3 recámaras...' (Formato vertical 9:16 sin rostro).",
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
    estatus: "DISPONIBLE",
    tieneReel: true,
    escrituraLimpia: true,
    gravamen: "Libre de gravamen",
    imagen:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    mapX: 62,
    mapY: 64,
    descripcion:
      "Casa en privada con vigilancia y alta demanda familiar cerca de Casa Blanca y Las Torres. Apta para crédito Infonavit (MUO), Cofinavit, bancario o contado.",
    reelGuion:
      "Voz en off: '¿Buscas casa en privada cerca de Las Torres y Casa Blanca? Conoce este modelo de 148 m² listos para tramitar con Infonavit o crédito bancario.'",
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
    estatus: "EN PROCESO DE VENTA",
    tieneReel: false,
    escrituraLimpia: true,
    gravamen: "En cancelación de hipoteca previa",
    imagen:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
    mapX: 78,
    mapY: 74,
    descripcion:
      "Vivienda remodelada con cocina integral y patio de servicio en El Florido, actualmente con expediente notarial en revisión y respaldo de documentación.",
    reelGuion:
      "Voz en off: 'Así luce una casa remodelada en El Florido, Tijuana: espacios funcionales, privada segura y acompañamiento notarial de principio a fin.'",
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
    estatus: "DISPONIBLE",
    tieneReel: true,
    escrituraLimpia: true,
    gravamen: "Libre de gravamen",
    imagen:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    mapX: 68,
    mapY: 57,
    descripcion:
      "Terreno plano de 180 m² a 2 minutos de Casa Blanca y Las Torres, con acceso vial definido y excelente proyección patrimonial en Tijuana.",
    reelGuion:
      "Voz en off: 'A solo 2 minutos de Casa Blanca y Las Torres: 180 m² de terreno para construir tu patrimonio en Tijuana.'",
  },
];

const INITIAL_BLOG_POSTS = [
  {
    id: "BLOG-TIJ-01",
    categoria: "Infonavit 2026 • Tijuana",
    titulo: "Guía Práctica Infonavit 2026 en Tijuana: Puntaje MUO, Buró y Trámite Notarial",
    resumen:
      "Cómo revisar tu precalificación, evitar rechazos por historial o inconsistencias documentales y planear gastos de escrituración en Baja California.",
    zonaEnfoque: "Tijuana (Zona Río / Este / Centro)",
    formatoVideo: "Reel 45s (Voz en off + infografía)",
    enConstruccion: true,
    guion:
      "Gancho: '3 errores que frenan tu crédito Infonavit en Tijuana este 2026'. Desarrollo: revisión de Buró/MOP, estabilidad laboral, avalúo y escritura pública.",
  },
  {
    id: "BLOG-TIJ-02",
    categoria: "Análisis de Zonas • Tijuana",
    titulo: "Casa Blanca, Las Torres y El Florido: Qué Evaluar Antes de Comprar Casa o Terreno",
    resumen:
      "Comparativa de conectividad, vialidades, servicios, escritura pública y plusvalía en zonas de alta demanda de Tijuana.",
    zonaEnfoque: "Casa Blanca • Las Torres • El Florido",
    formatoVideo: "Reel 60s (Mapa + recorrido narrado)",
    enConstruccion: true,
    guion:
      "Gancho: '¿Conviene más casa en privada o terreno cerca de Las Torres y Casa Blanca?' Revisión de plusvalía, accesos y certeza jurídica.",
  },
  {
    id: "BLOG-TIJ-03",
    categoria: "Renta y Garantías • Tijuana",
    titulo: "Cómo Rentar con Seguridad en Tijuana: Solvencia, Depósito y Contrato Claro",
    resumen:
      "Recomendaciones para propietarios e inquilinos en zonas como Chapultepec y Zona Río para evitar morosidad y malos entendidos.",
    zonaEnfoque: "Chapultepec • Zona Río • Hipódromo",
    formatoVideo: "Short / Reel 35s (Tips prácticos)",
    enConstruccion: true,
    guion:
      "Gancho: 'Antes de entregar llaves en renta en Tijuana, revisa estos 4 puntos clave de solvencia y contrato.'",
  },
];

const INITIAL_PROSPECTS = [
  {
    id: "CLI-01",
    nombre: "Valeria Soto",
    telefono: "664 310 8821",
    correo: "valeria.soto@ejemplo.mx",
    operacion: "Compra",
    tipoDeseado: "Casa",
    presupuestoMxn: 2350000,
    engancheMxn: 210000,
    ingresoMensualMxn: 54000,
    deudaMensualMxn: 8500,
    puntajeMuo: 1090,
    buroEstatus: "Al corriente",
    mopScore: 1,
    historialAprobado: true,
    dictamen: "APROBADO PARA AVANCE",
    asesorAsignado: "Lic. Adriana Arroyo",
    notas: "Pre-calificada para privada en Casa Blanca / Las Torres; documentación completa.",
  },
  {
    id: "CLI-02",
    nombre: "Rodrigo Beltrán",
    telefono: "664 592 4410",
    correo: "r.beltran@ejemplo.mx",
    operacion: "Compra",
    tipoDeseado: "Terreno",
    presupuestoMxn: 1150000,
    engancheMxn: 95000,
    ingresoMensualMxn: 29000,
    deudaMensualMxn: 14500,
    puntajeMuo: 940,
    buroEstatus: "Atraso 60 días reciente",
    mopScore: 4,
    historialAprobado: false,
    dictamen: "RECHAZADO — NO APTO POR HISTORIAL / DTI",
    asesorAsignado: "Asesor Captación TIJ",
    notas: "Relación deuda-ingreso 50% y MOP 4; requiere regularización antes de dictamen.",
  },
  {
    id: "CLI-03",
    nombre: "Daniela Ríos",
    telefono: "664 701 1934",
    correo: "daniela.rios@ejemplo.mx",
    operacion: "Renta",
    tipoDeseado: "Residencia",
    presupuestoMxn: 28000,
    engancheMxn: 56000,
    ingresoMensualMxn: 78000,
    deudaMensualMxn: 9000,
    puntajeMuo: 1120,
    buroEstatus: "Al corriente",
    mopScore: 1,
    historialAprobado: true,
    dictamen: "APROBADO PARA AVANCE",
    asesorAsignado: "Lic. Adriana Arroyo",
    notas: "Interesada en Chapultepec; ingreso supera 2.7x la renta mensual solicitada.",
  },
];

const INITIAL_STAFF = [
  {
    id: "USR-01",
    nombre: "Lic. Adriana Arroyo",
    rol: "Directora / Asesora Certificada",
    folio: "TIJ20260041",
    activo: true,
    permisos: ["CRM Total", "Pre-Calificación", "Infonavit & Avalúo", "Contratos PROFECO", "Reels & Capacitación", "Gestión Usuarios"],
  },
  {
    id: "USR-02",
    nombre: "Sofía Castellanos",
    rol: "Asesor Comercial Tijuana",
    folio: "COL-TIJ-02",
    activo: true,
    permisos: ["CRM Asignado", "Pre-Calificación", "Reels & Capacitación"],
  },
  {
    id: "USR-03",
    nombre: "Javier Espinoza",
    rol: "Captación y Campo",
    folio: "COL-TIJ-03",
    activo: true,
    permisos: ["Captación Propiedades", "Pre-Avalúo"],
  },
];

const TIJUANA_ZONES = [
  { nombre: "Playas de Tijuana", x: 14, y: 58 },
  { nombre: "Zona Río", x: 38, y: 28 },
  { nombre: "Chapultepec", x: 42, y: 44 },
  { nombre: "El Pípila", x: 53, y: 51 },
  { nombre: "Casa Blanca", x: 64, y: 63 },
  { nombre: "Las Torres", x: 73, y: 67 },
  { nombre: "El Florido", x: 82, y: 76 },
];

function formatMoney(amount, currency = "MXN") {
  const num = Number(amount || 0);
  return `${num.toLocaleString("es-MX")} ${currency}`;
}

function getStatusBadgeStyle(estatus) {
  switch (estatus) {
    case "DISPONIBLE":
      return "bg-[#16324F] text-[#F7F3EB] border border-[#C89D3C]";
    case "APARTADA":
      return "bg-[#C89D3C] text-[#0F243A] border border-[#0F243A]/20 font-bold";
    case "EN PROCESO DE VENTA":
      return "bg-[#244B73] text-[#F7F3EB] border border-[#E2C06E]/70";
    default:
      return "bg-[#16324F] text-[#F7F3EB]";
  }
}

export default function VisionInmobiliariaTijuana() {
  // Navegación superior pública
  const [activeNav, setActiveNav] = useState("comprar"); // 'comprar' | 'vender' | 'blog' | 'registro' | 'crm'
  const [legalModal, setLegalModal] = useState(null); // 'derechos' | 'etica' | 'privacidad' | null

  // Catálogo y filtros
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [operacionFilter, setOperacionFilter] = useState("Todas");
  const [tipoFilter, setTipoFilter] = useState("Todos");
  const [zonaFilter, setZonaFilter] = useState("Todas");
  const [recamarasFilter, setRecamarasFilter] = useState("Todas");
  const [coloniaQuery, setColoniaQuery] = useState("");
  const [sortBy, setSortBy] = useState("recientes");
  const [viewMode, setViewMode] = useState("split"); // 'split' | 'grid'

  // Mapa interactivo estilo Google Maps (fondo blanco limpio)
  const [selectedPropId, setSelectedPropId] = useState("PROP-TIJ-104");
  const [detailModalProp, setDetailModalProp] = useState(null);
  const [mapZoom, setMapZoom] = useState(1);

  // Formulario "Quiero Vender / Rentar mi Propiedad"
  const [captacionForm, setCaptacionForm] = useState({
    nombrePropietario: "",
    telefono: "",
    operacion: "Venta",
    tipo: "Terreno",
    colonia: "Cerca de Casa Blanca y Las Torres",
    terrenoM2: "180",
    construccionM2: "",
    precioEsperado: "1150000",
    escrituraLimpia: "Sí — Escritura pública inscrita",
    notas: "",
  });
  const [captacionEnviada, setCaptacionEnviada] = useState(false);

  // Blog Tijuana & Reels
  const [blogPosts] = useState(INITIAL_BLOG_POSTS);
  const [copiedId, setCopiedId] = useState(null);

  // Registro / Acceso de Asesores y Colaboradores (RBAC)
  const [staffList, setStaffList] = useState(INITIAL_STAFF);
  const [currentUserId, setCurrentUserId] = useState("USR-01");
  const [newStaffForm, setNewStaffForm] = useState({
    nombre: "",
    rol: "Asesor Comercial Tijuana",
    folio: "",
    permisos: ["CRM Asignado", "Pre-Calificación"],
  });

  // Pestañas internas del CRM cuando se selecciona "Iniciar Sesión"
  const [crmTab, setCrmTab] = useState("prospectos"); // 'prospectos' | 'simulador' | 'contrato' | 'capacitacion' | 'equipo'
  const [prospects, setProspects] = useState(INITIAL_PROSPECTS);

  // Simulador Infonavit / MUO / Pre-avalúo
  const [simForm, setSimForm] = useState({
    salarioMensual: 42000,
    ahorroSubcuenta: 185000,
    puntajeMuo: 1080,
    mopScore: 1,
    deudaMensual: 6500,
    terrenoM2: 135,
    construccionM2: 148,
    valorM2Terreno: 5200,
    valorM2Construccion: 13800,
  });

  // Generador de contrato alineado con PROFECO / prácticas inmobiliarias en BC
  const [contractForm, setContractForm] = useState({
    comprador: "Valeria Soto",
    vendedor: "Propietario Registrado — Exp. TIJ20260041",
    inmueble: "Residencia en Privada — Casa Blanca / Las Torres (PROP-TIJ-101)",
    precioOperacion: 2350000,
    apartadoMxn: 25000,
    plazoEscrituracionDias: 45,
    notariaTijuana: "Notaría Pública en Tijuana, B.C. (a elección de las partes)",
  });

  const currentUser = useMemo(
    () => staffList.find((u) => u.id === currentUserId) || staffList[0],
    [staffList, currentUserId]
  );

  const filteredProperties = useMemo(() => {
    const list = properties.filter((p) => {
      if (operacionFilter !== "Todas" && p.operacion !== operacionFilter) return false;
      if (tipoFilter !== "Todos" && p.tipo !== tipoFilter) return false;
      if (zonaFilter !== "Todas" && !p.colonia.toLowerCase().includes(zonaFilter.toLowerCase()) && p.zona !== zonaFilter) {
        return false;
      }
      if (recamarasFilter !== "Todas") {
        const minRec = Number(recamarasFilter);
        if (p.recamaras < minRec) return false;
      }
      if (coloniaQuery.trim()) {
        const q = coloniaQuery.toLowerCase();
        const match =
          p.titulo.toLowerCase().includes(q) ||
          p.colonia.toLowerCase().includes(q) ||
          p.zona.toLowerCase().includes(q) ||
          p.tipo.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === "precio_asc") return [...list].sort((a, b) => a.precio - b.precio);
    if (sortBy === "precio_desc") return [...list].sort((a, b) => b.precio - a.precio);
    return list;
  }, [properties, operacionFilter, tipoFilter, zonaFilter, recamarasFilter, coloniaQuery, sortBy]);

  const activeMapProperty = useMemo(
    () =>
      filteredProperties.find((p) => p.id === selectedPropId) ||
      filteredProperties[0] ||
      properties[0],
    [filteredProperties, selectedPropId, properties]
  );

  // Cálculo Infonavit / MUO + Pre-avalúo
  const simResults = useMemo(() => {
    const dti =
      simForm.salarioMensual > 0
        ? Math.round((simForm.deudaMensual / simForm.salarioMensual) * 100)
        : 100;
    const creditoEstimadoMxn =
      simForm.mopScore <= 2 && simForm.puntajeMuo >= 1060 && dti <= 40
        ? Math.round(simForm.salarioMensual * 44 + simForm.ahorroSubcuenta * 0.85)
        : 0;
    const preAvaluoMxn = Math.round(
      simForm.terrenoM2 * simForm.valorM2Terreno +
        simForm.construccionM2 * simForm.valorM2Construccion
    );
    const viable = creditoEstimadoMxn > 0 || simForm.mopScore <= 2;
    return { dti, creditoEstimadoMxn, preAvaluoMxn, viable };
  }, [simForm]);

  const contractDraft = useMemo(() => {
    const saldo = Math.max(0, Number(contractForm.precioOperacion || 0) - Number(contractForm.apartadoMxn || 0));
    return [
      "CONTRATO DE INTERMEDIACIÓN / PROMESA DE COMPRAVENTA (BORRADOR OPERATIVO)",
      "VISIÓN Inmobiliaria Tijuana — Lic. Adriana Arroyo (Folio Estatal TIJ20260041)",
      "Plaza / Ubicación: Tijuana, Baja California, México.",
      "------------------------------------------------------------------------",
      `1. PARTES: Interviene ${contractForm.vendedor} como parte vendedora/propietaria y ${contractForm.comprador} como parte compradora/prospecto pre-calificado, con intermediación de VISIÓN Inmobiliaria Tijuana.`,
      `2. INMUEBLE: ${contractForm.inmueble}.`,
      `3. PRECIO Y APARTADO: Precio total pactado de $${formatMoney(contractForm.precioOperacion)}, con apartado/depósito inicial de $${formatMoney(contractForm.apartadoMxn)} y saldo remanente de $${formatMoney(saldo)}.`,
      `4. PLAZO Y ESCRITURACIÓN: Firma de escritura pública ante ${contractForm.notariaTijuana} dentro de un plazo estimado de ${contractForm.plazoEscrituracionDias} días naturales, sujeta a validación registral y documental.`,
      "5. TRANSPARENCIA Y PROTECCIÓN AL CONSUMIDOR: Elaborado bajo criterios de claridad, veracidad informativa y lineamientos aplicables de PROFECO y normativa vigente en Baja California.",
    ].join("\n");
  }, [contractForm]);

  const handleCopy = (id, text) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCaptacionSubmit = (e) => {
    e.preventDefault();
    if (!captacionForm.nombrePropietario.trim() || !captacionForm.telefono.trim()) return;
    const newId = `PROP-TIJ-${Math.floor(200 + Math.random() * 799)}`;
    const created = {
      id: newId,
      titulo: `${captacionForm.tipo} en ${captacionForm.operacion} — ${captacionForm.colonia}`,
      operacion: captacionForm.operacion,
      tipo: captacionForm.tipo,
      municipio: "Tijuana",
      zona: captacionForm.colonia.includes("Casa Blanca") ? "Casa Blanca" : "Tijuana",
      colonia: captacionForm.colonia,
      precio: Number(captacionForm.precioEsperado) || 1250000,
      moneda: "MXN",
      periodo: captacionForm.operacion === "Renta" ? "/ mes" : "",
      terrenoM2: Number(captacionForm.terrenoM2) || 150,
      construccionM2: Number(captacionForm.construccionM2) || 0,
      recamaras: captacionForm.tipo === "Terreno" ? 0 : 3,
      banos: captacionForm.tipo === "Terreno" ? 0 : 2,
      estacionamientos: 2,
      estatus: "EN PROCESO DE VENTA",
      tieneReel: false,
      escrituraLimpia: captacionForm.escrituraLimpia.startsWith("Sí"),
      gravamen: captacionForm.escrituraLimpia,
      imagen:
        captacionForm.tipo === "Terreno"
          ? "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"
          : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
      mapX: 66,
      mapY: 62,
      descripcion:
        captacionForm.notas.trim() ||
        `Propiedad captada en ${captacionForm.colonia}, Tijuana, sujeta a revisión documental y pre-avalúo.`,
      reelGuion:
        "Voz en off: 'Nueva captación en Tijuana lista para revisión documental y promoción estratégica.'",
    };
    setProperties((prev) => [created, ...prev]);
    setCaptacionEnviada(true);
  };

  const handleRegisterStaff = (e) => {
    e.preventDefault();
    if (!newStaffForm.nombre.trim()) return;
    const entry = {
      id: `USR-0${staffList.length + 1}`,
      nombre: newStaffForm.nombre.trim(),
      rol: newStaffForm.rol,
      folio: newStaffForm.folio.trim() || `COL-TIJ-0${staffList.length + 1}`,
      activo: true,
      permisos: newStaffForm.permisos,
    };
    setStaffList((prev) => [...prev, entry]);
    setNewStaffForm({
      nombre: "",
      rol: "Asesor Comercial Tijuana",
      folio: "",
      permisos: ["CRM Asignado", "Pre-Calificación"],
    });
  };

  const toggleStaffPermission = (staffId, perm) => {
    setStaffList((prev) =>
      prev.map((u) => {
        if (u.id !== staffId) return u;
        const exists = u.permisos.includes(perm);
        return {
          ...u,
          permisos: exists ? u.permisos.filter((item) => item !== perm) : [...u.permisos, perm],
        };
      })
    );
  };

  return (
    <div
      className="min-h-screen flex flex-col text-[#13293D]"
      style={{ backgroundColor: PALETTE.sandBase }}
    >
      {/* BARRA DE NAVEGACIÓN SUPERIOR EN AZUL PIZARRA OSCURO (#16324F) */}
      <header
        className="sticky top-0 z-30 border-b border-[#C89D3C]/40"
        style={{ backgroundColor: PALETTE.slateNavy }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveNav("comprar")}
            className="text-left focus:outline-none"
          >
            <VisionLogo size={42} showSubtext={true} />
          </button>

          <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
            {[
              { id: "comprar", label: "Quiero Comprar / Rentar", icon: Home },
              { id: "vender", label: "Quiero Vender / Rentar mi Propiedad", icon: Plus },
              { id: "blog", label: "Blog Tijuana", icon: BookOpen, badge: "EN CONSTRUCCIÓN" },
              { id: "registro", label: "Registro Asesores", icon: UserPlus },
            ].map((item) => {
              const IconComp = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`px-3 py-2 rounded-lg font-medium flex items-center gap-1.5 transition ${
                    isActive
                      ? "bg-[#C89D3C] text-[#0F243A] font-semibold"
                      : "text-[#F7F3EB] hover:bg-white/10 border border-transparent hover:border-[#C89D3C]/40"
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-1 px-1.5 py-0.5 text-[10px] rounded bg-[#EFE6D5] text-[#16324F] font-semibold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setActiveNav("crm")}
              className={`px-3.5 py-2 rounded-lg font-semibold flex items-center gap-1.5 border transition ${
                activeNav === "crm"
                  ? "bg-[#EFE6D5] text-[#16324F] border-[#C89D3C]"
                  : "bg-[#0F243A] text-[#E2C06E] border-[#C89D3C] hover:bg-[#C89D3C] hover:text-[#0F243A]"
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Iniciar Sesión</span>
            </button>
          </nav>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* ============================================================
            VISTA 1: QUIERO COMPRAR / RENTAR (CATÁLOGO + FILTROS + MAPA)
           ============================================================ */}
        {activeNav === "comprar" && (
          <>
            {/* Encabezado de búsqueda y filtros en tono arena */}
            <section
              className="rounded-2xl p-5 sm:p-6 border border-[#DFD3BE]"
              style={{ backgroundColor: PALETTE.sandWarm }}
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#16324F] bg-[#FCFBF8] px-3 py-1 rounded-full border border-[#C89D3C]/50 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#C89D3C]" />
                    Tijuana, Baja California • Estilo @vision_arena_azul
                  </div>
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#16324F]">
                    Propiedades y Terrenos en Venta y Renta en Tijuana
                  </h1>
                  <p className="text-sm text-[#52657A] mt-1">
                    Filtra por operación, tipo de inmueble, zona o colonia de Tijuana y explora la ubicación en el mapa.
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start md:self-auto">
                  <button
                    type="button"
                    onClick={() => setViewMode("split")}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 border ${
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
                    className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 border ${
                      viewMode === "grid"
                        ? "bg-[#16324F] text-[#F7F3EB] border-[#16324F]"
                        : "bg-[#FCFBF8] text-[#16324F] border-[#DFD3BE]"
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" /> Cuadrícula
                  </button>
                </div>
              </div>

              {/* Barra de filtros */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#52657A] mb-1">
                    Operación
                  </label>
                  <select
                    value={operacionFilter}
                    onChange={(e) => setOperacionFilter(e.target.value)}
                    className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] px-3 py-2 text-sm text-[#13293D] focus:outline-none focus:border-[#C89D3C]"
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
                    className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] px-3 py-2 text-sm text-[#13293D] focus:outline-none focus:border-[#C89D3C]"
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
                    Zona / Delegación
                  </label>
                  <select
                    value={zonaFilter}
                    onChange={(e) => setZonaFilter(e.target.value)}
                    className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] px-3 py-2 text-sm text-[#13293D] focus:outline-none focus:border-[#C89D3C]"
                  >
                    <option value="Todas">Tijuana (Todas las zonas)</option>
                    <option value="Casa Blanca">Casa Blanca / Las Torres</option>
                    <option value="Chapultepec">Chapultepec / Hipódromo</option>
                    <option value="El Florido">El Florido</option>
                    <option value="Zona Río">Zona Río</option>
                    <option value="Playas de Tijuana">Playas de Tijuana</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#52657A] mb-1">
                    Recámaras
                  </label>
                  <select
                    value={recamarasFilter}
                    onChange={(e) => setRecamarasFilter(e.target.value)}
                    className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] px-3 py-2 text-sm text-[#13293D] focus:outline-none focus:border-[#C89D3C]"
                  >
                    <option value="Todas">Cualquiera</option>
                    <option value="0">Terrenos (0 rec.)</option>
                    <option value="2">2+ recámaras</option>
                    <option value="3">3+ recámaras</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#52657A] mb-1">
                    Colonia o Palabra Clave
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#52657A] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={coloniaQuery}
                      onChange={(e) => setColoniaQuery(e.target.value)}
                      placeholder="Ej. Casa Blanca, Florido..."
                      className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] pl-9 pr-3 py-2 text-sm text-[#13293D] focus:outline-none focus:border-[#C89D3C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#52657A] mb-1">
                    Ordenar por
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] px-3 py-2 text-sm text-[#13293D] focus:outline-none focus:border-[#C89D3C]"
                  >
                    <option value="recientes">Más recientes</option>
                    <option value="precio_asc">Menor precio</option>
                    <option value="precio_desc">Mayor precio</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Contador de resultados */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#52657A]">
              <span>
                Mostrando <strong className="text-[#16324F]">{filteredProperties.length}</strong>{" "}
                propiedades registradas en Tijuana
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C89D3C]" />
                Pre-calificación obligatoria antes de cierre
              </span>
            </div>

            {/* Vista Lista + Mapa o Cuadrícula */}
            <div
              className={
                viewMode === "split"
                  ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                  : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              }
            >
              {/* Columna de Tarjetas */}
              <div
                className={
                  viewMode === "split" ? "lg:col-span-7 space-y-4" : "contents"
                }
              >
                {filteredProperties.map((prop) => {
                  const isSelected = activeMapProperty?.id === prop.id;
                  return (
                    <article
                      key={prop.id}
                      onClick={() => setSelectedPropId(prop.id)}
                      className={`rounded-2xl overflow-hidden border transition cursor-pointer ${
                        viewMode === "split"
                          ? "flex flex-col sm:flex-row"
                          : "flex flex-col"
                      } ${
                        isSelected
                          ? "border-[#C89D3C] ring-1 ring-[#C89D3C]"
                          : "border-[#DFD3BE] hover:border-[#C89D3C]"
                      }`}
                      style={{ backgroundColor: PALETTE.cardSurface }}
                    >
                      {/* Imagen con etiqueta de estatus visible en la esquina */}
                      <div
                        className={`relative shrink-0 bg-[#EFE6D5] ${
                          viewMode === "split"
                            ? "sm:w-60 h-48 sm:h-auto"
                            : "h-48 w-full"
                        }`}
                      >
                        <img
                          src={prop.imagen}
                          alt={prop.titulo}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] tracking-wide uppercase ${getStatusBadgeStyle(
                            prop.estatus
                          )}`}
                        >
                          {prop.estatus}
                        </span>
                        {prop.tieneReel && (
                          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-medium bg-[#0F243A]/90 text-[#E2C06E] border border-[#C89D3C]/50 flex items-center gap-1">
                            <Video className="w-3 h-3" /> Reel / Video
                          </span>
                        )}
                      </div>

                      {/* Datos de la propiedad */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#C89D3C]">
                              {prop.operacion} • {prop.tipo}
                            </span>
                            <span className="text-xs text-[#52657A]">{prop.id}</span>
                          </div>

                          <h2 className="font-serif text-lg font-bold text-[#16324F] leading-snug">
                            {prop.titulo}
                          </h2>

                          <p className="text-xs text-[#52657A] flex items-center gap-1 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-[#C89D3C] shrink-0" />
                            {prop.colonia}, {prop.municipio}, B.C.
                          </p>

                          <div className="mt-3 text-xl font-bold text-[#16324F]">
                            ${formatMoney(prop.precio, prop.moneda)}{" "}
                            {prop.periodo && (
                              <span className="text-xs font-normal text-[#52657A]">
                                {prop.periodo}
                              </span>
                            )}
                          </div>

                          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#13293D] border-t border-[#EFE6D5] pt-2.5">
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
                            {prop.banos > 0 && (
                              <span>
                                <strong>Baños:</strong> {prop.banos}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDetailModalProp(prop);
                            }}
                            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A] transition"
                          >
                            Ver Ficha Completa
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPropId(prop.id);
                              setViewMode("split");
                            }}
                            className="px-3 py-2 rounded-lg text-xs font-semibold text-[#16324F] bg-[#EFE6D5] hover:bg-[#E5D7BC] border border-[#C89D3C]/50 flex items-center gap-1 transition"
                          >
                            <Crosshair className="w-3.5 h-3.5 text-[#C89D3C]" />
                            Ubicar en mapa
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Mapa Interactivo Estilo Google Maps (Fondo Blanco Limpio) */}
              {viewMode === "split" && (
                <aside
                  className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl border border-[#DFD3BE] overflow-hidden"
                  style={{ backgroundColor: "#FFFFFF" }}
                >
                  <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-white">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#52657A]">
                        Mapa de Ubicaciones • Tijuana, B.C.
                      </div>
                      <div className="text-sm font-bold text-[#16324F]">
                        {activeMapProperty ? activeMapProperty.colonia : "Tijuana"}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setMapZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
                        className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                        aria-label="Acercar mapa"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setMapZoom((z) => Math.max(0.9, +(z - 0.1).toFixed(2)))}
                        className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100"
                        aria-label="Alejar mapa"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Lienzo blanco claro estilo Google Maps con vialidades, manzanas y zonas */}
                  <div className="relative h-[430px] w-full bg-white overflow-hidden select-none">
                    <div
                      className="w-full h-full transition-transform duration-200 origin-center relative"
                      style={{ transform: `scale(${mapZoom})` }}
                    >
                      {/* Manzanas y bloques urbanos en blanco con bordes grises suaves */}
                      <svg
                        viewBox="0 0 600 440"
                        className="w-full h-full"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect width="600" height="440" fill="#FFFFFF" />
                        {/* Franja costera / Pacífico izquierda */}
                        <rect x="0" y="0" width="52" height="440" fill="#E3EFF8" />
                        <line x1="52" y1="0" x2="52" y2="440" stroke="#9EC2DF" strokeWidth="1.5" />

                        {/* Áreas verdes discretas */}
                        <rect x="190" y="95" width="75" height="42" rx="6" fill="#E6F3E8" />
                        <rect x="360" y="215" width="88" height="48" rx="6" fill="#E6F3E8" />

                        {/* Manzanas grises suaves */}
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

                        {/* Vialidades principales estilo Google Maps */}
                        <g stroke="#DCE1E7" fill="none" strokeLinecap="round">
                          <path d="M52 135 H580" strokeWidth="6" />
                          <path d="M52 230 H580" strokeWidth="8" />
                          <path d="M52 335 H580" strokeWidth="5" />
                          <path d="M185 15 V425" strokeWidth="5" />
                          <path d="M328 15 V425" strokeWidth="7" />
                          <path d="M468 15 V425" strokeWidth="6" />
                          <path d="M70 390 Q290 250 565 110" strokeWidth="4" />
                        </g>

                        {/* Carretera / corredor dorado suave */}
                        <path
                          d="M210 385 Q380 295 575 265"
                          stroke="#F4D58D"
                          strokeWidth="5"
                          fill="none"
                        />
                      </svg>

                      {/* Etiquetas de zonas de Tijuana */}
                      {TIJUANA_ZONES.map((z) => (
                        <div
                          key={z.nombre}
                          style={{ left: `${z.x}%`, top: `${z.y}%` }}
                          className=" -translate-x-1/2 -translate-y-1/2 absolute px-2 py-0.5 rounded bg-white/90 border border-slate-200 text-[10px] font-semibold text-slate-600 shadow-2xs pointer-events-none"
                        >
                          {z.nombre}
                        </div>
                      ))}

                      {/* Pines de propiedades */}
                      {filteredProperties.map((p) => {
                        const selected = activeMapProperty?.id === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setSelectedPropId(p.id)}
                            style={{ left: `${p.mapX}%`, top: `${p.mapY}%` }}
                            className={`-translate-x-1/2 -translate-y-full absolute flex flex-col items-center transition ${
                              selected ? "z-20 scale-110" : "z-10 hover:scale-105"
                            }`}
                          >
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold shadow-sm whitespace-nowrap ${
                                selected
                                  ? "bg-[#16324F] text-[#E2C06E] border border-[#C89D3C]"
                                  : "bg-white text-[#16324F] border border-slate-300"
                              }`}
                            >
                              ${(p.precio / 1000).toFixed(0)}k
                            </span>
                            <MapPin
                              className={`w-6 h-6 -mt-0.5 ${
                                selected
                                  ? "text-[#C89D3C] fill-[#16324F]"
                                  : "text-[#16324F] fill-[#E2C06E]"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tarjeta inferior del pin seleccionado */}
                  {activeMapProperty && (
                    <div className="p-4 border-t border-slate-200 bg-[#FCFBF8] flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#C89D3C]">
                          {activeMapProperty.estatus} • {activeMapProperty.operacion}
                        </div>
                        <div className="text-sm font-bold text-[#16324F] truncate">
                          {activeMapProperty.titulo}
                        </div>
                        <div className="text-xs text-[#52657A]">
                          ${formatMoney(activeMapProperty.precio, activeMapProperty.moneda)}{" "}
                          {activeMapProperty.periodo}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDetailModalProp(activeMapProperty)}
                        className="shrink-0 px-3 py-2 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A]"
                      >
                        Ver Ficha
                      </button>
                    </div>
                  )}
                </aside>
              )}
            </div>
          </>
        )}

        {/* ============================================================
            VISTA 2: QUIERO VENDER / RENTAR MI PROPIEDAD
           ============================================================ */}
        {activeNav === "vender" && (
          <section
            className="rounded-2xl p-6 sm:p-8 border border-[#DFD3BE] max-w-4xl mx-auto"
            style={{ backgroundColor: PALETTE.cardSurface }}
          >
            <div className="border-b border-[#EFE6D5] pb-4 mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#C89D3C]">
                Captación de Inmuebles y Terrenos • Tijuana, B.C.
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#16324F] mt-1">
                Quiero Vender / Rentar mi Propiedad
              </h1>
              <p className="text-sm text-[#52657A] mt-1">
                Registra los datos de tu casa, residencia, departamento o terreno (incluyendo lotes cerca de Casa Blanca y Las Torres) para revisión documental y pre-avalúo.
              </p>
            </div>

            {captacionEnviada && (
              <div className="mb-6 p-4 rounded-xl bg-[#EFE6D5] border border-[#C89D3C] text-sm text-[#16324F] flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#16324F] shrink-0 mt-0.5" />
                <div>
                  <strong>Solicitud registrada en el catálogo de trabajo.</strong> Puedes ver el inmueble agregado en la vista <em>Quiero Comprar / Rentar</em> y gestionar su expediente en <em>Iniciar Sesión</em>.
                </div>
              </div>
            )}

            <form onSubmit={handleCaptacionSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Nombre del Propietario *
                </label>
                <input
                  type="text"
                  required
                  value={captacionForm.nombrePropietario}
                  onChange={(e) =>
                    setCaptacionForm({ ...captacionForm, nombrePropietario: e.target.value })
                  }
                  placeholder="Ej. Roberto Navarro"
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Teléfono de Contacto (Tijuana / B.C.) *
                </label>
                <input
                  type="tel"
                  required
                  value={captacionForm.telefono}
                  onChange={(e) =>
                    setCaptacionForm({ ...captacionForm, telefono: e.target.value })
                  }
                  placeholder="664 000 0000"
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Operación
                </label>
                <select
                  value={captacionForm.operacion}
                  onChange={(e) =>
                    setCaptacionForm({ ...captacionForm, operacion: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2.5 text-sm"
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
                  value={captacionForm.tipo}
                  onChange={(e) =>
                    setCaptacionForm({ ...captacionForm, tipo: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2.5 text-sm"
                >
                  <option value="Terreno">Terreno</option>
                  <option value="Casa">Casa</option>
                  <option value="Residencia">Residencia</option>
                  <option value="Departamento">Departamento</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Colonia o Referencia en Tijuana
                </label>
                <input
                  type="text"
                  value={captacionForm.colonia}
                  onChange={(e) =>
                    setCaptacionForm({ ...captacionForm, colonia: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Estatus Documental / Escritura
                </label>
                <select
                  value={captacionForm.escrituraLimpia}
                  onChange={(e) =>
                    setCaptacionForm({ ...captacionForm, escrituraLimpia: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2.5 text-sm"
                >
                  <option value="Sí — Escritura pública inscrita">
                    Sí — Escritura pública inscrita
                  </option>
                  <option value="En trámite de cancelación de hipoteca">
                    En trámite de cancelación de hipoteca
                  </option>
                  <option value="Por verificar en Registro Público">
                    Por verificar en Registro Público
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Superficie de Terreno (m²)
                </label>
                <input
                  type="number"
                  value={captacionForm.terrenoM2}
                  onChange={(e) =>
                    setCaptacionForm({ ...captacionForm, terrenoM2: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Precio Estimado (MXN)
                </label>
                <input
                  type="number"
                  value={captacionForm.precioEsperado}
                  onChange={(e) =>
                    setCaptacionForm({ ...captacionForm, precioEsperado: e.target.value })
                  }
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#16324F] mb-1">
                  Detalles y Observaciones
                </label>
                <textarea
                  rows={3}
                  value={captacionForm.notas}
                  onChange={(e) =>
                    setCaptacionForm({ ...captacionForm, notas: e.target.value })
                  }
                  placeholder="Describe accesos, servicios, gravámenes o condiciones de entrega..."
                  className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="sm:col-span-2 flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A] border border-[#C89D3C]/50 transition"
                >
                  Enviar Captación a VISIÓN Inmobiliaria
                </button>
              </div>
            </form>
          </section>
        )}

        {/* ============================================================
            VISTA 3: BLOG TIJUANA & REELS SIN ROSTRO (PÁGINA EN CONSTRUCCIÓN)
           ============================================================ */}
        {activeNav === "blog" && (
          <section className="space-y-6">
            <div
              className="rounded-2xl p-6 border border-[#DFD3BE] flex flex-col md:flex-row md:items-center justify-between gap-4"
              style={{ backgroundColor: PALETTE.sandWarm }}
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#16324F] text-[#E2C06E] mb-2">
                  PÁGINA EN CONSTRUCCIÓN • BLOG TIJUANA
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#16324F]">
                  Guías Inmobiliarias, Infonavit 2026 y Reels Educativos en Tijuana
                </h1>
                <p className="text-sm text-[#52657A] mt-1">
                  Contenido local enfocado en Tijuana y guiones/videos cortos sin rostro con voz en off para WhatsApp Business y Facebook.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="rounded-2xl p-5 border border-[#DFD3BE] flex flex-col justify-between gap-4"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#C89D3C]">
                        {post.categoria}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#EFE6D5] text-[#16324F] border border-[#C89D3C]/40">
                        PÁGINA EN CONSTRUCCIÓN
                      </span>
                    </div>

                    <h2 className="font-serif text-lg font-bold text-[#16324F]">
                      {post.titulo}
                    </h2>

                    <p className="text-xs text-[#52657A] leading-relaxed">{post.resumen}</p>

                    <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] text-xs space-y-1">
                      <div>
                        <strong>Zona:</strong> {post.zonaEnfoque}
                      </div>
                      <div>
                        <strong>Formato:</strong> {post.formatoVideo}
                      </div>
                      <div className="text-[#52657A] pt-1">
                        <strong>Guion voz en off:</strong> {post.guion}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(post.id, `${post.titulo}\n\nGuion Reel: ${post.guion}`)
                    }
                    className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A] flex items-center justify-center gap-1.5"
                  >
                    {copiedId === post.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E2C06E]" /> Guion Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#E2C06E]" /> Copiar Guion para Reel
                      </>
                    )}
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================
            VISTA 4: REGISTRO ASESORES / COLABORADORES
           ============================================================ */}
        {activeNav === "registro" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div
              className="lg:col-span-6 rounded-2xl p-6 border border-[#DFD3BE]"
              style={{ backgroundColor: PALETTE.cardSurface }}
            >
              <h1 className="font-serif text-2xl font-bold text-[#16324F] mb-1">
                Registro de Asesores y Colaboradores
              </h1>
              <p className="text-xs text-[#52657A] mb-5">
                Da de alta a tu equipo con control de acceso por rol (RBAC) y permisos asignados.
              </p>

              <form onSubmit={handleRegisterStaff} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#16324F] mb-1">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={newStaffForm.nombre}
                    onChange={(e) =>
                      setNewStaffForm({ ...newStaffForm, nombre: e.target.value })
                    }
                    placeholder="Ej. Luis Fernando Ortiz"
                    className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#16324F] mb-1">
                      Rol Operativo
                    </label>
                    <select
                      value={newStaffForm.rol}
                      onChange={(e) =>
                        setNewStaffForm({ ...newStaffForm, rol: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                    >
                      <option value="Asesor Comercial Tijuana">Asesor Comercial Tijuana</option>
                      <option value="Captación y Campo">Captación y Campo</option>
                      <option value="Legal y Contratos">Legal y Contratos</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#16324F] mb-1">
                      Folio / Clave Interna
                    </label>
                    <input
                      type="text"
                      value={newStaffForm.folio}
                      onChange={(e) =>
                        setNewStaffForm({ ...newStaffForm, folio: e.target.value })
                      }
                      placeholder="COL-TIJ-04"
                      className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-sm font-semibold bg-[#16324F] text-[#F7F3EB] hover:bg-[#0F243A]"
                >
                  Registrar Colaborador
                </button>
              </form>
            </div>

            <div
              className="lg:col-span-6 rounded-2xl p-6 border border-[#DFD3BE] space-y-3"
              style={{ backgroundColor: PALETTE.cardSurface }}
            >
              <h2 className="font-serif text-xl font-bold text-[#16324F]">
                Equipo Registrado ({staffList.length})
              </h2>
              {staffList.map((u) => (
                <div
                  key={u.id}
                  className="p-4 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-sm text-[#16324F]">{u.nombre}</div>
                    <div className="text-xs text-[#52657A]">
                      {u.rol} • <span className="font-semibold">{u.folio}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {u.permisos.map((perm) => (
                        <span
                          key={perm}
                          className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#FCFBF8] text-[#16324F] border border-[#C89D3C]/40"
                        >
                          {perm}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentUserId(u.id);
                      setActiveNav("crm");
                    }}
                    className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#16324F] text-[#E2C06E]"
                  >
                    Entrar al CRM
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================
            VISTA 5: INICIAR SESIÓN — MÓDULOS INTERNOS DEL CRM
           ============================================================ */}
        {activeNav === "crm" && (
          <section className="space-y-6">
            {/* Encabezado de sesión activa y selector de rol */}
            <div
              className="rounded-2xl p-5 sm:p-6 border border-[#DFD3BE] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              style={{ backgroundColor: PALETTE.sandWarm }}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#16324F]">
                  <ShieldCheck className="w-4 h-4 text-[#C89D3C]" />
                  Sesión Activa • Control de Acceso por Rol (RBAC)
                </div>
                <h1 className="font-serif text-2xl font-bold text-[#16324F] mt-1">
                  {currentUser.nombre} — {currentUser.rol}
                </h1>
                <p className="text-xs text-[#52657A]">
                  Folio: {currentUser.folio} • Permisos activos: {currentUser.permisos.join(", ")}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="text-xs font-semibold text-[#16324F]">Cambiar usuario:</label>
                <select
                  value={currentUserId}
                  onChange={(e) => setCurrentUserId(e.target.value)}
                  className="rounded-xl bg-[#FCFBF8] border border-[#C89D3C] px-3 py-2 text-xs font-semibold text-[#16324F]"
                >
                  {staffList.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.nombre} ({u.rol})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sub-navegación interna del CRM */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "prospectos", label: "CRM y Filtro Estricto", icon: Users },
                { id: "simulador", label: "Simulador Infonavit / MUO & Pre-Avalúo", icon: Calculator },
                { id: "contrato", label: "Borrador de Contrato (PROFECO / BC)", icon: FileText },
                { id: "capacitacion", label: "Capacitación y Reels Faceless", icon: Video },
                { id: "equipo", label: "Permisos de Colaboradores", icon: ClipboardCheck },
              ].map((t) => {
                const IconT = t.icon;
                const active = crmTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCrmTab(t.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition ${
                      active
                        ? "bg-[#16324F] text-[#F7F3EB] border-[#16324F]"
                        : "bg-[#FCFBF8] text-[#16324F] border-[#DFD3BE] hover:border-[#C89D3C]"
                    }`}
                  >
                    <IconT className="w-3.5 h-3.5 text-[#C89D3C]" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* 5A. CRM y filtro estricto de compradores */}
            {crmTab === "prospectos" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {prospects.map((cli) => {
                  const dti = Math.round((cli.deudaMensualMxn / cli.ingresoMensualMxn) * 100);
                  const aprobado = cli.historialAprobado && cli.mopScore <= 2 && dti <= 40;
                  return (
                    <div
                      key={cli.id}
                      className="rounded-2xl p-5 border border-[#DFD3BE] space-y-3"
                      style={{ backgroundColor: PALETTE.cardSurface }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#52657A]">
                          {cli.id} • {cli.operacion} ({cli.tipoDeseado})
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            aprobado
                              ? "bg-[#16324F] text-[#E2C06E]"
                              : "bg-[#EFE6D5] text-[#16324F] border border-[#16324F]/30"
                          }`}
                        >
                          {aprobado ? "APROBADO" : "FILTRO ESTRICTO"}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#16324F]">
                          {cli.nombre}
                        </h3>
                        <div className="text-xs text-[#52657A]">
                          {cli.telefono} • {cli.correo}
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] text-xs space-y-1">
                        <div>
                          <strong>Presupuesto / Renta:</strong> ${formatMoney(cli.presupuestoMxn)}
                        </div>
                        <div>
                          <strong>Puntaje MUO:</strong> {cli.puntajeMuo} pts • <strong>MOP:</strong>{" "}
                          {cli.mopScore} ({cli.buroEstatus})
                        </div>
                        <div>
                          <strong>Relación Deuda/Ingreso (DTI):</strong> {dti}%{" "}
                          {dti <= 40 ? "(Dentro de rango)" : "(Excede límite 40%)"}
                        </div>
                        <div>
                          <strong>Asignado a:</strong> {cli.asesorAsignado}
                        </div>
                      </div>

                      <p className="text-xs text-[#52657A]">{cli.notas}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* 5B. Simulador Infonavit / MUO + Pre-avalúo */}
            {crmTab === "simulador" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div
                  className="lg:col-span-7 rounded-2xl p-6 border border-[#DFD3BE] space-y-4"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <h2 className="font-serif text-xl font-bold text-[#16324F]">
                    Parámetros Infonavit (MUO) y Pre-Avalúo Tijuana
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <label className="block text-xs font-semibold text-[#16324F] mb-1">
                        Ingreso Mensual Comprobable (MXN)
                      </label>
                      <input
                        type="number"
                        value={simForm.salarioMensual}
                        onChange={(e) =>
                          setSimForm({ ...simForm, salarioMensual: Number(e.target.value) })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#16324F] mb-1">
                        Saldo Subcuenta de Vivienda (MXN)
                      </label>
                      <input
                        type="number"
                        value={simForm.ahorroSubcuenta}
                        onChange={(e) =>
                          setSimForm({ ...simForm, ahorroSubcuenta: Number(e.target.value) })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#16324F] mb-1">
                        Puntaje MUO (Mínimo referencia 1060)
                      </label>
                      <input
                        type="number"
                        value={simForm.puntajeMuo}
                        onChange={(e) =>
                          setSimForm({ ...simForm, puntajeMuo: Number(e.target.value) })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#16324F] mb-1">
                        Deuda Mensual Actual (MXN)
                      </label>
                      <input
                        type="number"
                        value={simForm.deudaMensual}
                        onChange={(e) =>
                          setSimForm({ ...simForm, deudaMensual: Number(e.target.value) })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#16324F] mb-1">
                        Terreno (m²) × Valor Zona ($/m²)
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          value={simForm.terrenoM2}
                          onChange={(e) =>
                            setSimForm({ ...simForm, terrenoM2: Number(e.target.value) })
                          }
                          className="rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        />
                        <input
                          type="number"
                          value={simForm.valorM2Terreno}
                          onChange={(e) =>
                            setSimForm({ ...simForm, valorM2Terreno: Number(e.target.value) })
                          }
                          className="rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#16324F] mb-1">
                        Construcción (m²) × Valor Zona ($/m²)
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          value={simForm.construccionM2}
                          onChange={(e) =>
                            setSimForm({ ...simForm, construccionM2: Number(e.target.value) })
                          }
                          className="rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        />
                        <input
                          type="number"
                          value={simForm.valorM2Construccion}
                          onChange={(e) =>
                            setSimForm({
                              ...simForm,
                              valorM2Construccion: Number(e.target.value),
                            })
                          }
                          className="rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="lg:col-span-5 rounded-2xl p-6 border border-[#C89D3C] space-y-4"
                  style={{ backgroundColor: PALETTE.sandWarm }}
                >
                  <h3 className="font-serif text-xl font-bold text-[#16324F]">
                    Resultado Estimado
                  </h3>
                  <div className="p-4 rounded-xl bg-[#FCFBF8] border border-[#DFD3BE] space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#52657A]">DTI Calculado:</span>
                      <strong>{simResults.dti}%</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#52657A]">Crédito Infonavit Estimado:</span>
                      <strong className="text-[#16324F]">
                        ${formatMoney(simResults.creditoEstimadoMxn)}
                      </strong>
                    </div>
                    <div className="flex justify-between border-t border-[#EFE6D5] pt-2">
                      <span className="text-[#52657A]">Pre-Avalúo Referencial:</span>
                      <strong className="text-[#16324F] text-base">
                        ${formatMoney(simResults.preAvaluoMxn)}
                      </strong>
                    </div>
                  </div>
                  <div className="text-xs text-[#52657A] flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#C89D3C] shrink-0 mt-0.5" />
                    <span>
                      Simulación orientativa sujeta a validación oficial del sistema Infonavit, buró crediticio y avalúo pericial certificado.
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* 5C. Generador de borrador de contrato PROFECO / BC */}
            {crmTab === "contrato" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div
                  className="lg:col-span-5 rounded-2xl p-6 border border-[#DFD3BE] space-y-3"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <h2 className="font-serif text-xl font-bold text-[#16324F]">
                    Datos del Contrato
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold text-[#16324F] mb-1">
                      Comprador / Parte Interesada
                    </label>
                    <input
                      type="text"
                      value={contractForm.comprador}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, comprador: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#16324F] mb-1">
                      Inmueble
                    </label>
                    <input
                      type="text"
                      value={contractForm.inmueble}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, inmueble: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#16324F] mb-1">
                        Precio Total (MXN)
                      </label>
                      <input
                        type="number"
                        value={contractForm.precioOperacion}
                        onChange={(e) =>
                          setContractForm({
                            ...contractForm,
                            precioOperacion: Number(e.target.value),
                          })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#16324F] mb-1">
                        Apartado (MXN)
                      </label>
                      <input
                        type="number"
                        value={contractForm.apartadoMxn}
                        onChange={(e) =>
                          setContractForm({
                            ...contractForm,
                            apartadoMxn: Number(e.target.value),
                          })
                        }
                        className="w-full rounded-xl bg-[#F7F3EB] border border-[#DFD3BE] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div
                  className="lg:col-span-7 rounded-2xl p-6 border border-[#DFD3BE] space-y-3"
                  style={{ backgroundColor: PALETTE.cardSurface }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-bold text-[#16324F]">
                      Borrador Generado
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleCopy("contrato", contractDraft)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB] flex items-center gap-1.5"
                    >
                      {copiedId === "contrato" ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#E2C06E]" /> Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#E2C06E]" /> Copiar Borrador
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed p-4 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] text-[#13293D]">
                    {contractDraft}
                  </pre>
                </div>
              </div>
            )}

            {/* 5D. Capacitación y guiones de Reels sin rostro */}
            {crmTab === "capacitacion" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {properties
                  .filter((p) => p.tieneReel)
                  .map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl p-5 border border-[#DFD3BE] space-y-2.5"
                      style={{ backgroundColor: PALETTE.cardSurface }}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-[#C89D3C]">
                        <span>REEL / RECORRIDO • {p.id}</span>
                        <span>{p.estatus}</span>
                      </div>
                      <h3 className="font-serif text-base font-bold text-[#16324F]">
                        {p.titulo}
                      </h3>
                      <p className="text-xs text-[#13293D] p-3 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5]">
                        {p.reelGuion}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopy(`reel-${p.id}`, p.reelGuion)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#16324F] text-[#F7F3EB] inline-flex items-center gap-1.5"
                      >
                        {copiedId === `reel-${p.id}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#E2C06E]" /> Guion Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#E2C06E]" /> Copiar Guion Reel
                          </>
                        )}
                      </button>
                    </div>
                  ))}
              </div>
            )}

            {/* 5E. Gestión de permisos RBAC por colaborador */}
            {crmTab === "equipo" && (
              <div
                className="rounded-2xl p-6 border border-[#DFD3BE] space-y-4"
                style={{ backgroundColor: PALETTE.cardSurface }}
              >
                <h2 className="font-serif text-xl font-bold text-[#16324F]">
                  Control de Permisos por Colaborador (RBAC)
                </h2>
                <div className="space-y-3">
                  {staffList.map((u) => (
                    <div
                      key={u.id}
                      className="p-4 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] flex flex-col md:flex-row md:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-bold text-sm text-[#16324F]">{u.nombre}</div>
                        <div className="text-xs text-[#52657A]">
                          {u.rol} • {u.folio}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "CRM Total",
                          "CRM Asignado",
                          "Pre-Calificación",
                          "Infonavit & Avalúo",
                          "Contratos PROFECO",
                          "Reels & Capacitación",
                        ].map((perm) => {
                          const enabled = u.permisos.includes(perm);
                          return (
                            <button
                              key={perm}
                              type="button"
                              onClick={() => toggleStaffPermission(u.id, perm)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                                enabled
                                  ? "bg-[#16324F] text-[#F7F3EB] border-[#16324F]"
                                  : "bg-[#FCFBF8] text-[#52657A] border-[#DFD3BE]"
                              }`}
                            >
                              {perm}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* PIE DE PÁGINA EN AZUL PIZARRA OSCURO (#16324F) */}
      <footer
        className="border-t border-[#C89D3C]/40 text-[#F7F3EB] mt-10"
        style={{ backgroundColor: PALETTE.slateNavy }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="space-y-2">
            <VisionLogo size={36} showSubtext={false} />
            <p className="text-[#DFD3BE] leading-relaxed">
              VISIÓN Inmobiliaria Tijuana • Lic. Adriana Arroyo • Folio Estatal{" "}
              <strong className="text-[#E2C06E]">TIJ20260041</strong> • Tijuana, Baja California, México.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="font-semibold uppercase tracking-wider text-[#E2C06E] mb-2">
              Documentos y Accesos
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <button
                type="button"
                onClick={() => setLegalModal("derechos")}
                className="hover:text-[#E2C06E] underline underline-offset-4"
              >
                Carta de Derechos del Consumidor
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("etica")}
                className="hover:text-[#E2C06E] underline underline-offset-4"
              >
                Código de Ética
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("privacidad")}
                className="hover:text-[#E2C06E] underline underline-offset-4"
              >
                Aviso de Privacidad
              </button>
              <button
                type="button"
                onClick={() => setActiveNav("registro")}
                className="hover:text-[#E2C06E] underline underline-offset-4"
              >
                Registro Asesores
              </button>
            </div>
          </div>

          <div className="space-y-1.5 md:text-right">
            <div className="font-semibold uppercase tracking-wider text-[#E2C06E] mb-2">
              Contacto Directo
            </div>
            <div className="flex md:justify-end items-center gap-1.5 text-[#F7F3EB]">
              <Phone className="w-3.5 h-3.5 text-[#C89D3C]" />
              <span>664 797 6755</span>
            </div>
            <div className="flex md:justify-end items-center gap-1.5 text-[#DFD3BE]">
              <Mail className="w-3.5 h-3.5 text-[#C89D3C]" />
              <span>lic.adrianainmobiliaria@gmail.com</span>
            </div>
            <div className="text-[#DFD3BE]/80 pt-1">
              © {new Date().getFullYear()} VISIÓN Inmobiliaria Tijuana. Todos los derechos reservados.
            </div>
          </div>
        </div>
      </footer>

      {/* MODAL FICHA COMPLETA DE PROPIEDAD */}
      {detailModalProp && (
        <div className="fixed inset-0 z-50 bg-[#0F243A]/70 flex items-center justify-center p-4">
          <div
            className="max-w-2xl w-full rounded-2xl border border-[#C89D3C] overflow-hidden max-h-[90vh] overflow-y-auto"
            style={{ backgroundColor: PALETTE.cardSurface }}
          >
            <div className="relative h-56 bg-[#EFE6D5]">
              <img
                src={detailModalProp.imagen}
                alt={detailModalProp.titulo}
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute top-4 left-4 px-3 py-1 rounded-md text-xs uppercase ${getStatusBadgeStyle(
                  detailModalProp.estatus
                )}`}
              >
                {detailModalProp.estatus}
              </span>
              <button
                type="button"
                onClick={() => setDetailModalProp(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#16324F] text-[#F7F3EB] flex items-center justify-center"
                aria-label="Cerrar ficha"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#C89D3C]">
                  {detailModalProp.id} • {detailModalProp.operacion} ({detailModalProp.tipo})
                </span>
                <span className="text-xl font-bold text-[#16324F]">
                  ${formatMoney(detailModalProp.precio, detailModalProp.moneda)}{" "}
                  {detailModalProp.periodo}
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-[#16324F]">
                {detailModalProp.titulo}
              </h2>

              <p className="text-xs text-[#52657A]">
                {detailModalProp.colonia}, {detailModalProp.municipio}, B.C. •{" "}
                <strong>Situación legal:</strong> {detailModalProp.gravamen}
              </p>

              <p className="text-sm text-[#13293D] leading-relaxed">
                {detailModalProp.descripcion}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-[#F7F3EB] p-3.5 rounded-xl border border-[#EFE6D5]">
                <div>
                  <span className="text-[#52657A] block">Terreno</span>
                  <strong>{detailModalProp.terrenoM2} m²</strong>
                </div>
                <div>
                  <span className="text-[#52657A] block">Construcción</span>
                  <strong>{detailModalProp.construccionM2} m²</strong>
                </div>
                <div>
                  <span className="text-[#52657A] block">Recámaras</span>
                  <strong>{detailModalProp.recamaras}</strong>
                </div>
                <div>
                  <span className="text-[#52657A] block">Baños</span>
                  <strong>{detailModalProp.banos}</strong>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#EFE6D5] border border-[#C89D3C]/40 text-xs space-y-1">
                <div className="font-bold text-[#16324F] flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-[#C89D3C]" /> Guion de Recorrido / Reel sin Rostro
                </div>
                <p className="text-[#13293D]">{detailModalProp.reelGuion}</p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setDetailModalProp(null);
                    setActiveNav("crm");
                    setCrmTab("simulador");
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#EFE6D5] text-[#16324F] border border-[#C89D3C]"
                >
                  Simular Crédito / Pre-Avalúo
                </button>
                <button
                  type="button"
                  onClick={() => setDetailModalProp(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#16324F] text-[#F7F3EB]"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DOCUMENTOS LEGALES */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-[#0F243A]/70 flex items-center justify-center p-4">
          <div
            className="max-w-xl w-full rounded-2xl p-6 border border-[#C89D3C] space-y-4"
            style={{ backgroundColor: PALETTE.cardSurface }}
          >
            <div className="flex items-center justify-between border-b border-[#EFE6D5] pb-3">
              <div className="flex items-center gap-2 font-serif text-lg font-bold text-[#16324F]">
                <Scale className="w-5 h-5 text-[#C89D3C]" />
                {legalModal === "derechos" && "Carta de Derechos del Consumidor"}
                {legalModal === "etica" && "Código de Ética Profesional"}
                {legalModal === "privacidad" && "Aviso de Privacidad"}
              </div>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="w-8 h-8 rounded-lg bg-[#F7F3EB] flex items-center justify-center text-[#16324F]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs sm:text-sm text-[#13293D] space-y-2.5 leading-relaxed">
              {legalModal === "derechos" && (
                <>
                  <p>
                    <strong>VISIÓN Inmobiliaria Tijuana</strong> (Lic. Adriana Arroyo, Folio Estatal{" "}
                    <strong>TIJ20260041</strong>) promueve información clara, veraz y comprobable sobre las características físicas, ubicación y situación legal de cada inmueble en Tijuana, Baja California.
                  </p>
                  <p>
                    Todo comprador, vendedor o arrendatario tiene derecho a conocer condiciones comerciales, montos, vigencia de ofertas y pasos de escrituración antes de firmar cualquier compromiso.
                  </p>
                </>
              )}
              {legalModal === "etica" && (
                <>
                  <p>
                    Actuamos con transparencia, imparcialidad, respeto y diligencia profesional en cada operación inmobiliaria en Tijuana, cuidando la legalidad del proceso y evitando prácticas engañosas o conflictos de interés.
                  </p>
                  <p>
                    La pre-calificación crediticia y revisión de gravámenes protegen tanto al propietario como al adquirente.
                  </p>
                </>
              )}
              {legalModal === "privacidad" && (
                <>
                  <p>
                    Los datos de contacto y expedientes recabados a través de este portal se utilizan exclusivamente para atención inmobiliaria, seguimiento de solicitudes y gestión operativa de <strong>VISIÓN Inmobiliaria Tijuana</strong>.
                  </p>
                  <p>
                    Para consultas o ejercicio de derechos sobre tus datos, escribe a{" "}
                    <strong>lic.adrianainmobiliaria@gmail.com</strong> o comunícate al{" "}
                    <strong>664 797 6755</strong>.
                  </p>
                </>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#16324F] text-[#F7F3EB]"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
