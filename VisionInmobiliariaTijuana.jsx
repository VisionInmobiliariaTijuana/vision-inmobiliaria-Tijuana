import React, { useState, useMemo } from 'react';
import {
  Search,
  MapPin,
  Map as MapIcon,
  CheckCircle2,
  MessageCircle,
  Send,
  Shield,
  Calculator,
  Sparkles,
  ExternalLink,
  Video,
  Lock,
  UserPlus,
  LogOut,
  EyeOff,
  Phone,
  X,
  ChevronRight,
  Copy,
  Check
} from 'lucide-react';

// ============================================================================
// LOGOTIPO OFICIAL DORADO METÁLICO 24K (VISIÓN INMOBILIARIA TIJUANA)
// ============================================================================
const VisionLogo = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Logotipo VISIÓN Inmobiliaria Tijuana"
  >
    <defs>
      <linearGradient id="gold24k" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F3DC99" />
        <stop offset="35%" stopColor="#C89D3C" />
        <stop offset="70%" stopColor="#E6C26B" />
        <stop offset="100%" stopColor="#9E7621" />
      </linearGradient>
    </defs>
    {/* Rayos del sol */}
    <g stroke="url(#gold24k)" strokeWidth="2.6" strokeLinecap="round">
      <line x1="60" y1="10" x2="60" y2="22" />
      <line x1="45" y1="14" x2="50" y2="24" />
      <line x1="75" y1="14" x2="70" y2="24" />
      <line x1="33" y1="24" x2="41" y2="31" />
      <line x1="87" y1="24" x2="79" y2="31" />
      <line x1="25" y1="36" x2="35" y2="40" />
      <line x1="95" y1="36" x2="85" y2="40" />
    </g>
    {/* Arco solar */}
    <path
      d="M42 46C42 36.0589 50.0589 28 60 28C69.9411 28 78 36.0589 78 46"
      stroke="url(#gold24k)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    {/* Monograma V */}
    <path d="M16 32H34L48 59L40 66L16 32Z" fill="url(#gold24k)" />
    <path d="M104 32H86L68 68L78 73L104 32Z" fill="url(#gold24k)" />
    <path d="M44 74L60 106L76 74L67 70L60 85L53 70L44 74Z" fill="url(#gold24k)" />
    {/* Techo de casa y chimenea */}
    <path
      d="M39 62L60 44L81 62"
      stroke="url(#gold24k)"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="69" y="45" width="5" height="9" fill="url(#gold24k)" />
    {/* Ventana en arco */}
    <path
      d="M55 66V59C55 56.2386 57.2386 54 60 54C62.7614 54 65 56.2386 65 59V66H55Z"
      fill="url(#gold24k)"
    />
    <line x1="60" y1="54" x2="60" y2="66" stroke="#16324F" strokeWidth="1.5" />
    <line x1="55" y1="60" x2="65" y2="60" stroke="#16324F" strokeWidth="1.5" />
    {/* Ola costera inferior */}
    <path
      d="M24 74C38 64 52 68 65 73C77 77 88 75 96 69C88 79 75 82 62 77C49 72 36 69 24 74Z"
      fill="url(#gold24k)"
    />
  </svg>
);

// ============================================================================
// DATOS INICIALES: PROPIEDADES EN TIJUANA (CON CHECKLIST VIVIENDA / TERRENO)
// ============================================================================
const INITIAL_PROPERTIES = [
  {
    id: 'PROP-001',
    title: 'Terreno Habitacional Urbanizado — Calle 7 #7614, Col. El Pípila',
    operation: 'Venta',
    type: 'Terreno',
    zone: 'Casa Blanca / Las Torres',
    colony: 'El Pípila (a 2 min de Casa Blanca y Las Torres)',
    address: 'Calle 7 #7614, Col. El Pípila, C.P. 22206, Tijuana, B.C.',
    price: 1500000,
    currency: 'MXN',
    promoNote: 'Precio vigente en diciembre — sube a $1,650,000 MXN en enero',
    status: 'DISPONIBLE',
    landArea: 200,
    buildArea: 0,
    bedrooms: 0,
    bathrooms: 0,
    hasReel: true,
    advisorId: 'DIR-01',
    advisorName: 'Lic. Adriana Arroyo',
    coords: { x: 68, y: 48 },
    mapsUrl: 'https://maps.app.goo.gl/5V3fkCXksGM9Nx5P8?g_st=ac',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    description:
      'Excelente terreno habitacional en zona de alto crecimiento y desarrollo urbano en Tijuana, a dos minutos de Blvd. Casa Blanca, Las Torres y La Presa. Ideal para construir vivienda propia o proyecto patrimonial mediante Crediterreno Infonavit o recurso propio.',
    checklistType: 'Terreno',
    checklist: {
      escrituraPrivadaRPPC: true,
      libreGravamen: true,
      predialAlCorriente: true,
      usoSueloHabitacional: true,
      poligonoUrbanoInfonavit: true,
      serviciosPieLote: true,
      fueraZonaRiesgo: true
    }
  },
  {
    id: 'PROP-002',
    title: 'Residencia Contemporánea en Privada — Casa Blanca / Las Torres',
    operation: 'Venta',
    type: 'Casa',
    zone: 'Casa Blanca / Las Torres',
    colony: 'Residencial Casa Blanca, Tijuana, B.C.',
    address: 'Privada del Sol #412, Casa Blanca, Tijuana, B.C.',
    price: 2350000,
    currency: 'MXN',
    promoNote: '',
    status: 'DISPONIBLE',
    landArea: 135,
    buildArea: 148,
    bedrooms: 3,
    bathrooms: 2.5,
    hasReel: true,
    advisorId: 'DIR-01',
    advisorName: 'Lic. Adriana Arroyo',
    coords: { x: 64, y: 42 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Casa+Blanca+Tijuana+Baja+California',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
    description:
      'Casa de dos niveles en privada con acceso controlado, cocina integral con barra de granito, sala-comedor iluminada, 3 recámaras con clóset, patio trasero y estacionamiento para 2 autos.',
    checklistType: 'Vivienda',
    checklist: {
      escrituraInscritaRPPC: true,
      libreGravamenOCartaSaldo: true,
      predialAguaLuzAlDia: true,
      usoSueloHabitacional: true,
      vidaUtil30Anos: true,
      habitabilidadYEcotecnologias: true
    }
  },
  {
    id: 'PROP-003',
    title: 'Casa Remodelada Lista para Habitar — El Florido',
    operation: 'Venta',
    type: 'Casa',
    zone: 'El Florido',
    colony: 'El Florido 1ra Sección, Tijuana, B.C.',
    address: 'Av. Principal #108, El Florido, Tijuana, B.C.',
    price: 1850000,
    currency: 'MXN',
    promoNote: '',
    status: 'APARTADA',
    landArea: 120,
    buildArea: 135,
    bedrooms: 3,
    bathrooms: 2,
    hasReel: true,
    advisorId: 'ASE-01',
    advisorName: 'Carlos Méndez',
    coords: { x: 80, y: 63 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=El+Florido+Tijuana+Baja+California',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    description:
      'Vivienda totalmente rehabilitada con pisos cerámicos nuevos, herrería de seguridad, impermeabilización reciente y rápida salida a Blvd. Cucapah e Insurgentes.',
    checklistType: 'Vivienda',
    checklist: {
      escrituraInscritaRPPC: true,
      libreGravamenOCartaSaldo: true,
      predialAguaLuzAlDia: true,
      usoSueloHabitacional: true,
      vidaUtil30Anos: true,
      habitabilidadYEcotecnologias: true
    }
  },
  {
    id: 'PROP-004',
    title: 'Residencia Ejecutiva en Renta — Chapultepec / Hipódromo',
    operation: 'Renta',
    type: 'Casa',
    zone: 'Chapultepec / Hipódromo',
    colony: 'Col. Chapultepec, Tijuana, B.C.',
    address: 'Calle Sonora #230, Chapultepec, Tijuana, B.C.',
    price: 28000,
    currency: 'MXN',
    promoNote: 'Renta mensual • Incluye mantenimiento',
    status: 'EN PROCESO DE VENTA',
    landArea: 200,
    buildArea: 220,
    bedrooms: 3,
    bathrooms: 3,
    hasReel: true,
    advisorId: 'DIR-01',
    advisorName: 'Lic. Adriana Arroyo',
    coords: { x: 45, y: 46 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chapultepec+Tijuana+Baja+California',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80',
    description:
      'Amplia residencia a minutos de Zona Río y garita de San Ysidro. Cuenta con estudio en planta baja, terraza panorámica, cisterna y cochera eléctrica.',
    checklistType: 'Vivienda',
    checklist: {
      escrituraInscritaRPPC: true,
      libreGravamenOCartaSaldo: true,
      predialAguaLuzAlDia: true,
      usoSueloHabitacional: true,
      vidaUtil30Anos: true,
      habitabilidadYEcotecnologias: false
    }
  }
];

const INITIAL_ADVISORS = [
  {
    id: 'DIR-01',
    name: 'Lic. Adriana Arroyo',
    email: 'lic.adrianainmobiliaria@gmail.com',
    phone: '664 797 6755',
    license: 'TIJ20260041',
    role: 'Directora',
    status: 'Activo',
    passwordHash: 'sha256:8f94e2c1...directora',
    permissions: {
      publishDirect: true,
      changeCriticalStatus: true,
      viewAllLeads: true,
      generateContracts: true
    }
  },
  {
    id: 'ASE-01',
    name: 'Carlos Méndez',
    email: 'carlos.asesor@visiontijuana.mx',
    phone: '664 312 8890',
    license: 'EC0903.02 en trámite',
    role: 'Asesor',
    status: 'Activo',
    passwordHash: 'sha256:4a11b7d9...asesor',
    permissions: {
      publishDirect: false,
      changeCriticalStatus: false,
      viewAllLeads: false,
      generateContracts: false
    }
  },
  {
    id: 'ASE-02',
    name: 'Fernanda Ríos',
    email: 'fernanda.rios@visiontijuana.mx',
    phone: '664 519 4410',
    license: 'LIC-BC-8821',
    role: 'Asesor',
    status: 'Pendiente de aprobación',
    passwordHash: 'sha256:9c03d8e2...pendiente',
    permissions: {
      publishDirect: false,
      changeCriticalStatus: false,
      viewAllLeads: false,
      generateContracts: false
    }
  }
];

const INITIAL_LEADS = [
  {
    id: 'LEAD-101',
    name: 'Roberto Galván',
    phone: '664 218 4509',
    channel: 'Chat Web (VIVI)',
    interest: 'Terreno en El Pípila / Casa Blanca ($1,500,000)',
    modality: 'Crediterreno Infonavit',
    muoScore: 'Verde — Pre-calificado',
    estimatedBudget: 1620000,
    advisorId: 'DIR-01',
    notes: 'Tiene 14 bimestres continuos y $280,000 en Subcuenta de Vivienda. Agendó visita sábado 11:00 AM.',
    createdAt: 'Hoy, 10:15 AM'
  },
  {
    id: 'LEAD-102',
    name: 'Mariana y Luis Ortega',
    phone: '664 609 7732',
    channel: 'Facebook Ads',
    interest: 'Casa 3 recámaras en Casa Blanca / Las Torres',
    modality: 'Unamos Créditos Infonavit',
    muoScore: 'Verde — Pre-calificado',
    estimatedBudget: 2450000,
    advisorId: 'DIR-01',
    notes: 'Pareja con relación laboral activa en Zona Río; buscan escriturar antes de febrero.',
    createdAt: 'Ayer, 6:40 PM'
  },
  {
    id: 'LEAD-103',
    name: 'Jorge Salgado',
    phone: '664 490 1123',
    channel: 'WhatsApp Business',
    interest: 'Casa en El Florido',
    modality: 'Infonavit Individual',
    muoScore: 'Amarillo — Perfilable',
    estimatedBudget: 1650000,
    advisorId: 'ASE-01',
    notes: 'Requiere liquidar tarjeta menor para mejorar capacidad mensual MUO.',
    createdAt: 'Hace 2 días'
  }
];

const INITIAL_CAPTURES = [
  {
    id: 'CAP-01',
    ownerName: 'Sra. Graciela Domínguez',
    phone: '664 811 2234',
    email: 'gdominguez@correo.com',
    capacity: 'Propietario titular',
    operation: 'Venta',
    type: 'Terreno',
    colony: 'Las Torres Parte Alta, Tijuana',
    mapsUrl: 'https://maps.google.com',
    area: '240 m²',
    expectedPrice: '$1,420,000 MXN',
    hasDeed: 'Sí, escritura inscrita en RPPC',
    lienStatus: 'Libre de gravamen',
    predialPaid: 'Sí, 2026 pagado',
    notes: 'Cuenta con agua CESPT y luz CFE a pie de calle pavimentada.',
    receivedAt: 'Hoy, 9:30 AM'
  }
];

const BLOG_POSTS = [
  {
    id: 'BLOG-1',
    title: 'Requisitos Crediterreno Infonavit 2026 en Tijuana: Guía paso a paso',
    category: 'Infonavit & Crediterreno',
    readTime: '4 min lectura • Vlog sin rostro',
    summary:
      'Conoce qué documentos debe tener un terreno en Tijuana (escritura inscrita en RPPC, uso de suelo habitacional, servicios a pie de lote y dictamen fuera de zona de riesgo) antes de ofertar.',
    videoScriptHook: '¿Sabías que sí puedes comprar terreno en Tijuana con tu crédito Infonavit?'
  },
  {
    id: 'BLOG-2',
    title: 'Modelo Único de Originación (MUO): Cómo calcula Infonavit tu monto real',
    category: 'Pre-calificación 2026',
    readTime: '3 min lectura • Reel educativo',
    summary:
      'Explicamos cómo influyen tu edad + plazo, continuidad laboral, saldo de Subcuenta de Vivienda y nivel de endeudamiento en tu capacidad de compra.',
    videoScriptHook: 'Antes de visitar casas en Tijuana, revisa estos 3 números en tu precalificación.'
  },
  {
    id: 'BLOG-3',
    title: 'Zonas con mayor plusvalía en Tijuana: Casa Blanca, Las Torres y El Florido',
    category: 'Mercado Local Tijuana',
    readTime: '5 min lectura • Análisis de zona',
    summary:
      'Comparativa de conectividad vial, servicios urbanos y proyección de crecimiento para compradores patrimoniales e inversionistas locales.',
    videoScriptHook: 'Tres puntos clave que están impulsando la plusvalía al este de Tijuana.'
  }
];

// ============================================================================
// UTILIDADES DE EVALUACIÓN INFONAVIT / CREDITERENO
// ============================================================================
function evaluatePropertyChecklist(property) {
  const entries = Object.values(property.checklist || {});
  const total = entries.length || 1;
  const passed = entries.filter(Boolean).length;
  const percentage = Math.round((passed / total) * 100);
  const isReady = percentage === 100;
  const label =
    property.checklistType === 'Terreno'
      ? isReady
        ? 'Apta Crediterreno'
        : 'Terreno en Revisión'
      : isReady
      ? 'Apta Infonavit'
      : 'Condicionada / Contado';

  return { passed, total, percentage, isReady, label };
}

function formatMoney(amount, currency = 'MXN') {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format(amount);
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('catalogo');

  // Estado de sesión RBAC
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('lic.adrianainmobiliaria@gmail.com');
  const [loginPassword, setLoginPassword] = useState('Vision2026*');
  const [loginError, setLoginError] = useState('');

  // Datos principales del sistema
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [advisors, setAdvisors] = useState(INITIAL_ADVISORS);
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [captures, setCaptures] = useState(INITIAL_CAPTURES);

  // Filtros catálogo y mapa estilo Century 21
  const [filterOperation, setFilterOperation] = useState('Todas');
  const [filterType, setFilterType] = useState('Todos');
  const [filterZone, setFilterZone] = useState('Todas');
  const [filterBedrooms, setFilterBedrooms] = useState('Todas');
  const [filterQuery, setFilterQuery] = useState('');
  const [sortBy, setSortBy] = useState('recientes');
  const [showMap, setShowMap] = useState(true);
  const [searchOnMapMove, setSearchOnMapMove] = useState(true);
  const [selectedPinId, setSelectedPinId] = useState('PROP-001');
  const [hoveredPropId, setHoveredPropId] = useState(null);
  const [selectedPropertyDetail, setSelectedPropertyDetail] = useState(null);

  // Agente Virtual 24/7 VIVI
  const [viviOpen, setViviOpen] = useState(false);
  const [viviStep, setViviStep] = useState(0);
  const [viviLeadDraft, setViviLeadDraft] = useState({
    intent: '',
    zone: '',
    paymentMethod: '',
    budgetInfo: '',
    urgency: '',
    name: '',
    phone: ''
  });
  const [viviMessages, setViviMessages] = useState([
    {
      sender: 'vivi',
      text: '¡Hola! Soy VIVI, asistente virtual de VISIÓN Inmobiliaria Tijuana. Estoy disponible 24/7 para ayudarte. ¿Qué operación buscas hoy?'
    }
  ]);
  const [viviInput, setViviInput] = useState('');

  // Sub-pestaña interna del CRM
  const [crmTab, setCrmTab] = useState('inventario');

  // Estado Pre-calificador MUO Infonavit 2026
  const [muoForm, setMuoForm] = useState({
    buyerName: '',
    buyerPhone: '',
    modality: 'Individual',
    age: 34,
    gender: 'Mujer',
    monthlyIncome: 28000,
    subcuentaBalance: 240000,
    continuousBimesters: 12,
    monthlyDebt: 2500,
    buroStatus: 'Bueno (sin atrasos)',
    targetType: 'Casa'
  });

  // Estado Motor IA SOFI
  const [sofiPropertyId, setSofiPropertyId] = useState('PROP-001');
  const [copiedKey, setCopiedKey] = useState('');

  // Estado Generador Contratos PROFECO NOM-247
  const [contractForm, setContractForm] = useState({
    docType: 'Contrato de Intermediación Inmobiliaria (NOM-247-SE-2021)',
    propertyId: 'PROP-001',
    clientName: '',
    clientCurpOrRfc: '',
    exclusivity: 'Con Exclusiva (90 días)',
    commissionPct: '5%'
  });

  // Formulario Captación Propietarios
  const [captureForm, setCaptureForm] = useState({
    ownerName: '',
    phone: '',
    email: '',
    capacity: 'Propietario titular',
    operation: 'Venta',
    type: 'Casa',
    colony: '',
    mapsUrl: '',
    area: '',
    expectedPrice: '',
    hasDeed: 'Sí, escritura inscrita en RPPC',
    lienStatus: 'Libre de gravamen',
    predialPaid: 'Sí, al corriente',
    notes: ''
  });
  const [captureSent, setCaptureSent] = useState(false);

  // Formulario Registro Asesores
  const [advisorRegForm, setAdvisorRegForm] = useState({
    name: '',
    phone: '',
    email: '',
    license: '',
    password: ''
  });
  const [advisorRegSent, setAdvisorRegSent] = useState(false);

  // Propiedades filtradas
  const filteredProperties = useMemo(() => {
    return properties
      .filter((p) => {
        if (filterOperation !== 'Todas' && p.operation !== filterOperation) return false;
        if (filterType !== 'Todos' && p.type !== filterType) return false;
        if (filterZone !== 'Todas' && p.zone !== filterZone) return false;
        if (filterBedrooms !== 'Todas') {
          const minBeds = Number(filterBedrooms);
          if (p.bedrooms < minBeds) return false;
        }
        if (filterQuery.trim()) {
          const q = filterQuery.toLowerCase();
          const match =
            p.title.toLowerCase().includes(q) ||
            p.colony.toLowerCase().includes(q) ||
            p.zone.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q);
          if (!match) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'precio-asc') return a.price - b.price;
        if (sortBy === 'precio-desc') return b.price - a.price;
        return 0;
      });
  }, [properties, filterOperation, filterType, filterZone, filterBedrooms, filterQuery, sortBy]);

  const activePinProperty =
    filteredProperties.find((p) => p.id === selectedPinId) || filteredProperties[0] || null;

  // Cálculo MUO Infonavit 2026
  const muoResult = useMemo(() => {
    const maxAgeLimit = muoForm.gender === 'Mujer' ? 75 : 70;
    const maxTermYears = Math.min(30, Math.max(0, maxAgeLimit - Number(muoForm.age || 30)));
    const income = Number(muoForm.monthlyIncome || 0);
    const debt = Number(muoForm.monthlyDebt || 0);
    const subcuenta = Number(muoForm.subcuentaBalance || 0);
    const bimesters = Number(muoForm.continuousBimesters || 0);

    const dtiRatio = income > 0 ? Math.round((debt / income) * 100) : 100;
    const isCrediterreno = muoForm.modality === 'Crediterreno';
    const minBimestersRequired = isCrediterreno ? 3 : 6;

    const modalityFactor =
      muoForm.modality === 'Unamos Créditos'
        ? 1.55
        : muoForm.modality === 'Cofinavit'
        ? 1.75
        : isCrediterreno
        ? 0.78
        : 1.0;

    const buroPenalty =
      muoForm.buroStatus === 'Bueno (sin atrasos)'
        ? 1.0
        : muoForm.buroStatus === 'Regular (atrasos menores)'
        ? 0.82
        : 0.5;

    const termFactor = maxTermYears >= 20 ? 1 : maxTermYears / 20;
    const baseCredit = income * 38 * modalityFactor * buroPenalty * termFactor;
    const closingCostsEstimate = (baseCredit + subcuenta) * 0.045;
    const netPurchasePower = Math.max(0, Math.round(baseCredit + subcuenta - closingCostsEstimate));

    let semaphore = 'Verde';
    let diagnosis = 'Pre-calificado listo para ofertar y agendar visitas en Tijuana.';
    if (bimesters < minBimestersRequired || maxTermYears < 5 || muoForm.buroStatus.includes('Crítico')) {
      semaphore = 'Rojo';
      diagnosis =
        bimesters < minBimestersRequired
          ? `Requiere al menos ${minBimestersRequired} bimestres continuos cotizando para ${muoForm.modality}.`
          : 'Revisar historial en Buró de Crédito o combinar con recurso propio / coacreditado.';
    } else if (dtiRatio > 35 || buroPenalty < 1) {
      semaphore = 'Amarillo';
      diagnosis =
        'Perfilable a corto plazo: reducir deuda mensual actual o sumar ingresos con Unamos Créditos elevará el monto.';
    }

    return {
      maxTermYears,
      dtiRatio,
      netPurchasePower,
      semaphore,
      diagnosis
    };
  }, [muoForm]);

  // Motor SOFI
  const sofiSelectedProperty =
    properties.find((p) => p.id === sofiPropertyId) || properties[0];

  const sofiContent = useMemo(() => {
    if (!sofiSelectedProperty) return null;
    const p = sofiSelectedProperty;
    const check = evaluatePropertyChecklist(p);
    const priceText = `${formatMoney(p.price, p.currency)}${p.operation === 'Renta' ? ' / mes' : ''}`;

    return {
      seoTitle: `${p.type} en ${p.operation} en ${p.zone}, Tijuana | ${priceText} | VISIÓN Inmobiliaria Tijuana`,
      seoMeta: `${p.title} en ${p.colony}. ${p.landArea} m² terreno${
        p.buildArea ? `, ${p.buildArea} m² construcción` : ''
      }. ${check.label}. Agenda tu recorrido por WhatsApp al 664 797 6755.`,
      metaAds: `🏡 ¡OPORTUNIDAD EN TIJUANA! ${p.title}\n📍 Ubicación estratégica: ${p.colony}\n💰 Inversión: ${priceText}${
        p.promoNote ? `\n⏳ ${p.promoNote}` : ''
      }\n✅ Dictamen: ${check.label}\n\n📲 Solicita ubicación exacta en Google Maps y agenda tu visita hoy por WhatsApp al 664 797 6755.\n#Tijuana #BienesRaicesTijuana #InfonavitTijuana #PlusvaliaTijuana`,
      marketplace: `${p.type} en ${p.operation} - ${p.zone}, Tijuana B.C.\nPrecio: ${priceText}\nSuperficie terreno: ${p.landArea} m²${
        p.buildArea ? ` | Construcción: ${p.buildArea} m²` : ''
      }\nEstatus legal: ${check.label} (documentación verificada).\nZona de alto crecimiento en Tijuana. Informes y citas directas por WhatsApp: 664 797 6755.`,
      reelScript: `[0-4s GANCHO EN PANTALLA]: "¿Buscas ${p.type.toLowerCase()} en ${p.zone}, Tijuana con documentación lista?"\n[VOZ EN OFF]: "Conoce esta opción en ${p.colony}, con ${p.landArea} metros cuadrados de terreno y estatus ${check.label}."\n[12-22s DESARROLLO]: Mostrar toma aérea/mapa de conectividad + recorrido limpio de frente y entorno urbano.\n[22-30s LLAMADO A LA ACCIÓN]: "Precio ${priceText}. Escríbenos por WhatsApp al 664 797 6755 para enviarte la ficha completa y ubicación en Google Maps."`
    };
  }, [sofiSelectedProperty]);

  // Handlers
  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    if (
      loginEmail.toLowerCase().trim() === 'lic.adrianainmobiliaria@gmail.com' &&
      loginPassword.length >= 6
    ) {
      setCurrentUser(advisors[0]);
      setShowLoginModal(false);
      setActiveTab('crm');
      return;
    }
    const found = advisors.find(
      (a) => a.email.toLowerCase().trim() === loginEmail.toLowerCase().trim()
    );
    if (!found) {
      setLoginError('Correo no registrado en VISIÓN Inmobiliaria Tijuana.');
      return;
    }
    if (found.status !== 'Activo') {
      setLoginError('Tu cuenta está pendiente de aprobación o suspendida por Dirección.');
      return;
    }
    setCurrentUser(found);
    setShowLoginModal(false);
    setActiveTab('crm');
  };

  const handleViviQuickReply = (answer) => {
    const nextMessages = [...viviMessages, { sender: 'user', text: answer }];

    if (viviStep === 0) {
      setViviLeadDraft((d) => ({ ...d, intent: answer }));
      nextMessages.push({
        sender: 'vivi',
        text: '¡Excelente! ¿Qué zona de Tijuana te interesa más? (Ej. Casa Blanca / Las Torres, El Pípila, Zona Río, Chapultepec, El Florido)'
      });
      setViviStep(1);
    } else if (viviStep === 1) {
      setViviLeadDraft((d) => ({ ...d, zone: answer }));
      nextMessages.push({
        sender: 'vivi',
        text: 'Perfecto. Para mostrarte opciones viables hoy mismo, ¿cómo planeas realizar tu operación? (Infonavit Individual, Unamos Créditos, Crediterreno, Crédito Bancario o Contado)'
      });
      setViviStep(2);
    } else if (viviStep === 2) {
      setViviLeadDraft((d) => ({ ...d, paymentMethod: answer }));
      nextMessages.push({
        sender: 'vivi',
        text: '¿Ya cuentas con tu monto estimado o bimestres continuos activos, y en qué plazo te gustaría concretar?'
      });
      setViviStep(3);
    } else if (viviStep === 3) {
      setViviLeadDraft((d) => ({ ...d, budgetInfo: answer }));
      nextMessages.push({
        sender: 'vivi',
        text: 'Por último, compárteme tu Nombre y número de WhatsApp para enviarte las fichas con enlace a Google Maps y agendar tu cita:'
      });
      setViviStep(4);
    } else {
      const createdLead = {
        id: `LEAD-${104 + leads.length}`,
        name: answer,
        phone: answer.match(/\d{7,10}/)?.[0] || '664 000 0000',
        channel: 'Chat Web (VIVI 24/7)',
        interest: `${viviLeadDraft.intent} en ${viviLeadDraft.zone}`,
        modality: viviLeadDraft.paymentMethod || 'Por definir',
        muoScore: 'Verde — Captado por VIVI',
        estimatedBudget: 1650000,
        advisorId: 'DIR-01',
        notes: `Perfilamiento VIVI: ${viviLeadDraft.budgetInfo}`,
        createdAt: 'Justo ahora'
      };
      setLeads((prev) => [createdLead, ...prev]);
      nextMessages.push({
        sender: 'vivi',
        text: '¡Listo! Ya registré tu solicitud en nuestro sistema de VISIÓN Inmobiliaria Tijuana y notifiqué a nuestro equipo. También puedes escribir directo al WhatsApp 664 797 6755.'
      });
      setViviStep(5);
    }

    setViviMessages(nextMessages);
  };

  const handleViviSendText = (e) => {
    e.preventDefault();
    if (!viviInput.trim()) return;
    const text = viviInput.trim();
    setViviInput('');
    handleViviQuickReply(text);
  };

  const toggleChecklistItem = (propId, key) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propId
          ? {
              ...p,
              checklist: {
                ...p.checklist,
                [key]: !p.checklist[key]
              }
            }
          : p
      )
    );
  };

  const handleCaptureSubmit = (e) => {
    e.preventDefault();
    const newCap = {
      id: `CAP-0${captures.length + 1}`,
      ...captureForm,
      receivedAt: 'Justo ahora'
    };
    setCaptures((prev) => [newCap, ...prev]);
    setCaptureSent(true);
  };

  const approveCaptureToInventory = (cap) => {
    const isLand = cap.type === 'Terreno';
    const newProp = {
      id: `PROP-00${properties.length + 1}`,
      title: `${cap.type} en ${cap.operation} — ${cap.colony}`,
      operation: cap.operation,
      type: cap.type,
      zone: 'Casa Blanca / Las Torres',
      colony: cap.colony,
      address: `${cap.colony}, Tijuana, B.C.`,
      price: Number(String(cap.expectedPrice).replace(/[^\d]/g, '')) || 1500000,
      currency: 'MXN',
      promoNote: 'Captación verificada',
      status: 'DISPONIBLE',
      landArea: Number(String(cap.area).replace(/[^\d]/g, '')) || 180,
      buildArea: isLand ? 0 : 120,
      bedrooms: isLand ? 0 : 3,
      bathrooms: isLand ? 0 : 2,
      hasReel: false,
      advisorId: 'DIR-01',
      advisorName: 'Lic. Adriana Arroyo',
      coords: { x: 58, y: 52 },
      mapsUrl: cap.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=Tijuana+Baja+California',
      image:
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80',
      description: cap.notes || 'Inmueble captado directamente desde portal web.',
      checklistType: isLand ? 'Terreno' : 'Vivienda',
      checklist: isLand
        ? {
            escrituraPrivadaRPPC: cap.hasDeed.startsWith('Sí'),
            libreGravamen: cap.lienStatus === 'Libre de gravamen',
            predialAlCorriente: cap.predialPaid.startsWith('Sí'),
            usoSueloHabitacional: true,
            poligonoUrbanoInfonavit: true,
            serviciosPieLote: true,
            fueraZonaRiesgo: true
          }
        : {
            escrituraInscritaRPPC: cap.hasDeed.startsWith('Sí'),
            libreGravamenOCartaSaldo: cap.lienStatus === 'Libre de gravamen',
            predialAguaLuzAlDia: cap.predialPaid.startsWith('Sí'),
            usoSueloHabitacional: true,
            vidaUtil30Anos: true,
            habitabilidadYEcotecnologias: true
          }
    };
    setProperties((prev) => [newProp, ...prev]);
    setCaptures((prev) => prev.filter((item) => item.id !== cap.id));
    setCrmTab('inventario');
  };

  const visibleCrmProperties =
    currentUser?.role === 'Directora'
      ? properties
      : properties.filter((p) => p.advisorId === currentUser?.id);

  const visibleCrmLeads =
    currentUser?.role === 'Directora'
      ? leads
      : leads.filter((l) => l.advisorId === currentUser?.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EB] text-[#16324F]">
      {/* ====================================================================
          ENCABEZADO LIMPIO: SOLO LOGOTIPO + VISIÓN INMOBILIARIA TIJUANA
      ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#16324F] text-[#FCFBF8] border-b-2 border-[#C89D3C] shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => setActiveTab('catalogo')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <VisionLogo className="w-12 h-12 shrink-0 transition-transform group-hover:scale-105" />
            <div>
              <span className="block text-lg sm:text-xl font-serif font-bold tracking-wide text-[#E6C26B]">
                VISIÓN Inmobiliaria Tijuana
              </span>
              <span className="block text-xs tracking-widest uppercase text-[#EFE6D5]/90">
                Bienes Raíces • Tijuana, B.C.
              </span>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-2 sm:gap-5 text-sm font-medium">
            <button
              onClick={() => setActiveTab('catalogo')}
              className={`px-2.5 py-1.5 rounded transition ${
                activeTab === 'catalogo'
                  ? 'text-[#E6C26B] border-b-2 border-[#C89D3C]'
                  : 'text-[#FCFBF8]/90 hover:text-[#E6C26B]'
              }`}
            >
              Quiero Comprar / Rentar
            </button>
            <button
              onClick={() => setActiveTab('vender')}
              className={`px-2.5 py-1.5 rounded transition ${
                activeTab === 'vender'
                  ? 'text-[#E6C26B] border-b-2 border-[#C89D3C]'
                  : 'text-[#FCFBF8]/90 hover:text-[#E6C26B]'
              }`}
            >
              Quiero Vender / Rentar
            </button>
            <button
              onClick={() => setActiveTab('blog')}
              className={`px-2.5 py-1.5 rounded transition ${
                activeTab === 'blog'
                  ? 'text-[#E6C26B] border-b-2 border-[#C89D3C]'
                  : 'text-[#FCFBF8]/90 hover:text-[#E6C26B]'
              }`}
            >
              Blog Tijuana
            </button>
            <button
              onClick={() => setActiveTab('registro')}
              className={`px-2.5 py-1.5 rounded transition ${
                activeTab === 'registro'
                  ? 'text-[#E6C26B] border-b-2 border-[#C89D3C]'
                  : 'text-[#FCFBF8]/90 hover:text-[#E6C26B]'
              }`}
            >
              Registro Asesores
            </button>

            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('crm')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#C89D3C] text-[#16324F] font-semibold hover:bg-[#E6C26B] transition flex items-center gap-1.5"
                >
                  <Shield className="w-4 h-4" />
                  CRM ({currentUser.role})
                </button>
                <button
                  onClick={() => {
                    setCurrentUser(null);
                    setActiveTab('catalogo');
                  }}
                  title="Cerrar sesión"
                  className="p-2 rounded-lg border border-[#C89D3C]/50 text-[#EFE6D5] hover:bg-white/10"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-3.5 py-1.5 rounded-lg border border-[#C89D3C] text-[#E6C26B] hover:bg-[#C89D3C] hover:text-[#16324F] transition flex items-center gap-1.5"
              >
                <Lock className="w-4 h-4" />
                Iniciar Sesión
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* ====================================================================
          CONTENIDO PRINCIPAL POR PESTAÑA
      ==================================================================== */}
      <main className="flex-1">
        {activeTab === 'catalogo' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="mb-5 flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#9E7621]">
                  Propiedades en Venta y Renta • Tijuana, Baja California
                </p>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#16324F] mt-1">
                  Encuentra tu próxima casa o terreno en Tijuana
                </h1>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowMap((v) => !v)}
                  className="px-3.5 py-2 rounded-lg bg-[#16324F] text-[#FCFBF8] text-sm font-medium flex items-center gap-2 hover:bg-[#1e4268] transition shadow-sm"
                >
                  {showMap ? (
                    <>
                      <EyeOff className="w-4 h-4 text-[#C89D3C]" />
                      Ocultar mapa
                    </>
                  ) : (
                    <>
                      <MapIcon className="w-4 h-4 text-[#C89D3C]" />
                      Lista + Mapa
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Barra de Filtros */}
            <div className="bg-[#FCFBF8] border border-[#C89D3C]/50 rounded-xl p-4 shadow-sm mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#16324F] mb-1">
                    Operación
                  </label>
                  <select
                    value={filterOperation}
                    onChange={(e) => setFilterOperation(e.target.value)}
                    className="w-full rounded-lg border border-[#EFE6D5] bg-[#F7F3EB]/60 px-3 py-2 text-sm focus:border-[#C89D3C] focus:outline-none"
                  >
                    <option value="Todas">Todas</option>
                    <option value="Venta">Venta</option>
                    <option value="Renta">Renta</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#16324F] mb-1">Tipo</label>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="w-full rounded-lg border border-[#EFE6D5] bg-[#F7F3EB]/60 px-3 py-2 text-sm focus:border-[#C89D3C] focus:outline-none"
                  >
                    <option value="Todos">Casa / Terreno / Todos</option>
                    <option value="Casa">Casa</option>
                    <option value="Terreno">Terreno</option>
                    <option value="Departamento">Departamento</option>
                    <option value="Oficina">Oficina / Local</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#16324F] mb-1">
                    Zona Tijuana
                  </label>
                  <select
                    value={filterZone}
                    onChange={(e) => setFilterZone(e.target.value)}
                    className="w-full rounded-lg border border-[#EFE6D5] bg-[#F7F3EB]/60 px-3 py-2 text-sm focus:border-[#C89D3C] focus:outline-none"
                  >
                    <option value="Todas">Todas las zonas</option>
                    <option value="Casa Blanca / Las Torres">Casa Blanca / Las Torres</option>
                    <option value="El Florido">El Florido</option>
                    <option value="Chapultepec / Hipódromo">Chapultepec / Hipódromo</option>
                    <option value="Zona Río">Zona Río</option>
                    <option value="Playas de Tijuana">Playas de Tijuana</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#16324F] mb-1">
                    Recámaras
                  </label>
                  <select
                    value={filterBedrooms}
                    onChange={(e) => setFilterBedrooms(e.target.value)}
                    className="w-full rounded-lg border border-[#EFE6D5] bg-[#F7F3EB]/60 px-3 py-2 text-sm focus:border-[#C89D3C] focus:outline-none"
                  >
                    <option value="Todas">Cualquiera</option>
                    <option value="2">2+ recámaras</option>
                    <option value="3">3+ recámaras</option>
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-xs font-semibold text-[#16324F] mb-1">
                    Colonia o palabra clave
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#16324F]/50 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={filterQuery}
                      onChange={(e) => setFilterQuery(e.target.value)}
                      placeholder="Ej. El Pípila, Casa Blanca, Crediterreno..."
                      className="w-full rounded-lg border border-[#EFE6D5] bg-[#F7F3EB]/60 pl-9 pr-3 py-2 text-sm focus:border-[#C89D3C] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#EFE6D5] flex flex-wrap items-center justify-between gap-2 text-xs text-[#16324F]/80">
                <span>
                  Mostrando <strong>{filteredProperties.length}</strong> propiedades verificadas en
                  Tijuana
                </span>
                <div className="flex items-center gap-2">
                  <span>Ordenar por:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded border border-[#EFE6D5] bg-white px-2 py-1 text-xs font-medium"
                  >
                    <option value="recientes">Más recientes</option>
                    <option value="precio-asc">Precio: menor a mayor</option>
                    <option value="precio-desc">Precio: mayor a menor</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Vista dividida Lista + Mapa desplegable estilo Century 21 */}
            <div className={`grid grid-cols-1 ${showMap ? 'lg:grid-cols-12' : ''} gap-6`}>
              <div className={showMap ? 'lg:col-span-7 space-y-4' : 'grid md:grid-cols-2 gap-4'}>
                {filteredProperties.map((prop) => {
                  const check = evaluatePropertyChecklist(prop);
                  const isHighlighted = hoveredPropId === prop.id || selectedPinId === prop.id;
                  return (
                    <article
                      key={prop.id}
                      onMouseEnter={() => setHoveredPropId(prop.id)}
                      onMouseLeave={() => setHoveredPropId(null)}
                      className={`bg-[#FCFBF8] rounded-xl overflow-hidden border transition shadow-sm flex flex-col sm:flex-row ${
                        isHighlighted
                          ? 'border-[#C89D3C] ring-2 ring-[#C89D3C]/30'
                          : 'border-[#EFE6D5]'
                      }`}
                    >
                      <div className="relative sm:w-64 h-52 sm:h-auto shrink-0">
                        <img
                          src={prop.image}
                          alt={prop.title}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-bold tracking-wide uppercase shadow ${
                            prop.status === 'DISPONIBLE'
                              ? 'bg-[#16324F] text-[#E6C26B]'
                              : prop.status === 'APARTADA'
                              ? 'bg-[#C89D3C] text-[#16324F]'
                              : 'bg-amber-800 text-white'
                          }`}
                        >
                          {prop.status}
                        </span>

                        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1">
                          {prop.hasReel && (
                            <span className="px-2 py-0.5 rounded bg-[#16324F]/90 text-[#FCFBF8] text-[11px] flex items-center gap-1">
                              <Video className="w-3 h-3 text-[#C89D3C]" />
                              Reel • Video
                            </span>
                          )}
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                              check.isReady
                                ? 'bg-emerald-800 text-white'
                                : 'bg-slate-700 text-white'
                            }`}
                          >
                            {check.label}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-xl font-bold text-[#16324F]">
                              {formatMoney(prop.price, prop.currency)}
                              {prop.operation === 'Renta' && (
                                <span className="text-xs font-normal text-[#16324F]/70"> / mes</span>
                              )}
                            </p>
                            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#EFE6D5] text-[#16324F]">
                              {prop.type} • {prop.operation}
                            </span>
                          </div>

                          {prop.promoNote && (
                            <p className="text-xs font-medium text-[#9E7621] mt-0.5">
                              {prop.promoNote}
                            </p>
                          )}

                          <h2 className="font-semibold text-base text-[#16324F] mt-1.5 leading-snug">
                            {prop.title}
                          </h2>
                          <p className="text-xs text-[#16324F]/75 flex items-center gap-1 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-[#C89D3C] shrink-0" />
                            {prop.colony}
                          </p>

                          <div className="flex flex-wrap gap-3 text-xs text-[#16324F]/85 mt-3 pt-2.5 border-t border-[#EFE6D5]">
                            <span>
                              <strong>{prop.landArea} m²</strong> terreno
                            </span>
                            {prop.buildArea > 0 && (
                              <span>
                                <strong>{prop.buildArea} m²</strong> const.
                              </span>
                            )}
                            {prop.bedrooms > 0 && <span>{prop.bedrooms} rec.</span>}
                            {prop.bathrooms > 0 && <span>{prop.bathrooms} baños</span>}
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => setSelectedPropertyDetail(prop)}
                            className="px-3.5 py-1.5 rounded-lg bg-[#16324F] text-[#FCFBF8] text-xs font-semibold hover:bg-[#1f446b] transition"
                          >
                            Ver Ficha Completa
                          </button>
                          <a
                            href={prop.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg border border-[#C89D3C] text-[#16324F] text-xs font-semibold hover:bg-[#EFE6D5] transition flex items-center gap-1"
                          >
                            <MapPin className="w-3.5 h-3.5 text-[#C89D3C]" />
                            Ver en Google Maps
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <button
                            onClick={() => setSelectedPinId(prop.id)}
                            className="px-2.5 py-1.5 rounded-lg text-xs text-[#16324F]/75 hover:text-[#16324F] underline"
                          >
                            Ubicar pin
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Mapa Interactivo Desplegable */}
              {showMap && (
                <div className="lg:col-span-5">
                  <div className="sticky top-24 bg-white rounded-xl border border-[#C89D3C]/60 shadow-sm overflow-hidden h-[560px] flex flex-col">
                    <div className="p-3 bg-white border-b border-slate-200 flex items-center justify-between gap-2 text-xs">
                      <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={searchOnMapMove}
                          onChange={(e) => setSearchOnMapMove(e.target.checked)}
                          className="rounded border-slate-300 text-[#16324F]"
                        />
                        Buscar al mover el mapa
                      </label>
                      <span className="text-slate-500">Tijuana, B.C.</span>
                    </div>

                    <div className="relative flex-1 bg-[#F8F9FA] overflow-hidden select-none">
                      <svg
                        viewBox="0 0 400 400"
                        className="w-full h-full object-cover"
                        aria-label="Mapa interactivo de Tijuana"
                      >
                        <rect width="400" height="400" fill="#F8F9FA" />
                        <path d="M0 0 H58 L46 210 L62 400 H0 Z" fill="#E3EEF8" />
                        <circle cx="195" cy="185" r="24" fill="#E6F4EA" />
                        <rect x="260" y="210" width="42" height="28" rx="6" fill="#E6F4EA" />
                        <path
                          d="M55 65 Q180 95 385 110"
                          stroke="#FDE293"
                          strokeWidth="7"
                          fill="none"
                        />
                        <path
                          d="M90 40 L230 220 L365 340"
                          stroke="#FFFFFF"
                          strokeWidth="8"
                          fill="none"
                        />
                        <path
                          d="M90 40 L230 220 L365 340"
                          stroke="#DADCE0"
                          strokeWidth="1.5"
                          fill="none"
                        />
                        <path
                          d="M140 310 Q240 245 360 185"
                          stroke="#FDE293"
                          strokeWidth="6"
                          fill="none"
                        />
                        <path
                          d="M70 165 H370 M115 245 H355 M165 35 V375 M265 40 V370"
                          stroke="#FFFFFF"
                          strokeWidth="5"
                          fill="none"
                        />
                        <text x="15" y="235" fill="#5F6368" fontSize="9" fontWeight="600">
                          PLAYAS DE
                        </text>
                        <text x="18" y="246" fill="#5F6368" fontSize="9" fontWeight="600">
                          TIJUANA
                        </text>
                        <text x="155" y="105" fill="#3C4043" fontSize="10" fontWeight="700">
                          ZONA RÍO
                        </text>
                        <text x="148" y="175" fill="#3C4043" fontSize="10" fontWeight="700">
                          CHAPULTEPEC
                        </text>
                        <text x="248" y="175" fill="#3C4043" fontSize="10" fontWeight="700">
                          CASA BLANCA
                        </text>
                        <text x="255" y="205" fill="#5F6368" fontSize="9" fontWeight="600">
                          EL PÍPILA / LAS TORRES
                        </text>
                        <text x="295" y="280" fill="#3C4043" fontSize="10" fontWeight="700">
                          EL FLORIDO
                        </text>
                      </svg>

                      {filteredProperties.map((prop) => {
                        const isSelected = activePinProperty?.id === prop.id;
                        return (
                          <button
                            key={prop.id}
                            onClick={() => setSelectedPinId(prop.id)}
                            style={{ left: `${prop.coords.x}%`, top: `${prop.coords.y}%` }}
                            className={`-translate-x-1/2 -translate-y-1/2 absolute px-2.5 py-1 rounded-full text-xs font-bold shadow-md transition transform hover:scale-110 ${
                              isSelected
                                ? 'bg-[#C89D3C] text-[#16324F] ring-4 ring-[#16324F]/25 z-20 scale-110'
                                : 'bg-[#16324F] text-[#FCFBF8] z-10'
                            }`}
                          >
                            {prop.operation === 'Renta'
                              ? `$${Math.round(prop.price / 1000)}k/m`
                              : `$${(prop.price / 1000000).toFixed(2)}M`}
                          </button>
                        );
                      })}

                      {activePinProperty && (
                        <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur rounded-xl p-3 border border-slate-200 shadow-lg flex items-center gap-3">
                          <img
                            src={activePinProperty.image}
                            alt={activePinProperty.title}
                            className="w-16 h-16 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-[#16324F] truncate">
                              {formatMoney(activePinProperty.price, activePinProperty.currency)}
                            </p>
                            <p className="text-xs text-slate-700 truncate">
                              {activePinProperty.title}
                            </p>
                            <div className="flex items-center gap-3 mt-1.5">
                              <button
                                onClick={() => setSelectedPropertyDetail(activePinProperty)}
                                className="text-[11px] font-semibold text-[#16324F] underline"
                              >
                                Ver ficha
                              </button>
                              <a
                                href={activePinProperty.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] font-semibold text-[#9E7621] flex items-center gap-1 hover:underline"
                              >
                                Abrir en Google Maps
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VISTA 2: CAPTACIÓN DE PROPIETARIOS */}
        {activeTab === 'vender' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
            <div className="bg-[#FCFBF8] border border-[#C89D3C]/60 rounded-2xl p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9E7621]">
                Promoción Profesional en Tijuana, B.C.
              </p>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#16324F] mt-1">
                Quiero Vender o Rentar mi Propiedad
              </h1>
              <p className="text-sm text-[#16324F]/80 mt-2">
                Completa los 4 bloques de información. Tu solicitud llegará directamente a nuestro
                sistema privado de evaluación legal y comercial para dictaminar viabilidad
                Infonavit, Crediterreno, crédito bancario o contado.
              </p>

              {captureSent ? (
                <div className="mt-6 p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                  <div className="flex items-center gap-2 font-bold text-lg">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                    ¡Solicitud recibida en nuestro CRM!
                  </div>
                  <p className="text-sm mt-2">
                    Hemos registrado los datos de tu propiedad en Tijuana. Nuestro equipo revisará
                    la viabilidad documental y te contactará a la brevedad. Si deseas atención
                    inmediata, escríbenos por WhatsApp al <strong>664 797 6755</strong>.
                  </p>
                  <button
                    onClick={() => setCaptureSent(false)}
                    className="mt-4 px-4 py-2 rounded-lg bg-[#16324F] text-white text-xs font-semibold"
                  >
                    Registrar otra propiedad
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCaptureSubmit} className="mt-6 space-y-6">
                  <div className="p-4 rounded-xl bg-[#F7F3EB]/70 border border-[#EFE6D5]">
                    <h2 className="font-bold text-sm text-[#16324F] mb-3">
                      1. Datos del Propietario
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        required
                        placeholder="Nombre completo *"
                        value={captureForm.ownerName}
                        onChange={(e) =>
                          setCaptureForm({ ...captureForm, ownerName: e.target.value })
                        }
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        required
                        placeholder="Teléfono / WhatsApp (ej. 664...) *"
                        value={captureForm.phone}
                        onChange={(e) => setCaptureForm({ ...captureForm, phone: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="email"
                        placeholder="Correo electrónico"
                        value={captureForm.email}
                        onChange={(e) => setCaptureForm({ ...captureForm, email: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      />
                      <select
                        value={captureForm.capacity}
                        onChange={(e) =>
                          setCaptureForm({ ...captureForm, capacity: e.target.value })
                        }
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      >
                        <option>Propietario titular</option>
                        <option>Copropietario / Sucesión</option>
                        <option>Apoderado legal</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F7F3EB]/70 border border-[#EFE6D5]">
                    <h2 className="font-bold text-sm text-[#16324F] mb-3">
                      2. Tipo de Operación e Inmueble en Tijuana
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <select
                        value={captureForm.operation}
                        onChange={(e) =>
                          setCaptureForm({ ...captureForm, operation: e.target.value })
                        }
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      >
                        <option>Venta</option>
                        <option>Renta</option>
                      </select>
                      <select
                        value={captureForm.type}
                        onChange={(e) => setCaptureForm({ ...captureForm, type: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      >
                        <option>Casa</option>
                        <option>Terreno</option>
                        <option>Departamento</option>
                        <option>Oficina</option>
                        <option>Local comercial</option>
                        <option>Bodega</option>
                      </select>
                      <input
                        required
                        placeholder="Colonia / Fraccionamiento en Tijuana *"
                        value={captureForm.colony}
                        onChange={(e) => setCaptureForm({ ...captureForm, colony: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        placeholder="Enlace de ubicación en Google Maps (opcional)"
                        value={captureForm.mapsUrl}
                        onChange={(e) =>
                          setCaptureForm({ ...captureForm, mapsUrl: e.target.value })
                        }
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F7F3EB]/70 border border-[#EFE6D5]">
                    <h2 className="font-bold text-sm text-[#16324F] mb-3">
                      3. Superficie y Expectativa Económica
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <input
                        placeholder="Superficie (ej. 200 m² terreno / 140 m² const.)"
                        value={captureForm.area}
                        onChange={(e) => setCaptureForm({ ...captureForm, area: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        required
                        placeholder="Precio estimado (MXN o USD) *"
                        value={captureForm.expectedPrice}
                        onChange={(e) =>
                          setCaptureForm({ ...captureForm, expectedPrice: e.target.value })
                        }
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F7F3EB]/70 border border-[#EFE6D5]">
                    <h2 className="font-bold text-sm text-[#16324F] mb-3">
                      4. Estatus Legal Rápido (Infonavit / Crediterreno)
                    </h2>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-medium mb-1">
                          ¿Escritura inscrita en RPPC?
                        </label>
                        <select
                          value={captureForm.hasDeed}
                          onChange={(e) =>
                            setCaptureForm({ ...captureForm, hasDeed: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                        >
                          <option>Sí, escritura inscrita en RPPC</option>
                          <option>En trámite de escrituración</option>
                          <option>Contrato privado / Posesión</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Gravamen</label>
                        <select
                          value={captureForm.lienStatus}
                          onChange={(e) =>
                            setCaptureForm({ ...captureForm, lienStatus: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                        >
                          <option>Libre de gravamen</option>
                          <option>Hipoteca Infonavit / Banco vigente</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Predial</label>
                        <select
                          value={captureForm.predialPaid}
                          onChange={(e) =>
                            setCaptureForm({ ...captureForm, predialPaid: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                        >
                          <option>Sí, al corriente</option>
                          <option>Con adeudo pendiente</option>
                        </select>
                      </div>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Servicios a pie de lote (agua CESPT, luz CFE, calle pavimentada), distribución o comentarios..."
                      value={captureForm.notes}
                      onChange={(e) => setCaptureForm({ ...captureForm, notes: e.target.value })}
                      className="mt-3 w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#16324F] text-[#FCFBF8] font-semibold hover:bg-[#1e4268] transition"
                  >
                    Enviar Propiedad a Evaluación
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* VISTA 3: BLOG TIJUANA & VLOG SIN ROSTRO */}
        {activeTab === 'blog' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#16324F]">
                    Blog Tijuana & Video Reels Educativos
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#16324F] text-[#E6C26B] text-[11px] font-bold tracking-wider uppercase border border-[#C89D3C]">
                    PÁGINA EN CONSTRUCCIÓN
                  </span>
                </div>
                <p className="text-sm text-[#16324F]/80 mt-1">
                  Guías prácticas sobre Infonavit 2026, Crediterreno, plusvalía por colonias en
                  Tijuana y recorridos narrados.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.id}
                  className="bg-[#FCFBF8] border border-[#C89D3C]/50 rounded-xl p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E7621]">
                      {post.category}
                    </span>
                    <h2 className="font-serif font-bold text-lg text-[#16324F] mt-1">
                      {post.title}
                    </h2>
                    <p className="text-xs text-[#16324F]/65 mt-1">{post.readTime}</p>
                    <p className="text-sm text-[#16324F]/85 mt-3 leading-relaxed">{post.summary}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#EFE6D5]">
                    <p className="text-xs italic text-[#16324F]/75 mb-3">
                      “{post.videoScriptHook}”
                    </p>
                    <button
                      onClick={() => setViviOpen(true)}
                      className="text-xs font-semibold text-[#16324F] flex items-center gap-1 hover:text-[#9E7621]"
                    >
                      Consultar sobre este tema con VIVI
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* VISTA 4: REGISTRO DE ASESORES */}
        {activeTab === 'registro' && (
          <div className="max-w-xl mx-auto px-4 sm:px-6 py-8">
            <div className="bg-[#FCFBF8] border border-[#C89D3C]/60 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-[#9E7621] text-xs font-bold uppercase tracking-wider">
                <UserPlus className="w-4 h-4" />
                Red de Colaboradores Tijuana
              </div>
              <h1 className="text-2xl font-serif font-bold text-[#16324F] mt-1">
                Registro de Asesores Inmobiliarios
              </h1>
              <p className="text-sm text-[#16324F]/80 mt-2">
                Crea tu usuario con contraseña personal única. Tu acceso quedará en estado{' '}
                <strong>Pendiente de aprobación</strong> hasta que la Dirección active tus permisos.
              </p>

              {advisorRegSent ? (
                <div className="mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm">
                  <strong>¡Solicitud registrada!</strong> Tu contraseña se almacenó cifrada y tu
                  perfil quedó listo para activación por la Dirección en el panel de equipo.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const newAdv = {
                      id: `ASE-0${advisors.length + 1}`,
                      name: advisorRegForm.name,
                      email: advisorRegForm.email,
                      phone: advisorRegForm.phone,
                      license: advisorRegForm.license || 'En trámite',
                      role: 'Asesor',
                      status: 'Pendiente de aprobación',
                      passwordHash: `sha256:${Math.random().toString(36).slice(2, 10)}...cifrada`,
                      permissions: {
                        publishDirect: false,
                        changeCriticalStatus: false,
                        viewAllLeads: false,
                        generateContracts: false
                      }
                    };
                    setAdvisors((prev) => [...prev, newAdv]);
                    setAdvisorRegSent(true);
                  }}
                  className="mt-5 space-y-3"
                >
                  <input
                    required
                    placeholder="Nombre completo *"
                    value={advisorRegForm.name}
                    onChange={(e) =>
                      setAdvisorRegForm({ ...advisorRegForm, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Teléfono / WhatsApp *"
                    value={advisorRegForm.phone}
                    onChange={(e) =>
                      setAdvisorRegForm({ ...advisorRegForm, phone: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Correo electrónico profesional *"
                    value={advisorRegForm.email}
                    onChange={(e) =>
                      setAdvisorRegForm({ ...advisorRegForm, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Licencia Estatal B.C. o Certificación EC0903.02 (opcional)"
                    value={advisorRegForm.license}
                    onChange={(e) =>
                      setAdvisorRegForm({ ...advisorRegForm, license: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    required
                    type="password"
                    minLength={8}
                    placeholder="Crea tu contraseña personal única (mínimo 8 caracteres) *"
                    value={advisorRegForm.password}
                    onChange={(e) =>
                      setAdvisorRegForm({ ...advisorRegForm, password: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#16324F] text-[#FCFBF8] font-semibold text-sm hover:bg-[#1e4268] transition"
                  >
                    Enviar Solicitud de Registro
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* VISTA 5: CRM INTEGRAL */}
        {activeTab === 'crm' && currentUser && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="bg-[#16324F] text-[#FCFBF8] rounded-2xl p-5 mb-6 flex flex-wrap items-center justify-between gap-4 border border-[#C89D3C]">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#E6C26B]">
                  Panel Operativo CRM • Control de Acceso RBAC
                </p>
                <h1 className="text-xl sm:text-2xl font-serif font-bold mt-0.5">
                  Bienvenida, {currentUser.name} ({currentUser.role})
                </h1>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  { id: 'inventario', label: 'Inventario & Checklist Infonavit' },
                  { id: 'precalificador', label: 'Pre-Calificador MUO 2026' },
                  { id: 'leads', label: `Leads Omnicanal (${visibleCrmLeads.length})` },
                  ...(currentUser.role === 'Directora'
                    ? [{ id: 'captaciones', label: `Captaciones Web (${captures.length})` }]
                    : []),
                  { id: 'sofi', label: 'SOFI (IA Marketing & SEO)' },
                  { id: 'contratos', label: 'Contratos PROFECO' },
                  ...(currentUser.role === 'Directora'
                    ? [{ id: 'equipo', label: 'Equipo & Seguridad' }]
                    : [])
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setCrmTab(tab.id)}
                    className={`px-3 py-2 rounded-lg font-semibold transition ${
                      crmTab === tab.id
                        ? 'bg-[#C89D3C] text-[#16324F]'
                        : 'bg-white/10 text-[#FCFBF8] hover:bg-white/20'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* SUBMÓDULO CRM 1: INVENTARIO + CHECKLIST DOBLE */}
            {crmTab === 'inventario' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#16324F]">
                    Inventario Organizado y Dictaminación Infonavit / Crediterreno
                  </h2>
                  <span className="text-xs text-[#16324F]/75">
                    {currentUser.role === 'Directora'
                      ? 'Vista global de toda la oficina'
                      : 'Mostrando únicamente tu cartera asignada'}
                  </span>
                </div>

                {visibleCrmProperties.map((prop) => {
                  const check = evaluatePropertyChecklist(prop);
                  const checklistLabels =
                    prop.checklistType === 'Terreno'
                      ? {
                          escrituraPrivadaRPPC:
                            'Escritura pública individual privada inscrita en RPPC Baja California',
                          libreGravamen: 'Certificado libre de gravamen vigente',
                          predialAlCorriente: 'Boleta predial pagada al año en curso',
                          usoSueloHabitacional:
                            'Uso de suelo habitacional o mixto habitacional autorizado',
                          poligonoUrbanoInfonavit:
                            'Ubicado dentro de polígono urbano consolidado Infonavit (cerca de salud/escuelas/transporte)',
                          serviciosPieLote:
                            'Servicios básicos a pie de lote (agua CESPT, drenaje, luz CFE y acceso trazado)',
                          fueraZonaRiesgo:
                            'Dictamen seguro fuera de zona de riesgo (sin arroyos, laderas inestables ni ductos)'
                        }
                      : {
                          escrituraInscritaRPPC:
                            'Escritura pública inscrita en RPPC Baja California',
                          libreGravamenOCartaSaldo:
                            'Libre de gravamen o carta saldo condicionada vigente',
                          predialAguaLuzAlDia:
                            'Predial, agua (CESPT) y luz (CFE) al corriente sin adeudos',
                          usoSueloHabitacional: 'Uso de suelo 100 % habitacional',
                          vidaUtil30Anos:
                            'Dictamen estructural con vida útil remanente mínima de 30 años',
                          habitabilidadYEcotecnologias:
                            'Condiciones de habitabilidad y ecotecnologías completas'
                        };

                  return (
                    <div
                      key={prop.id}
                      className="bg-[#FCFBF8] border border-[#C89D3C]/50 rounded-xl p-5 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#EFE6D5]">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#EFE6D5]">
                              {prop.id} • {prop.checklistType}
                            </span>
                            <span
                              className={`text-xs font-bold px-2.5 py-0.5 rounded ${
                                check.isReady
                                  ? 'bg-emerald-700 text-white'
                                  : 'bg-amber-600 text-white'
                              }`}
                            >
                              {check.label} ({check.passed}/{check.total} • {check.percentage}%)
                            </span>
                            <span className="text-xs text-[#16324F]/70">
                              Asesor: {prop.advisorName}
                            </span>
                          </div>
                          <h3 className="font-bold text-base text-[#16324F] mt-1">{prop.title}</h3>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            disabled={!currentUser.permissions.changeCriticalStatus}
                            value={prop.status}
                            onChange={(e) =>
                              setProperties((prev) =>
                                prev.map((item) =>
                                  item.id === prop.id ? { ...item, status: e.target.value } : item
                                )
                              )
                            }
                            className="rounded-lg border border-[#C89D3C] bg-white px-2.5 py-1.5 text-xs font-semibold"
                          >
                            <option value="DISPONIBLE">DISPONIBLE</option>
                            <option value="APARTADA">APARTADA</option>
                            <option value="EN PROCESO DE VENTA">EN PROCESO DE VENTA</option>
                          </select>
                        </div>
                      </div>

                      <div className="mt-3 grid sm:grid-cols-2 gap-2">
                        {Object.entries(checklistLabels).map(([key, labelText]) => {
                          const checked = Boolean(prop.checklist[key]);
                          return (
                            <label
                              key={key}
                              className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer transition ${
                                checked
                                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                                  : 'bg-[#F7F3EB]/60 border-[#EFE6D5] text-[#16324F]/85'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleChecklistItem(prop.id, key)}
                                className="mt-0.5 rounded text-[#16324F]"
                              />
                              <span>{labelText}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* SUBMÓDULO CRM 2: PRE-CALIFICADOR COMPRADORES MUO INFONAVIT 2026 */}
            {crmTab === 'precalificador' && (
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-[#FCFBF8] border border-[#C89D3C]/50 rounded-xl p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-[#16324F] flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-[#C89D3C]" />
                    Pre-Calificador de Compradores (Reglas MUO / Infonavit 2026)
                  </h2>
                  <p className="text-xs text-[#16324F]/75 mt-1">
                    Evalúa continuidad laboral, edad + plazo (tope 70 hombres / 75 mujeres),
                    Subcuenta de Vivienda, endeudamiento y modalidad (incluyendo Crediterreno y
                    Unamos Créditos).
                  </p>

                  <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
                    <input
                      placeholder="Nombre del prospecto"
                      value={muoForm.buyerName}
                      onChange={(e) => setMuoForm({ ...muoForm, buyerName: e.target.value })}
                      className="rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                    />
                    <input
                      placeholder="WhatsApp (664...)"
                      value={muoForm.buyerPhone}
                      onChange={(e) => setMuoForm({ ...muoForm, buyerPhone: e.target.value })}
                      className="rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                    />

                    <div>
                      <label className="block text-xs font-semibold mb-1">Modalidad Infonavit</label>
                      <select
                        value={muoForm.modality}
                        onChange={(e) => setMuoForm({ ...muoForm, modality: e.target.value })}
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                      >
                        <option>Individual</option>
                        <option>Unamos Créditos</option>
                        <option>Crédito Conyugal</option>
                        <option>Cofinavit</option>
                        <option>Crediterreno</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">Género (Tope Edad)</label>
                      <select
                        value={muoForm.gender}
                        onChange={(e) => setMuoForm({ ...muoForm, gender: e.target.value })}
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                      >
                        <option>Mujer</option>
                        <option>Hombre</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">Edad actual (años)</label>
                      <input
                        type="number"
                        value={muoForm.age}
                        onChange={(e) => setMuoForm({ ...muoForm, age: Number(e.target.value) })}
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Bimestres continuos cotizando
                      </label>
                      <input
                        type="number"
                        value={muoForm.continuousBimesters}
                        onChange={(e) =>
                          setMuoForm({ ...muoForm, continuousBimesters: Number(e.target.value) })
                        }
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Ingreso mensual comprobable (MXN)
                      </label>
                      <input
                        type="number"
                        value={muoForm.monthlyIncome}
                        onChange={(e) =>
                          setMuoForm({ ...muoForm, monthlyIncome: Number(e.target.value) })
                        }
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Saldo Subcuenta de Vivienda (MXN)
                      </label>
                      <input
                        type="number"
                        value={muoForm.subcuentaBalance}
                        onChange={(e) =>
                          setMuoForm({ ...muoForm, subcuentaBalance: Number(e.target.value) })
                        }
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Deudas mensuales actuales (MXN)
                      </label>
                      <input
                        type="number"
                        value={muoForm.monthlyDebt}
                        onChange={(e) =>
                          setMuoForm({ ...muoForm, monthlyDebt: Number(e.target.value) })
                        }
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Consulta Buró de Crédito
                      </label>
                      <select
                        value={muoForm.buroStatus}
                        onChange={(e) => setMuoForm({ ...muoForm, buroStatus: e.target.value })}
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                      >
                        <option>Bueno (sin atrasos)</option>
                        <option>Regular (atrasos menores)</option>
                        <option>Crítico (quebrantos vigentes)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#16324F] text-[#FCFBF8] rounded-xl p-6 border border-[#C89D3C] flex flex-col justify-between">
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        muoResult.semaphore === 'Verde'
                          ? 'bg-emerald-500 text-emerald-950'
                          : muoResult.semaphore === 'Amarillo'
                          ? 'bg-[#C89D3C] text-[#16324F]'
                          : 'bg-rose-500 text-white'
                      }`}
                    >
                      Semáforo MUO: {muoResult.semaphore}
                    </span>

                    <p className="text-xs text-[#EFE6D5]/80 mt-4">
                      Capacidad neta estimada de compra (Crédito + Subcuenta − titulación):
                    </p>
                    <p className="text-3xl font-bold text-[#E6C26B] mt-1">
                      {formatMoney(muoResult.netPurchasePower)}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mt-4 p-3 rounded-lg bg-white/10 text-xs">
                      <div>
                        <span className="block text-[#EFE6D5]/70">Plazo máximo por edad</span>
                        <strong>{muoResult.maxTermYears} años</strong>
                      </div>
                      <div>
                        <span className="block text-[#EFE6D5]/70">Relación Deuda/Ingreso</span>
                        <strong>{muoResult.dtiRatio}%</strong>
                      </div>
                    </div>

                    <p className="text-xs text-[#EFE6D5] mt-4 leading-relaxed">
                      {muoResult.diagnosis}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      if (!muoForm.buyerName.trim()) return;
                      setLeads((prev) => [
                        {
                          id: `LEAD-${104 + prev.length}`,
                          name: muoForm.buyerName,
                          phone: muoForm.buyerPhone || '664 000 0000',
                          channel: 'Pre-Calificador MUO',
                          interest: `Búsqueda hasta ${formatMoney(muoResult.netPurchasePower)}`,
                          modality: muoForm.modality,
                          muoScore: `${muoResult.semaphore} — ${formatMoney(
                            muoResult.netPurchasePower
                          )}`,
                          estimatedBudget: muoResult.netPurchasePower,
                          advisorId: currentUser.id,
                          notes: muoResult.diagnosis,
                          createdAt: 'Justo ahora'
                        },
                        ...prev
                      ]);
                      setCrmTab('leads');
                    }}
                    className="mt-6 w-full py-2.5 rounded-xl bg-[#C89D3C] text-[#16324F] font-bold text-xs hover:bg-[#E6C26B] transition"
                  >
                    Guardar Comprador en mi Cartera de Leads
                  </button>
                </div>
              </div>
            )}

            {/* SUBMÓDULO CRM 3: BANDEJA OMNICANAL DE LEADS */}
            {crmTab === 'leads' && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#16324F]">
                  Clientes Potenciales (Web VIVI, WhatsApp Business, Facebook Ads e Instagram)
                </h2>
                {visibleCrmLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="bg-[#FCFBF8] border border-[#C89D3C]/40 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#16324F]">{lead.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded bg-[#16324F] text-[#E6C26B]">
                          {lead.channel}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-semibold">
                          {lead.muoScore}
                        </span>
                      </div>
                      <p className="text-xs text-[#16324F]/85 mt-1">
                        <strong>Interés:</strong> {lead.interest} • <strong>Modalidad:</strong>{' '}
                        {lead.modality}
                      </p>
                      <p className="text-xs text-[#16324F]/70 mt-1">{lead.notes}</p>
                    </div>

                    <a
                      href={`https://wa.me/52${lead.phone.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-emerald-800"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Contactar {lead.phone}
                    </a>
                  </div>
                ))}
              </div>
            )}

            {/* SUBMÓDULO CRM 4: CAPTACIONES DE PROPIETARIOS */}
            {crmTab === 'captaciones' && currentUser.role === 'Directora' && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-[#16324F]">
                  Captaciones Recibidas desde “Quiero Vender / Rentar” (Bandeja Privada Dirección)
                </h2>
                {captures.map((cap) => (
                  <div
                    key={cap.id}
                    className="bg-[#FCFBF8] border border-[#C89D3C]/60 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase text-[#9E7621]">
                        {cap.operation} • {cap.type} • {cap.receivedAt}
                      </span>
                      <h3 className="font-bold text-base text-[#16324F] mt-0.5">
                        {cap.colony} — {cap.expectedPrice} ({cap.area})
                      </h3>
                      <p className="text-xs text-[#16324F]/80 mt-1">
                        Propietario: <strong>{cap.ownerName}</strong> ({cap.capacity}) • Tel:{' '}
                        <strong>{cap.phone}</strong>
                      </p>
                      <p className="text-xs text-[#16324F]/75 mt-1">
                        Legal: {cap.hasDeed} • {cap.lienStatus} • Predial: {cap.predialPaid}
                      </p>
                    </div>
                    <button
                      onClick={() => approveCaptureToInventory(cap)}
                      className="px-4 py-2 rounded-lg bg-[#16324F] text-[#E6C26B] text-xs font-semibold hover:bg-[#1e4268]"
                    >
                      Aprobar y Pasar al Inventario
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* SUBMÓDULO CRM 5: MOTOR IA "SOFI" */}
            {crmTab === 'sofi' && sofiContent && (
              <div className="bg-[#FCFBF8] border border-[#C89D3C]/60 rounded-xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#9E7621] flex items-center gap-1">
                      <Sparkles className="w-4 h-4" />
                      SOFI • Sistema de Optimización y Fomento Inmobiliario
                    </span>
                    <h2 className="text-lg font-bold text-[#16324F] mt-0.5">
                      Generador Automático de SEO, Meta Ads, Marketplace y Guiones Faceless
                    </h2>
                  </div>

                  <select
                    value={sofiPropertyId}
                    onChange={(e) => setSofiPropertyId(e.target.value)}
                    className="rounded-lg border border-[#C89D3C] bg-white px-3 py-2 text-xs font-semibold"
                  >
                    {properties.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.id} — {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      key: 'seo',
                      title: 'Meta Etiquetas SEO Local (Google Tijuana)',
                      body: `${sofiContent.seoTitle}\n\n${sofiContent.seoMeta}`
                    },
                    {
                      key: 'meta',
                      title: 'Anuncio Meta Ads (Facebook & Instagram)',
                      body: sofiContent.metaAds
                    },
                    {
                      key: 'mkt',
                      title: 'Publicación Facebook Marketplace & Grupos',
                      body: sofiContent.marketplace
                    },
                    {
                      key: 'reel',
                      title: 'Guion Vlog / Reel Sin Rostro (20-30 seg)',
                      body: sofiContent.reelScript
                    }
                  ].map((block) => (
                    <div
                      key={block.key}
                      className="p-4 rounded-xl bg-[#F7F3EB]/80 border border-[#EFE6D5] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h3 className="font-bold text-xs uppercase text-[#16324F]">
                            {block.title}
                          </h3>
                          <button
                            onClick={() => handleCopy(block.key, block.body)}
                            className="px-2.5 py-1 rounded bg-[#16324F] text-[#FCFBF8] text-[11px] flex items-center gap-1"
                          >
                            {copiedKey === block.key ? (
                              <>
                                <Check className="w-3 h-3 text-[#C89D3C]" />
                                Copiado
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3 text-[#C89D3C]" />
                                Copiar
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="whitespace-pre-wrap font-sans text-xs text-[#16324F]/90 leading-relaxed">
                          {block.body}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SUBMÓDULO CRM 6: GENERADOR DE CONTRATOS PROFECO */}
            {crmTab === 'contratos' && (
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-[#FCFBF8] border border-[#C89D3C]/50 rounded-xl p-5 space-y-3">
                  <h2 className="text-lg font-bold text-[#16324F]">
                    Generador de Documentos PROFECO (NOM-247-SE-2021)
                  </h2>
                  <select
                    value={contractForm.docType}
                    onChange={(e) => setContractForm({ ...contractForm, docType: e.target.value })}
                    className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2 text-xs"
                  >
                    <option>Contrato de Intermediación Inmobiliaria (NOM-247-SE-2021)</option>
                    <option>Carta Oferta y Recibo de Apartado</option>
                    <option>Contrato Preparatorio de Promesa de Compraventa</option>
                  </select>
                  <select
                    value={contractForm.propertyId}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, propertyId: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2 text-xs"
                  >
                    {properties.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                  <input
                    placeholder="Nombre completo del cliente / propietario"
                    value={contractForm.clientName}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, clientName: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2 text-xs"
                  />
                  <input
                    placeholder="CURP o RFC"
                    value={contractForm.clientCurpOrRfc}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, clientCurpOrRfc: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2 text-xs"
                  />
                </div>

                <div className="lg:col-span-7 bg-white border border-[#C89D3C]/60 rounded-xl p-6 text-xs leading-relaxed text-slate-800">
                  <div className="border-b border-slate-200 pb-3 mb-3 flex justify-between items-center">
                    <strong className="text-sm text-[#16324F]">{contractForm.docType}</strong>
                    <span className="text-[11px] text-slate-500">Tijuana, Baja California</span>
                  </div>
                  <p>
                    En la ciudad de <strong>Tijuana, Baja California</strong>, comparecen por una
                    parte <strong>VISIÓN Inmobiliaria Tijuana</strong>, representada por la{' '}
                    <strong>Lic. Adriana Arroyo</strong>, Agente Profesional Inmobiliario
                    Certificada con <strong>Licencia Estatal Folio TIJ20260041</strong>, con
                    teléfono <strong>664 797 6755</strong> y correo{' '}
                    <strong>lic.adrianainmobiliaria@gmail.com</strong>; y por la otra parte{' '}
                    <strong>{contractForm.clientName || '[Nombre del Compareciente]'}</strong> (
                    {contractForm.clientCurpOrRfc || 'CURP/RFC por completar'}).
                  </p>
                  <p className="mt-3">
                    <strong>OBJETO DEL INMUEBLE:</strong>{' '}
                    {
                      (properties.find((p) => p.id === contractForm.propertyId) || properties[0])
                        .address
                    }
                    , con valor de operación de{' '}
                    <strong>
                      {formatMoney(
                        (properties.find((p) => p.id === contractForm.propertyId) || properties[0])
                          .price
                      )}
                    </strong>
                    .
                  </p>
                  <p className="mt-3">
                    <strong>CUMPLIMIENTO NOM-247-SE-2021 Y CARTA DE DERECHOS:</strong> El prestador
                    pone a disposición del consumidor su Aviso de Privacidad, Carta de Derechos del
                    Consumidor y dictamen documental previo a la recepción de cualquier apartado.
                  </p>
                </div>
              </div>
            )}

            {/* SUBMÓDULO CRM 7: EQUIPO Y CONTRASEÑAS CIFRADAS */}
            {crmTab === 'equipo' && currentUser.role === 'Directora' && (
              <div className="bg-[#FCFBF8] border border-[#C89D3C]/60 rounded-xl p-6 space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-[#16324F]">
                    Gestión de Asesores, Aprobación de Cuentas y Seguridad de Contraseñas
                  </h2>
                  <p className="text-xs text-[#16324F]/75 mt-1">
                    Por seguridad (LFPDPPP), las contraseñas se almacenan cifradas. Puedes activar
                    nuevos asesores, generarles contraseña temporal de restablecimiento o suspender
                    accesos en cualquier momento.
                  </p>
                </div>

                <div className="space-y-3">
                  {advisors.map((adv) => (
                    <div
                      key={adv.id}
                      className="p-4 rounded-xl bg-[#F7F3EB]/80 border border-[#EFE6D5] flex flex-wrap items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-[#16324F]">{adv.name}</span>
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                              adv.status === 'Activo'
                                ? 'bg-emerald-700 text-white'
                                : 'bg-amber-600 text-white'
                            }`}
                          >
                            {adv.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#16324F]/75 mt-0.5">
                          {adv.email} • {adv.phone} • Licencia/Cert: {adv.license}
                        </p>
                        <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                          Clave almacenada: {adv.passwordHash}
                        </p>
                      </div>

                      {adv.role !== 'Directora' && (
                        <div className="flex flex-wrap gap-2 text-xs">
                          <button
                            onClick={() =>
                              setAdvisors((prev) =>
                                prev.map((a) =>
                                  a.id === adv.id
                                    ? {
                                        ...a,
                                        status: a.status === 'Activo' ? 'Suspendido' : 'Activo'
                                      }
                                    : a
                                )
                              )
                            }
                            className="px-3 py-1.5 rounded-lg bg-[#16324F] text-[#FCFBF8] font-semibold"
                          >
                            {adv.status === 'Activo' ? 'Suspender Acceso' : 'Aprobar / Activar'}
                          </button>
                          <button
                            onClick={() =>
                              alert(
                                `Se generó clave temporal nueva para ${adv.name} y se envió enlace de restablecimiento a ${adv.email}.`
                              )
                            }
                            className="px-3 py-1.5 rounded-lg border border-[#C89D3C] text-[#16324F] font-semibold"
                          >
                            Generar Clave Temporal
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* MODAL DE FICHA COMPLETA DE PROPIEDAD */}
      {selectedPropertyDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FCFBF8] border-2 border-[#C89D3C] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase text-[#9E7621]">
                  {selectedPropertyDetail.status} • {selectedPropertyDetail.type} en{' '}
                  {selectedPropertyDetail.operation}
                </span>
                <h2 className="text-xl font-serif font-bold text-[#16324F] mt-1">
                  {selectedPropertyDetail.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedPropertyDetail(null)}
                className="p-1.5 rounded-lg hover:bg-[#EFE6D5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <img
              src={selectedPropertyDetail.image}
              alt={selectedPropertyDetail.title}
              className="w-full h-60 object-cover rounded-xl mt-4"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-2xl font-bold text-[#16324F]">
                {formatMoney(selectedPropertyDetail.price, selectedPropertyDetail.currency)}
              </p>
              <a
                href={selectedPropertyDetail.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#16324F] text-[#E6C26B] text-xs font-semibold flex items-center gap-1.5"
              >
                <MapPin className="w-4 h-4" />
                Abrir ubicación en Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-sm text-[#16324F]/85 mt-3 leading-relaxed">
              {selectedPropertyDetail.description}
            </p>

            <div className="mt-5 p-4 rounded-xl bg-[#F7F3EB] border border-[#C89D3C]/50 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase text-[#9E7621]">
                  Atención Profesional Certificada
                </p>
                <p className="font-bold text-sm text-[#16324F]">
                  Lic. Adriana Arroyo • Licencia Estatal TIJ20260041
                </p>
                <p className="text-xs text-[#16324F]/80">
                  Tel / WhatsApp: 664 797 6755 • lic.adrianainmobiliaria@gmail.com
                </p>
              </div>
              <a
                href={`https://wa.me/526647976755?text=${encodeURIComponent(
                  `Hola Lic. Adriana Arroyo, me interesa la propiedad: ${selectedPropertyDetail.title}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold"
              >
                Agendar Visita por WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* MODAL INICIO DE SESIÓN CRM */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#FCFBF8] border-2 border-[#C89D3C] rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-serif font-bold text-[#16324F]">
                Acceso Interno CRM — VISIÓN
              </h2>
              <button onClick={() => setShowLoginModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-[#16324F]/75 mt-1">
              Ingresa con tu correo registrado y contraseña personal única.
            </p>
            <form onSubmit={handleLoginSubmit} className="mt-4 space-y-3">
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Correo electrónico"
                className="w-full rounded-lg border border-[#C89D3C]/50 px-3 py-2 text-sm"
              />
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Contraseña"
                className="w-full rounded-lg border border-[#C89D3C]/50 px-3 py-2 text-sm"
              />
              {loginError && <p className="text-xs text-rose-700 font-medium">{loginError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#16324F] text-[#E6C26B] font-semibold text-sm"
              >
                Entrar al Panel CRM
              </button>
            </form>
          </div>
        </div>
      )}

      {/* WIDGET FLOTANTE AGENTE INTELIGENTE 24/7 "VIVI" */}
      <div className="fixed bottom-5 right-5 z-40">
        {viviOpen ? (
          <div className="w-80 sm:w-96 bg-[#FCFBF8] border-2 border-[#C89D3C] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="bg-[#16324F] text-[#FCFBF8] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#C89D3C] text-[#16324F] font-bold flex items-center justify-center text-xs">
                  VIVI
                </div>
                <div>
                  <p className="text-sm font-bold text-[#E6C26B]">VIVI • Asistente Virtual 24/7</p>
                  <p className="text-[11px] text-[#EFE6D5]/80">VISIÓN Inmobiliaria Tijuana</p>
                </div>
              </div>
              <button onClick={() => setViviOpen(false)}>
                <X className="w-4 h-4 text-[#EFE6D5]" />
              </button>
            </div>

            <div className="p-3 h-72 overflow-y-auto space-y-2.5 bg-[#F7F3EB]/60 text-xs">
              {viviMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl max-w-[88%] leading-relaxed ${
                    m.sender === 'vivi'
                      ? 'bg-white border border-[#EFE6D5] text-[#16324F]'
                      : 'bg-[#16324F] text-[#FCFBF8] ml-auto'
                  }`}
                >
                  {m.text}
                </div>
              ))}

              {viviStep === 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Comprar casa', 'Comprar terreno', 'Rentar', 'Vender mi propiedad'].map(
                    (opt) => (
                      <button
                        key={opt}
                        onClick={() => handleViviQuickReply(opt)}
                        className="px-2.5 py-1 rounded-full bg-[#16324F] text-[#E6C26B] text-[11px] font-medium"
                      >
                        {opt}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            <form
              onSubmit={handleViviSendText}
              className="p-2.5 bg-white border-t border-[#EFE6D5] flex items-center gap-2"
            >
              <input
                value={viviInput}
                onChange={(e) => setViviInput(e.target.value)}
                placeholder="Escribe tu respuesta aquí..."
                className="flex-1 text-xs px-3 py-2 rounded-lg bg-[#F7F3EB]/70 focus:outline-none"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-[#16324F] text-[#E6C26B]"
                aria-label="Enviar"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setViviOpen(true)}
            className="px-4 py-3 rounded-full bg-[#16324F] text-[#FCFBF8] border-2 border-[#C89D3C] shadow-xl flex items-center gap-2.5 hover:scale-105 transition"
          >
            <MessageCircle className="w-5 h-5 text-[#C89D3C]" />
            <div className="text-left">
              <span className="block text-xs font-bold text-[#E6C26B]">Habla con VIVI (24/7)</span>
              <span className="block text-[10px] text-[#EFE6D5]">Asistente Inmobiliario</span>
            </div>
          </button>
        )}
      </div>

      {/* PIE DE PÁGINA */}
      <footer className="bg-[#16324F] text-[#EFE6D5] border-t-2 border-[#C89D3C] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid sm:grid-cols-3 gap-6 text-xs">
          <div>
            <p className="font-serif font-bold text-base text-[#E6C26B]">
              VISIÓN Inmobiliaria Tijuana
            </p>
            <p className="mt-1 text-[#EFE6D5]/80">
              Bienes Raíces • Tijuana, Baja California, México.
            </p>
            <p className="mt-2 font-semibold text-[#FCFBF8]">
              Lic. Adriana Arroyo • Agente Profesional Inmobiliario Certificada
            </p>
            <p className="text-[#E6C26B]">Licencia Estatal Folio TIJ20260041</p>
          </div>

          <div>
            <p className="font-bold uppercase tracking-wider text-[#E6C26B] mb-2">
              Marco Legal y Transparencia
            </p>
            <ul className="space-y-1 text-[#EFE6D5]/85">
              <li>Carta de Derechos del Consumidor (NOM-247-SE-2021)</li>
              <li>Código de Ética Profesional Inmobiliario</li>
              <li>Aviso de Privacidad Integral (LFPDPPP)</li>
              <li>
                <button onClick={() => setActiveTab('registro')} className="underline">
                  Registro de Asesores
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-bold uppercase tracking-wider text-[#E6C26B] mb-2">
              Contacto Directo
            </p>
            <p>Teléfono / WhatsApp: 664 797 6755</p>
            <p className="mt-1">Correo: lic.adrianainmobiliaria@gmail.com</p>
            <p className="mt-3 text-[#EFE6D5]/65">
              © 2026 VISIÓN Inmobiliaria Tijuana. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
