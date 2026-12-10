import React, { useState, useEffect } from "react";
import {
  Building2,
  Users,
  Calculator,
  FileText,
  Lock,
  Printer,
  Copy,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  KeyRound,
  BookOpen,
  Home,
  Handshake,
  UserCheck,
  LogIn,
  Map as MapIcon,
  LayoutGrid,
  ArrowLeft,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  Eye,
  EyeOff,
  UserPlus,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Scale,
  FileCheck2,
  Settings,
} from "lucide-react";

const BRAND_DEFAULTS = {
  nombre: "VISIÓN Inmobiliaria Tijuana",
  telefono: "664 797 6755",
  correo: "contacto@visioninmobiliariatijuana.com",
  domicilio: "Tijuana, Baja California, México",
  profecoRegistro: "4763-2026",
  profecoOficio: "11444529",
  profecoExpediente: "PFC.B.E.7/005663-2026",
  profecoFecha: "04 de septiembre de 2026",
};

const MUNICIPIOS_BC = [
  "Tijuana",
  "Playas de Rosarito",
  "Tecate",
  "Ensenada",
  "Mexicali",
];

const REFERENCIAS_ZONA_BC = [
  { clave: "florido", etiqueta: "El Florido / Zona Este", m2Terreno: 5200, m2Construccion: 13500, lat: 32.4632, lng: -116.8685 },
  { clave: "casa blanca", etiqueta: "Casa Blanca / Las Torres", m2Terreno: 4800, m2Construccion: 12800, lat: 32.49817, lng: -116.94619 },
  { clave: "chapultepec", etiqueta: "Chapultepec / Hipódromo", m2Terreno: 12500, m2Construccion: 22500, lat: 32.5136, lng: -116.9982 },
  { clave: "otay", etiqueta: "Otay / Garita", m2Terreno: 7800, m2Construccion: 16500, lat: 32.5364, lng: -116.9388 },
  { clave: "playas", etiqueta: "Playas de Tijuana", m2Terreno: 8500, m2Construccion: 17500, lat: 32.5228, lng: -117.1185 },
  { clave: "rio", etiqueta: "Zona Río / Centro", m2Terreno: 11000, m2Construccion: 21000, lat: 32.5262, lng: -117.0195 },
];

function extraerCoordenadasDeGoogleMaps(url) {
  if (!url) return null;
  // Patrón @lat,lng
  const atMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (atMatch) {
    return { lat: parseFloat(atMatch[1]), lng: parseFloat(atMatch[2]) };
  }
  // Patrón ?q=lat,lng o &q=lat,lng o ll=lat,lng
  const queryMatch = url.match(/[?&](?:q|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (queryMatch) {
    return { lat: parseFloat(queryMatch[1]), lng: parseFloat(queryMatch[2]) };
  }
  // Patrón !3dLAT!4dLNG
  const dataMatch = url.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (dataMatch) {
    return { lat: parseFloat(dataMatch[1]), lng: parseFloat(dataMatch[2]) };
  }
  return null;
}

function estimarValoresZona(ubicacionTexto) {
  const texto = (ubicacionTexto || "").toLowerCase();
  const match = REFERENCIAS_ZONA_BC.find((z) =>
    z.clave.split("/").some((parte) => texto.includes(parte.trim().toLowerCase()))
  );
  if (match) {
    return {
      zonaDetectada: match.etiqueta,
      m2Terreno: match.m2Terreno,
      m2Construccion: match.m2Construccion,
      lat: match.lat,
      lng: match.lng,
    };
  }
  return {
    zonaDetectada: ubicacionTexto?.trim()
      ? `${ubicacionTexto.trim()} (Referencia Tijuana)`
      : "Tijuana General",
    m2Terreno: 6200,
    m2Construccion: 14500,
    lat: 32.49817,
    lng: -116.94619,
  };
}

function obtenerPorcentajePorRango(precio) {
  const monto = Number(precio) || 0;
  if (monto >= 5000000) return 6;
  if (monto >= 3000000) return 7;
  return 8;
}

const TEXTO_DERECHOS_CONSUMIDOR_DEFAULT = `CARTA DE DERECHOS DEL CONSUMIDOR INMOBILIARIO
VISIÓN Inmobiliaria Tijuana

En cumplimiento con la Ley Federal de Protección al Consumidor y la Norma Oficial Mexicana NOM-247-SE-2021 aplicable a operaciones inmobiliarias destinadas a casa habitación, toda persona interesada en adquirir un inmueble cuenta con los siguientes derechos fundamentales:

1. INFORMACIÓN VERAZ, CLARA Y COMPROBABLE: Recibir información completa, exacta y libre de publicidad engañosa sobre las características físicas, superficie de terreno y construcción, acabados, instalaciones y condiciones estructurales del inmueble.
2. CERTEZA JURÍDICA Y DOCUMENTAL: Consultar la documentación que acredite la propiedad del inmueble, su inscripción ante el Registro Público de la Propiedad y de Comercio, la existencia o inexistencia de gravámenes y el estado de pagos de contribuciones locales (predial y servicios).
3. PRECIO TOTAL Y DESGLOSE DE GASTOS: Conocer de forma transparente el precio total de la operación en moneda nacional, las formas de pago o esquemas de crédito aceptados, así como la estimación de gastos notariales, impuestos y derechos adicionales a la compraventa.
4. CONTRATO DE ADHESIÓN REGISTRADO: Contar con contratos claros, equitativos y debidamente registrados ante la Procuraduría Federal del Consumidor (PROFECO), sin cláusulas abusivas ni renuncia de derechos.
5. LIBERTAD DE ELECCIÓN: Elegir libremente al notario público (cuando corresponda conforme a la ley o institución crediticia), la institución financiera o entidad otorgante de crédito y los servicios adicionales sin condicionamientos indebidos.
6. PROTECCIÓN DE DATOS PERSONALES: Garantizar que sus datos personales y documentación patrimonial sean tratados con estricta confidencialidad conforme a nuestro Aviso de Privacidad Integral.
7. ATENCIÓN Y CANAL DE QUEJAS: Presentar consultas, aclaraciones o inconformidades directamente ante nuestra oficina en Tijuana, B.C., o ante la PROFECO.`;

const TEXTO_CODIGO_ETICA_DEFAULT = `CÓDIGO DE ÉTICA Y CONDUCTA PROFESIONAL
VISIÓN Inmobiliaria Tijuana

Quienes colaboramos y representamos a VISIÓN Inmobiliaria Tijuana asumimos el compromiso de actuar bajo estándares superiores de integridad, legalidad y respeto hacia nuestros clientes, colegas y comunidad en Baja California:

1. INTEGRIDAD Y TRANSPARENCIA: Actuar con honestidad absoluta en cada operación, comunicando oportunamente cualquier condición física, legal o financiera relevante de los inmuebles promovidos.
2. LEGALIDAD Y CUMPLIMIENTO NORMATIVO: Observar estrictamente las leyes civiles, fiscales, urbanas, de prevención de lavado de dinero y disposiciones de protección al consumidor vigentes en el Estado de Baja California y en México.
3. CONFIDENCIALIDAD PATRIMONIAL: Resguardar bajo estricto secreto profesional la información personal, financiera y documental de compradores, vendedores, arrendadores y arrendatarios.
4. IMPARCIALIDAD Y LEALTAD: Proteger los intereses legítimos de nuestros clientes con diligencia profesional, evitando conflictos de interés y manteniendo un trato justo y respetuoso para todas las partes involucradas.
5. COOPERACIÓN ENTRE PROFESIONALES: Fomentar relaciones de respeto, claridad y cumplimiento de acuerdos de comisión compartida con otros asesores e inmobiliarias.
6. CAPACITACIÓN CONTINUA: Mantenernos actualizados en materia jurídica, fiscal, crediticia y de valuación inmobiliaria para brindar asesoría precisa y responsable.`;

const TEXTO_AVISO_PRIVACIDAD_DEFAULT = `AVISO DE PRIVACIDAD INTEGRAL
VISIÓN Inmobiliaria Tijuana

I. IDENTIDAD Y DOMICILIO DEL RESPONSABLE
VISIÓN Inmobiliaria Tijuana, con domicilio operativo en Tijuana, Baja California, México, es responsable del uso, resguardo y protección de sus datos personales, en cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) y su Reglamento.

II. DATOS PERSONALES QUE RECABAMOS
Para la prestación de nuestros servicios de intermediación, asesoría y gestión inmobiliaria podremos recabar:
• Datos de identificación y contacto: nombre completo, teléfono, correo electrónico, domicilio, CURP, RFC y copia de identificación oficial.
• Datos patrimoniales y del inmueble: escrituras públicas, boleta predial, recibos de servicios, certificados de libertad de gravamen, planos y características físicas de la propiedad.
• Datos financieros y crediticios (en caso de perfilamiento para crédito hipotecario o Infonavit): número de seguridad social (NSS), ingresos aproximados, historial crediticio y precalificación correspondiente.

III. FINALIDADES DEL TRATAMIENTO
Finalidades Primarias (necesarias para el servicio):
• Brindar asesoría en la compra, venta o arrendamiento de bienes inmuebles.
• Verificar la situación jurídica y documental de los inmuebles ofrecidos o solicitados.
• Elaborar contratos preparatorios, recibos de apartado, solicitudes de oferta, análisis comparativos de mercado y expedientes para notaría o instituciones financieras.
• Coordinar visitas a inmuebles y dar seguimiento a solicitudes de información.

Finalidades Secundarias:
• Enviar información sobre nuevas propiedades disponibles, boletines informativos o actualizaciones del mercado inmobiliario en Tijuana y Baja California.

IV. TRANSFERENCIA DE DATOS PERSONALES
Sus datos personales únicamente podrán ser compartidos cuando sea estrictamente necesario para concretar la operación inmobiliaria con Notarías Públicas, Peritos Valuadores autorizados, Instituciones Financieras, Organismos Nacionales de Vivienda (como Infonavit o Fovissste) y autoridades competentes por mandato legal.

V. DERECHOS ARCO Y REVOCACIÓN DEL CONSENTIMIENTO
Usted tiene derecho a Acceder, Rectificar y Cancelar sus datos personales, así como a Oponerse a su tratamiento o revocar el consentimiento otorgado, enviando una solicitud libre al correo electrónico oficial publicado en este portal, indicando su nombre completo, medio de contacto, copia de identificación oficial y la descripción clara del derecho que desea ejercer.

VI. MODIFICACIONES AL AVISO DE PRIVACIDAD
VISIÓN Inmobiliaria Tijuana se reserva el derecho de actualizar el presente Aviso de Privacidad para adaptarlo a novedades legislativas o mejoras en nuestros procesos. Cualquier cambio será publicado directamente en esta sección de nuestro portal oficial.`;

const REGLAS_CASA_DEFAULT = {
  usoSueloResidencial: true,
  documentosSinErrores: true,
  sinHumedadGoterasDanos: true,
  sinComercioTiendita: true,
  sinCasaAdicional: true,
  unSoloMedidor: true,
  vidaUtil30Anios: true,
  sinAdeudosPredialAguaLuz: true,
  libreDeGravamen: true,
};

const REGLAS_TERRENO_DEFAULT = {
  usoSueloHabitacionalBC: true,
  documentosSinErrores: true,
  serviciosDisponiblesZona: true,
  callePavimentadaAcceso: true,
  fueraZonaRiesgoBC: true,
  sinAdeudosPredialAguaLuz: true,
  libreDeGravamen: true,
  superficieReglamentaria: true,
};

const REGLAS_CASA_LABELS = [
  ["usoSueloResidencial", "Uso de suelo residencial / casa habitación en Catastro"],
  ["documentosSinErrores", "Documentos de propiedad sin errores (nombres, medidas, colindancias)"],
  ["sinHumedadGoterasDanos", "Sin humedad, goteras ni daños estructurales"],
  ["sinComercioTiendita", "100% casa habitación (sin tiendita ni local comercial)"],
  ["sinCasaAdicional", "Sin casa adicional ni construcciones irregulares en el predio"],
  ["unSoloMedidor", "Un solo medidor de CFE y toma independiente de agua (CESPT)"],
  ["vidaUtil30Anios", "Vida útil remanente mínima de 30 años"],
  ["sinAdeudosPredialAguaLuz", "Al corriente en Predial, Agua (CESPT) y Luz (CFE)"],
  ["libreDeGravamen", "Libre de gravamen / hipoteca cancelable en escritura"],
];

const REGLAS_TERRENO_LABELS = [
  ["usoSueloHabitacionalBC", "Uso de suelo habitacional o mixto autorizado (Ley Desarrollo Urbano BC)"],
  ["documentosSinErrores", "Escritura y boleta catastral sin errores de medidas o propietario"],
  ["serviciosDisponiblesZona", "Servicios disponibles a pie de lote (agua potable, drenaje y energía eléctrica)"],
  ["callePavimentadaAcceso", "Calle pavimentada y acceso vial formal (regla Crediterreno Infonavit)"],
  ["fueraZonaRiesgoBC", "Fuera de zona de riesgo (Atlas de Riesgos BC / Protección Civil: taludes, arroyos, fallas)"],
  ["sinAdeudosPredialAguaLuz", "Sin adeudos de Predial, Agua (CESPT) ni derechos municipales"],
  ["libreDeGravamen", "Propiedad privada inscrita en RPPC libre de gravamen o litigio"],
  ["superficieReglamentaria", "Dimensiones y frente acordes al reglamento municipal y polígono Infonavit"],
];

const CHECKLIST_INFONAVIT_COMPLETO = [
  "1. Historial crediticio sano del comprador (Buró limpio desde 1 año antes hasta firma en notaría)",
  "2. Expediente personal sin errores ni duplicados: Acta de nacimiento, Acta de matrimonio, CURP, RFC, NSS y Constancia de Situación Fiscal actualizada",
  "3. Validar AFORE registrada (sin cambio en los últimos 6 meses) y no haber usado crédito Mejoravit en los últimos 6 meses",
  "4. Verificar estabilidad laboral (mínimo 3 bimestres continuos y confirmar con patrón que no haya cambio de razón social)",
  "5. Reunir documentación completa del Vendedor, del Comprador y de la Propiedad (sin errores de nombres o medidas)",
  "6. Validar estado físico y jurídico del inmueble (sin humedad/goteras/daños estructurales en casa, o servicios/pavimento/cero riesgo en terreno)",
  "7. Solicitar Avalúo de la propiedad por un Perito / Unidad de Valuación certificada por Infonavit",
  "8. Llevar el expediente completo a la Notaría Pública",
  "9. Solicitar en Notaría el Certificado Pre-preventivo ante el Registro Público (RPPC)",
  "10. Realizar la inscripción formal del crédito en INFONAVIT",
  "11. Regresar expediente a Notaría para emitir el dictamen de impuestos y gastos de compraventa (ISAI, ISR, derechos)",
  "12. Descargar la Notificación de Descuentos / Aviso de Retención por parte del comprador en Mi Cuenta Infonavit",
  "13. Llevar la Notificación de Descuentos a la empresa para que el patrón la registre, firme y autorice",
  "14. Entregar la Notificación de Descuentos autorizada por el patrón a la Notaría",
  "15. Realizar la entrega física de la propiedad y revisión final de condiciones",
  "16. Firma de escrituras en Notaría (Comprador, Vendedor, Notario y representante Infonavit)",
  "17. Proceso de Titulación e inscripción definitiva por parte de la Notaría",
  "18. La Notaría lleva nuevamente la escritura a INFONAVIT para autorización final y liberación del pago al vendedor y gastos a notaría",
];

const INITIAL_ASESORES = [
  {
    id: 1,
    nombre: "Asesor Inmobiliario Tijuana 1",
    rol: "Asesor",
    telefono: "664 111 2233",
    correo: "asesor1@visioninmobiliariatijuana.com",
    usuario: "asesor.tij",
    contrasena: "VisionAsesor2026",
    estatus: "Aprobado", // "Aprobado" | "Pendiente" | "Suspendido"
    permisos: {
      puedePublicar: true,
      puedeVerCrm: true,
      puedeVerComisiones: true,
      puedeVerFormatos: false,
    },
  },
  {
    id: 2,
    nombre: "Colaborador Operativo 1",
    rol: "Colaborador",
    telefono: "664 444 5566",
    correo: "colab1@visioninmobiliariatijuana.com",
    usuario: "colaborador1",
    contrasena: "VisionColab2026",
    estatus: "Aprobado",
    permisos: {
      puedePublicar: true,
      puedeVerCrm: false,
      puedeVerComisiones: false,
      puedeVerFormatos: false,
    },
  },
];

const INITIAL_PROPIEDADES = [
  {
    id: 101,
    clave: "VIS-TIJ-101",
    tipoInmueble: "Casa",
    operacion: "Venta",
    estatus: "Disponible",
    municipio: "Tijuana",
    colonia: "Casa Blanca / Las Torres",
    titulo: "Residencia en Privada — Casa Blanca / Las Torres, Tijuana",
    precio: 2350000,
    terrenoM2: 135,
    construccionM2: 148,
    recamaras: 3,
    banos: 2.5,
    estacionamientos: 2,
    lat: 32.49817,
    lng: -116.94619,
    amenidades: ["Clósets en recámaras", "Cocina integral", "Privada / Acceso controlado", "Cuarto de lavar", "Patio trasero"],
    creditos: ["Infonavit", "Cofinavit", "Bancario", "Contado"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    mapsUrl: "https://maps.google.com/?q=32.49817,-116.94619",
    visiblePublico: true,
    asesorPublicador: "Dirección VISIÓN Inmobiliaria",
    fotos: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
    ],
    descripcion:
      "Residencia de dos niveles en privada con acceso controlado cerca de Casa Blanca y Las Torres. Cocina integral, sala-comedor iluminada, 3 recámaras con clóset, 2.5 baños y estacionamiento para 2 autos.",
  },
  {
    id: 102,
    clave: "VIS-TIJ-102",
    tipoInmueble: "Casa",
    operacion: "Venta",
    estatus: "Disponible",
    municipio: "Tijuana",
    colonia: "El Florido",
    titulo: "Casa Remodelada en Privada — El Florido / Zona Este",
    precio: 1850000,
    terrenoM2: 120,
    construccionM2: 135,
    recamaras: 3,
    banos: 2.5,
    estacionamientos: 2,
    lat: 32.4632,
    lng: -116.8685,
    amenidades: ["Clósets en recámaras", "Cocina integral", "Privada / Acceso controlado", "Cuarto de lavar"],
    creditos: ["Infonavit", "Bancario", "Contado"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    mapsUrl: "https://maps.google.com/?q=32.4632,-116.8685",
    visiblePublico: true,
    asesorPublicador: "Dirección VISIÓN Inmobiliaria",
    fotos: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80",
    ],
    descripcion:
      "Residencia en privada con acceso controlado, cocina integral, clósets completos, patio trasero y documentación 100% en regla para crédito Infonavit o bancario.",
  },
  {
    id: 103,
    clave: "VIS-TIJ-103",
    tipoInmueble: "Terreno",
    operacion: "Venta",
    estatus: "Disponible",
    municipio: "Tijuana",
    colonia: "Casa Blanca / Las Torres",
    titulo: "Terreno Habitacional Urbanizado — 2 min de Casa Blanca y Las Torres",
    precio: 1150000,
    terrenoM2: 200,
    construccionM2: 0,
    recamaras: 0,
    banos: 0,
    estacionamientos: 0,
    lat: 32.4955,
    lng: -116.9421,
    amenidades: ["Privada / Acceso controlado", "Servicios a pie de lote"],
    creditos: ["Crediterreno Infonavit", "Bancario", "Contado"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    mapsUrl: "https://maps.google.com/?q=32.4955,-116.9421",
    visiblePublico: true,
    asesorPublicador: "Dirección VISIÓN Inmobiliaria",
    fotos: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
    ],
    descripcion:
      "Terreno habitacional en zona de crecimiento y desarrollo inmobiliario a 2 minutos de Casa Blanca y Las Torres. Acceso pavimentado, servicios disponibles y libre de gravamen.",
  },
  {
    id: 104,
    clave: "VIS-TIJ-104",
    tipoInmueble: "Casa",
    operacion: "Renta",
    estatus: "Disponible",
    municipio: "Tijuana",
    colonia: "Chapultepec",
    titulo: "Residencia Ejecutiva en Renta — Chapultepec / Hipódromo",
    precio: 28000,
    terrenoM2: 200,
    construccionM2: 220,
    recamaras: 3,
    banos: 3,
    estacionamientos: 2,
    lat: 32.5136,
    lng: -116.9982,
    amenidades: ["Clósets en recámaras", "Cocina integral", "Patio trasero", "Aire acondicionado / Minisplit", "Seguridad 24/7"],
    creditos: ["Arrendamiento"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    mapsUrl: "https://maps.google.com/?q=32.5136,-116.9982",
    visiblePublico: true,
    asesorPublicador: "Dirección VISIÓN Inmobiliaria",
    fotos: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    ],
    descripcion:
      "Residencia amplia en zona ejecutiva de Tijuana con excelente conectividad, seguridad 24/7 y acabados residenciales.",
  },
];

const INITIAL_PROSPECTOS = [
  {
    id: 1,
    nombre: "Carlos Mendoza",
    telefono: "6641234567",
    etapa: "Caliente",
    tipoCredito: "Infonavit Individual",
    montoDisponible: 1920000,
    busca: "Casa",
    perfilMuo: {
      edad: 33,
      salarioDiarioIntegrado: 750,
      salarioMensual: 22800,
      saldoSubcuenta: 185000,
      deudaMensual: 4200,
      bimestresContinuos: 12,
      tipoTrabajador: "Fijo / Permanente",
      cambioAforeMenos6Meses: "No",
      cambioEmpleo3Bimestres: "No",
      usoMejoravit6Meses: "No",
      comportamientoCrediticio: "Excelente (MOP 1 - Sin atrasos)",
      docsEnRegla: true,
    },
  },
];

const INITIAL_DIRECTORIO = [
  { id: 1, categoria: "Notaría Pública", registro: "Notaría #1", nombre: "Lic. Salvador Eugenio Lemus Quintanilla", direccion: "Calle Novena No. 2022-5, Zona Centro, Tijuana, B.C.", telefono: "664 685 5013", correo: "notaria1tijuana@prodigy.net.mx", notas: "Notaría Pública Tijuana" },
  { id: 6, categoria: "Notaría Pública", registro: "Notaría #12", nombre: "Lic. Héctor Manuel López Cisneros", direccion: "Plaza Galerías Hipódromo, Blvd. Agua Caliente 11999-Local 107", telefono: "664 684 4112", correo: "hmlopez@notaria12tijuana.com", notas: "Hipódromo Agua Caliente" },
  { id: 11, categoria: "Perito Municipal (Valuador / Deslindador)", registro: "PV-IMP-0113", nombre: "Ing. Mauricio de Jesús Zapata Mata", direccion: "Tijuana, B.C. (Padrón Peritos Valuadores IMPLAN Tijuana)", telefono: "664 368 6627", correo: "mzapatamata@yahoo.com", notas: "Perito Valuador Municipal registrado ante IMPLAN" },
  { id: 15, categoria: "Perito / Unidad de Valuación Infonavit", registro: "Delegación Tijuana", nombre: "Módulo y Padrón de Unidades de Valuación Infonavit Baja California", direccion: "Paseo Centenario Edif. 4 Int. 2, Zona Río Tijuana, B.C.", telefono: "800 008 3900", correo: "https://portalmx.infonavit.org.mx", notas: "Unidades de valuación autorizadas vigentes para avalúo electrónico Infonavit" },
];

const FORMATOS_PRIVADOS_BASE = [
  "Contrato PROFECO 4763-2026 (Intermediación Compraventa)",
  "Recibo y Convenio de Apartado de Inmueble",
  "Contrato de Promesa de Compraventa",
  "Contrato de Preventa Inmobiliaria",
  "Contrato de Arrendamiento Habitacional (Tijuana, B.C.)",
  "Carta de Intención / Oferta Formal de Compra",
  "Autorización de Promoción (Exclusiva / Abierta)",
  "Hoja de Visita y Registro de Prospecto",
  "Acta de Entrega-Recepción de Inmueble e Inventario",
  "Convenio de Comisión Compartida entre Asesores / Colegas",
];

function calcularDiagnosticoMuo(p) {
  const edad = Number(p.edad) || 30;
  const sdi = Number(p.salarioDiarioIntegrado) || 0;
  const salarioMensual = Number(p.salarioMensual) || Math.round(sdi * 30.4);
  const subcuenta = Number(p.saldoSubcuenta) || 0;
  const deuda = Number(p.deudaMensual) || 0;
  const bimestres = Number(p.bimestresContinuos) || 0;

  let ptsEdadSdi = 110;
  if (edad >= 24 && edad <= 54) ptsEdadSdi += 55;
  else if (edad < 24) ptsEdadSdi += 35;
  else ptsEdadSdi += 25;

  if (sdi >= 900) ptsEdadSdi += 70;
  else if (sdi >= 550) ptsEdadSdi += 55;
  else if (sdi >= 320) ptsEdadSdi += 40;
  else ptsEdadSdi += 25;

  let ptsSubcuenta = 40;
  if (subcuenta >= 200000) ptsSubcuenta = 124;
  else if (subcuenta >= 100000) ptsSubcuenta = 104;
  else if (subcuenta >= 50000) ptsSubcuenta = 84;
  else if (subcuenta >= 20000) ptsSubcuenta = 64;

  let ptsBimestres = 0;
  if (bimestres >= 18) ptsBimestres = 191;
  else if (bimestres >= 12) ptsBimestres = 165;
  else if (bimestres >= 6) ptsBimestres = 135;
  else if (bimestres >= 3) ptsBimestres = 90;
  else ptsBimestres = 30;

  const ptsTipoTrabajador = p.tipoTrabajador === "Fijo / Permanente" ? 123 : 103;
  const ptsEmpresa = p.cambioEmpleo3Bimestres === "Sí" ? 65 : 130;
  const dtiPct = salarioMensual > 0 ? Math.round((deuda / salarioMensual) * 100) : 0;

  let ptsBuroDti = 277;
  if (p.comportamientoCrediticio.includes("MOP 1)")) ptsBuroDti = 285;
  else if (p.comportamientoCrediticio.includes("MOP 1-2")) ptsBuroDti = 245;
  else if (p.comportamientoCrediticio.includes("Regular")) ptsBuroDti = 185;
  else ptsBuroDti = 110;

  if (dtiPct > 70) ptsBuroDti -= 90;
  else if (dtiPct > 50) ptsBuroDti -= 35;
  if (p.cambioAforeMenos6Meses === "Sí") ptsBuroDti -= 25;
  if (p.usoMejoravit6Meses === "Sí") ptsBuroDti -= 40;

  const puntosTotales = Math.max(
    350,
    Math.min(1180, ptsEdadSdi + ptsSubcuenta + ptsBimestres + ptsTipoTrabajador + ptsEmpresa + ptsBuroDti)
  );

  const calificaBienestar =
    salarioMensual > 0 &&
    salarioMensual <= 17500 &&
    bimestres >= 3 &&
    p.usoMejoravit6Meses === "No";

  return {
    puntosTotales,
    dtiPct,
    salarioMensual,
    calificaBienestar,
  };
}

export default function VisionInmobiliariaTijuana() {
  // Datos de contacto editables por la Directora (sin nombre personal ni licencia visibles)
  const [brandConfig, setBrandConfig] = useState(BRAND_DEFAULTS);

  // Textos legales públicos editables por la Directora
  const [textosLegales, setTextosLegales] = useState({
    derechosConsumidor: TEXTO_DERECHOS_CONSUMIDOR_DEFAULT,
    codigoEtica: TEXTO_CODIGO_ETICA_DEFAULT,
    avisoPrivacidad: TEXTO_AVISO_PRIVACIDAD_DEFAULT,
  });

  // Navegación pública: "comprar" | "vender" | "registro" | "derechos" | "etica" | "privacidad"
  const [vistaPublica, setVistaPublica] = useState("comprar");

  const [tab, setTab] = useState("propiedades");
  const [perfilModo, setPerfilModo] = useState("publico");
  const [rolPrivado, setRolPrivado] = useState("directora");
  const [asesorAutenticadoId, setAsesorAutenticadoId] = useState(null);

  // Vista catálogo y ficha detallada
  const [vistaCatalogo, setVistaCatalogo] = useState("mapa");
  const [ordenPropiedades, setOrdenPropiedades] = useState("recientes");
  const [propiedadDetalleId, setPropiedadDetalleId] = useState(null);
  const [fotoActivaIdx, setFotoActivaIdx] = useState(0);
  const [mapaCentro, setMapaCentro] = useState({
    lat: 32.49817,
    lng: -116.94619,
    label: "Casa Blanca / Las Torres, Tijuana",
  });
  const [solicitudVisita, setSolicitudVisita] = useState({ nombre: "", telefono: "", fecha: "" });
  const [visitaEnviada, setVisitaEnviada] = useState(false);

  // Formulario público "Quiero Vender / Rentar mi Propiedad" + captaciones recibidas
  const [captacionesPropietarios, setCaptacionesPropietarios] = useState([]);
  const [formVender, setFormVender] = useState({
    nombrePropietario: "",
    telefono: "",
    correo: "",
    operacionDeseada: "Venta",
    tipoPropiedad: "Casa",
    tieneTitulo: "Sí, escritura inscrita en RPPC",
    estadoGravamen: "Libre de gravamen",
    adeudosServicios: "Al corriente en Predial, Agua y Luz",
    municipio: "Tijuana",
    colonia: "",
    direccionAproximada: "",
    terrenoM2: "",
    construccionM2: "",
    recamaras: "3",
    banos: "2",
    estacionamientos: "2",
    precioEstimado: "",
    aceptaCreditos: "Sí (Infonavit / Bancario / Contado)",
    comentarios: "",
  });
  const [enviadoVender, setEnviadoVender] = useState(false);

  // Registro público de asesores / colaboradores + aprobación de Directora
  const [asesores, setAsesores] = useState(INITIAL_ASESORES);
  const [formRegistroAsesor, setFormRegistroAsesor] = useState({
    nombre: "",
    rol: "Asesor",
    telefono: "",
    correo: "",
    usuario: "",
    contrasena: "",
  });
  const [verPassRegistro, setVerPassRegistro] = useState(false);
  const [registroEnviadoMsg, setRegistroEnviadoMsg] = useState("");

  // Modal de Login Privado + Ojito + Recuperar Contraseña
  const [modalLoginOpen, setModalLoginOpen] = useState(false);
  const [tipoLogin, setTipoLogin] = useState("asesor");
  const [usuarioLogin, setUsuarioLogin] = useState("");
  const [passwordDirectora, setPasswordDirectora] = useState("Vision2026#");
  const [inputPass, setInputPass] = useState("");
  const [verPassLogin, setVerPassLogin] = useState(false);
  const [modoRecuperarPass, setModoRecuperarPass] = useState(false);
  const [datoRecuperacion, setDatoRecuperacion] = useState("");
  const [mensajeRecuperacion, setMensajeRecuperacion] = useState("");
  const [mensajeSeguridad, setMensajeSeguridad] = useState("");

  const [canales, setCanales] = useState({
    facebook: "https://facebook.com",
    facebookWebhookUrl: "",
  });

  const [estadoFbAuto, setEstadoFbAuto] = useState("");
  const [propiedades, setPropiedades] = useState(INITIAL_PROPIEDADES);

  const [filtrosProp, setFiltrosProp] = useState({
    operacion: "Todas",
    tipoInmueble: "Todos",
    municipio: "Todos",
    colonia: "",
    recamarasMin: "Todas",
  });

  const [nuevaProp, setNuevaProp] = useState({
    tipoInmueble: "Casa",
    operacion: "Venta",
    estatus: "Disponible",
    municipio: "Tijuana",
    colonia: "",
    titulo: "",
    precio: 2100000,
    terrenoM2: 120,
    construccionM2: 110,
    recamaras: 3,
    banos: 2,
    estacionamientos: 2,
    googleMapsLink: "",
    lat: 32.49817,
    lng: -116.94619,
    amenidades: ["Clósets en recámaras", "Cocina integral"],
    creditos: ["Infonavit", "Bancario", "Contado"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    fotoUrl: "",
    descripcion: "",
    visiblePublico: true,
    publicarAutoFb: true,
  });
  const [avisoCoordsExtraidas, setAvisoCoordsExtraidas] = useState("");

  const [prospectos, setProspectos] = useState(INITIAL_PROSPECTOS);
  const [prospectoActivoId, setProspectoActivoId] = useState(1);
  const [checklistTramiteMarcado, setChecklistTramiteMarcado] = useState({});
  const [nuevoProspecto, setNuevoProspecto] = useState({
    nombre: "",
    telefono: "",
    etapa: "Caliente",
    tipoCredito: "Infonavit Individual",
    montoDisponible: 1800000,
    busca: "Casa",
  });

  const [acm, setAcm] = useState({
    tituloInmueble: "Residencia en Privada — Casa Blanca / Las Torres, Tijuana",
    ubicacionGoogle: "Casa Blanca, Tijuana, B.C.",
    zonaDetectada: "Casa Blanca / Las Torres",
    m2Terreno: 135,
    valorM2Terreno: 4800,
    m2Construccion: 148,
    valorM2Construccion: 12800,
    factorEstado: 1.0,
    modoComisionAutomatico: true,
    comisionPctEditable: 8,
    aplicarMinimo100k: true,
    comisionMinimaBase: 100000,
    ivaFronteraPct: 8,
    compartirComision: false,
    colegaCompartidaNombre: "Asesor / Inmobiliaria Aliada",
    pctCompartidoColega: 50,
  });

  useEffect(() => {
    const est = estimarValoresZona(acm.ubicacionGoogle);
    setAcm((prev) => ({
      ...prev,
      zonaDetectada: est.zonaDetectada,
      valorM2Terreno: est.m2Terreno,
      valorM2Construccion: est.m2Construccion,
    }));
  }, [acm.ubicacionGoogle]);

  const [idsSimilaresSeleccionados] = useState([101, 102]);
  const [formatosPersonalizados, setFormatosPersonalizados] = useState({});
  const todosLosFormatos = [
    ...FORMATOS_PRIVADOS_BASE,
    ...Object.keys(formatosPersonalizados),
  ];
  const [formatoActivo, setFormatoActivo] = useState(todosLosFormatos[0]);
  const [mostrarNuevoFormato, setMostrarNuevoFormato] = useState(false);
  const [nuevoFormatoForm, setNuevoFormatoForm] = useState({
    titulo: "",
    cuerpo:
      "FORMATO INMOBILIARIO PRIVADO\nFecha: {{FECHA}} | Ciudad: {{CIUDAD}}\nParte 1: {{PARTE1}} | Parte 2: {{PARTE2}}\nInmueble: {{INMUEBLE}}\nMonto: ${{MONTO}} MXN\nCláusulas: {{CLAUSULAS}}",
  });

  const [docData, setDocData] = useState({
    fecha: "09 de diciembre de 2026",
    ciudad: "Tijuana, Baja California",
    parte1Nombre: "",
    parte1Rfc: "",
    parte1Telefono: "",
    parte2Nombre: "",
    parte2Rfc: "",
    parte2Domicilio: "",
    propiedadId: 101,
    montoOperacion: "2,350,000.00",
    montoApartado: "25,000.00",
    plazoDiasOMeses: "120 días naturales",
    comisionPct: "8%",
    anexoProfeco: "Contrato Principal",
    clausulasAdicionales:
      "Las partes manifiestan su conformidad con las condiciones físicas y documentales del inmueble.",
  });

  const [directorio] = useState(INITIAL_DIRECTORIO);
  const [copiadoId, setCopiadoId] = useState(null);

  const esPublico = perfilModo === "publico";
  const esPrivado = perfilModo === "privado";
  const esDirectora = esPrivado && rolPrivado === "directora";
  const asesorAutenticado =
    asesores.find((a) => a.id === asesorAutenticadoId) || null;
  const esAsesor = esPrivado && rolPrivado === "asesor" && !!asesorAutenticado;

  // Permisos efectivos del usuario autenticado
  const puedePublicarProp =
    esDirectora || (esAsesor && asesorAutenticado.permisos?.puedePublicar);
  const puedeVerCrm =
    esDirectora || (esAsesor && asesorAutenticado.permisos?.puedeVerCrm);
  const puedeVerComisiones =
    esDirectora || (esAsesor && asesorAutenticado.permisos?.puedeVerComisiones);
  const puedeVerFormatos =
    esDirectora || (esAsesor && asesorAutenticado.permisos?.puedeVerFormatos);

  const solicitudesPendientesCount = asesores.filter(
    (a) => a.estatus === "Pendiente"
  ).length;

  // Filtrado y ordenamiento de propiedades públicas
  const propiedadesPublicasFiltradas = propiedades
    .filter((pr) => pr.visiblePublico)
    .filter((pr) =>
      filtrosProp.operacion === "Todas"
        ? true
        : pr.operacion === filtrosProp.operacion
    )
    .filter((pr) =>
      filtrosProp.tipoInmueble === "Todos"
        ? true
        : pr.tipoInmueble === filtrosProp.tipoInmueble
    )
    .filter((pr) =>
      filtrosProp.municipio === "Todos"
        ? true
        : pr.municipio === filtrosProp.municipio
    )
    .filter((pr) =>
      !filtrosProp.colonia.trim()
        ? true
        : `${pr.colonia} ${pr.titulo}`
            .toLowerCase()
            .includes(filtrosProp.colonia.toLowerCase())
    )
    .filter((pr) =>
      filtrosProp.recamarasMin === "Todas"
        ? true
        : Number(pr.recamaras) >= Number(filtrosProp.recamarasMin)
    )
    .sort((a, b) => {
      if (ordenPropiedades === "precio_asc") return Number(a.precio) - Number(b.precio);
      if (ordenPropiedades === "precio_desc") return Number(b.precio) - Number(a.precio);
      if (ordenPropiedades === "m2_desc") return Number(b.terrenoM2) - Number(a.terrenoM2);
      return Number(b.id) - Number(a.id);
    });

  const propiedadDetalle =
    propiedades.find((p) => p.id === propiedadDetalleId) || null;

  // Cálculos ACM y Comisión Compartida
  const listaSimilaresParaCalculo = propiedades.filter((p) =>
    idsSimilaresSeleccionados.includes(p.id)
  );

  const valorFisicoBase = Math.round(
    (Number(acm.m2Terreno || 0) * Number(acm.valorM2Terreno || 0) +
      Number(acm.m2Construccion || 0) * Number(acm.valorM2Construccion || 0)) *
      Number(acm.factorEstado || 1)
  );

  const promedioM2ConstruccionSimilares =
    listaSimilaresParaCalculo.length > 0
      ? Math.round(
          listaSimilaresParaCalculo.reduce((acc, c) => {
            const baseM2 = c.construccionM2 > 0 ? c.construccionM2 : c.terrenoM2;
            return acc + (baseM2 > 0 ? c.precio / baseM2 : 0);
          }, 0) / listaSimilaresParaCalculo.length
        )
      : 0;

  const valorPorComparables =
    promedioM2ConstruccionSimilares > 0
      ? Math.round(
          promedioM2ConstruccionSimilares *
            (Number(acm.m2Construccion) > 0
              ? Number(acm.m2Construccion)
              : Number(acm.m2Terreno)) *
            Number(acm.factorEstado || 1)
        )
      : valorFisicoBase;

  const valorMercadoSugerido =
    listaSimilaresParaCalculo.length > 0
      ? Math.round((valorFisicoBase + valorPorComparables) / 2)
      : valorFisicoBase;

  const pctRangoAutomatico = obtenerPorcentajePorRango(valorMercadoSugerido);
  const pctComisionAplicado = acm.modoComisionAutomatico
    ? pctRangoAutomatico
    : Number(acm.comisionPctEditable) || 0;

  const comisionPorPorcentaje = Math.round(
    valorMercadoSugerido * (pctComisionAplicado / 100)
  );
  const comisionBaseFinal = acm.aplicarMinimo100k
    ? Math.max(comisionPorPorcentaje, Number(acm.comisionMinimaBase) || 100000)
    : comisionPorPorcentaje;

  const ivaComisionCalculado = Math.round(
    comisionBaseFinal * ((Number(acm.ivaFronteraPct) || 8) / 100)
  );
  const comisionTotalConIva = comisionBaseFinal + ivaComisionCalculado;

  const pctColega = Math.max(0, Math.min(100, Number(acm.pctCompartidoColega) || 0));
  const pctVision = 100 - pctColega;
  const montoCompartidoColega = acm.compartirComision
    ? Math.round(comisionTotalConIva * (pctColega / 100))
    : 0;
  const montoCompartidoVision = acm.compartirComision
    ? comisionTotalConIva - montoCompartidoColega
    : comisionTotalConIva;

  const prospectoSeleccionado =
    prospectos.find((p) => p.id === prospectoActivoId) || prospectos[0];
  const diagProspecto = prospectoSeleccionado
    ? calcularDiagnosticoMuo(prospectoSeleccionado.perfilMuo)
    : null;

  const actualizarPerfilProspecto = (campo, valor) => {
    setProspectos(
      prospectos.map((p) =>
        p.id === prospectoSeleccionado.id
          ? {
              ...p,
              perfilMuo: {
                ...p.perfilMuo,
                [campo]: valor,
                ...(campo === "salarioDiarioIntegrado"
                  ? { salarioMensual: Math.round(Number(valor || 0) * 30.4) }
                  : {}),
              },
            }
          : p
      )
    );
  };

  const copiarTexto = (texto, id) => {
    navigator.clipboard?.writeText(texto);
    setCopiadoId(id);
    setTimeout(() => setCopiadoId(null), 2000);
  };

  const nombreQuienPublica = esDirectora
    ? `Dirección ${brandConfig.nombre}`
    : asesorAutenticado
    ? `${asesorAutenticado.nombre} (@${asesorAutenticado.usuario})`
    : brandConfig.nombre;

  const manejarCambioEnlaceGoogleMaps = (url) => {
    const coords = extraerCoordenadasDeGoogleMaps(url);
    if (coords) {
      setNuevaProp((prev) => ({
        ...prev,
        googleMapsLink: url,
        lat: coords.lat,
        lng: coords.lng,
      }));
      setAvisoCoordsExtraidas(
        `Coordenadas extraídas automáticamente: Lat ${coords.lat}, Lng ${coords.lng}`
      );
    } else {
      setNuevaProp((prev) => ({
        ...prev,
        googleMapsLink: url,
      }));
      setAvisoCoordsExtraidas(
        url.trim()
          ? "Si usaste enlace corto (maps.app.goo.gl), ábrelo en el navegador y pega la URL larga con @lat,lng para extraerlas automáticamente."
          : ""
      );
    }
  };

  const generarCopyPropiedad = (prop) => {
    const etiquetaPrecio =
      prop.operacion === "Renta"
        ? `💰 Renta mensual: $${Number(prop.precio).toLocaleString("es-MX")} MXN`
        : `💰 Precio de venta: $${Number(prop.precio).toLocaleString("es-MX")} MXN`;
    return `🏛️ *${brandConfig.nombre}* — [${prop.tipoInmueble.toUpperCase()} EN ${prop.operacion.toUpperCase()}]\n🏡 *${prop.titulo}*\n📍 ${prop.colonia}, ${prop.municipio}, B.C.\n${etiquetaPrecio}\n📐 Terreno: ${prop.terrenoM2} m²${
      prop.tipoInmueble !== "Terreno" ? ` | Construcción: ${prop.construccionM2} m²` : ""
    }\n\n${prop.descripcion}\n\n📞 ${brandConfig.telefono}\n✉️ ${brandConfig.correo}`;
  };

  const agregarPropiedad = async (e) => {
    e.preventDefault();
    if (!nuevaProp.titulo.trim() || !puedePublicarProp) return;
    const galeriaFinal = [
      ...(nuevaProp.fotoUrl.trim() ? [nuevaProp.fotoUrl.trim()] : []),
    ];
    if (galeriaFinal.length === 0) {
      galeriaFinal.push(
        nuevaProp.tipoInmueble === "Terreno"
          ? "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80"
          : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
      );
    }

    const nuevoId = Date.now();
    const item = {
      id: nuevoId,
      clave: `VIS-TIJ-${String(nuevoId).slice(-3)}`,
      tipoInmueble: nuevaProp.tipoInmueble,
      operacion: nuevaProp.operacion,
      estatus: nuevaProp.estatus,
      municipio: nuevaProp.municipio,
      colonia: nuevaProp.colonia || "Tijuana Centro",
      titulo: nuevaProp.titulo,
      precio: Number(nuevaProp.precio) || 0,
      terrenoM2: Number(nuevaProp.terrenoM2) || 0,
      construccionM2:
        nuevaProp.tipoInmueble === "Terreno" ? 0 : Number(nuevaProp.construccionM2) || 0,
      recamaras:
        nuevaProp.tipoInmueble === "Terreno" ? 0 : Number(nuevaProp.recamaras) || 0,
      banos:
        nuevaProp.tipoInmueble === "Terreno" ? 0 : Number(nuevaProp.banos) || 0,
      estacionamientos:
        nuevaProp.tipoInmueble === "Terreno"
          ? 0
          : Number(nuevaProp.estacionamientos) || 0,
      lat: Number(nuevaProp.lat) || 32.49817,
      lng: Number(nuevaProp.lng) || -116.94619,
      amenidades: nuevaProp.amenidades,
      creditos: nuevaProp.creditos,
      reglasCasa: { ...nuevaProp.reglasCasa },
      reglasTerreno: { ...nuevaProp.reglasTerreno },
      mapsUrl:
        nuevaProp.googleMapsLink.trim() ||
        `https://maps.google.com/?q=${Number(nuevaProp.lat) || 32.49817},${Number(nuevaProp.lng) || -116.94619}`,
      visiblePublico: nuevaProp.visiblePublico,
      asesorPublicador: nombreQuienPublica,
      fotos: galeriaFinal,
      descripcion:
        nuevaProp.descripcion ||
        "Propiedad verificada con asesoría profesional y certeza jurídica.",
    };

    setPropiedades([item, ...propiedades]);
    setEstadoFbAuto(`Propiedad publicada por ${nombreQuienPublica}.`);
    setAvisoCoordsExtraidas("");

    setNuevaProp({
      tipoInmueble: "Casa",
      operacion: "Venta",
      estatus: "Disponible",
      municipio: "Tijuana",
      colonia: "",
      titulo: "",
      precio: 2100000,
      terrenoM2: 120,
      construccionM2: 110,
      recamaras: 3,
      banos: 2,
      estacionamientos: 2,
      googleMapsLink: "",
      lat: 32.49817,
      lng: -116.94619,
      amenidades: ["Clósets en recámaras", "Cocina integral"],
      creditos: ["Infonavit", "Bancario", "Contado"],
      reglasCasa: { ...REGLAS_CASA_DEFAULT },
      reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
      fotoUrl: "",
      descripcion: "",
      visiblePublico: true,
      publicarAutoFb: true,
    });
  };

  const manejarLoginPrivado = (e) => {
    e.preventDefault();
    setMensajeSeguridad("");
    if (tipoLogin === "directora") {
      if (inputPass === passwordDirectora) {
        setPerfilModo("privado");
        setRolPrivado("directora");
        setAsesorAutenticadoId(null);
        setModalLoginOpen(false);
        setInputPass("");
        setVerPassLogin(false);
      } else {
        setMensajeSeguridad("Contraseña de directora incorrecta.");
      }
      return;
    }

    const found = asesores.find(
      (a) =>
        a.usuario.trim().toLowerCase() === usuarioLogin.trim().toLowerCase() &&
        a.contrasena === inputPass
    );

    if (!found) {
      setMensajeSeguridad("Usuario o contraseña incorrectos.");
      return;
    }
    if (found.estatus === "Pendiente") {
      setMensajeSeguridad(
        "Tu registro está pendiente de autorización por la Directora."
      );
      return;
    }
    if (found.estatus !== "Aprobado") {
      setMensajeSeguridad("Tu cuenta se encuentra suspendida. Contacta a la Directora.");
      return;
    }

    setPerfilModo("privado");
    setRolPrivado("asesor");
    setAsesorAutenticadoId(found.id);
    setModalLoginOpen(false);
    setUsuarioLogin("");
    setInputPass("");
    setVerPassLogin(false);
    setTab("propiedades");
  };

  const manejarRecuperarPass = (e) => {
    e.preventDefault();
    const dato = datoRecuperacion.trim().toLowerCase();
    if (!dato) return;

    if (
      dato === brandConfig.correo.toLowerCase() ||
      dato === "directora" ||
      dato === brandConfig.telefono.replace(/\s+/g, "")
    ) {
      setMensajeRecuperacion(
        `Solicitud de recuperación verificada. Tu contraseña actual de Directora es: ${passwordDirectora}`
      );
      return;
    }

    const asesorMatch = asesores.find(
      (a) =>
        a.usuario.toLowerCase() === dato ||
        (a.correo && a.correo.toLowerCase() === dato)
    );
    if (asesorMatch) {
      setMensajeRecuperacion(
        `Cuenta encontrada (${asesorMatch.nombre} • Usuario: ${asesorMatch.usuario}). Tu contraseña registrada es: ${asesorMatch.contrasena}`
      );
    } else {
      setMensajeRecuperacion(
        "No se encontró un usuario o correo con ese dato. Verifica con la Directora."
      );
    }
  };

  const actualizarPermisoAsesor = (asesorId, campoPermiso, valor) => {
    setAsesores(
      asesores.map((a) =>
        a.id === asesorId
          ? {
              ...a,
              permisos: {
                ...a.permisos,
                [campoPermiso]: valor,
              },
            }
          : a
      )
    );
  };

  const propiedadDocumento =
    propiedades.find((p) => p.id === Number(docData.propiedadId)) || propiedades[0];

  const renderTextoFormato = () => {
    const p1 = docData.parte1Nombre || "[NOMBRE COMPLETO PARTE 1]";
    const p2 = docData.parte2Nombre || "[NOMBRE COMPLETO PARTE 2]";
    const propInfo = `${propiedadDocumento?.titulo || "[INMUEBLE]"} ubicado en ${
      propiedadDocumento?.colonia || "[COLONIA]"
    }, ${propiedadDocumento?.municipio || "Tijuana"}, B.C.`;

    if (formatosPersonalizados[formatoActivo]) {
      return formatosPersonalizados[formatoActivo]
        .replace(/\{\{FECHA\}\}/g, docData.fecha)
        .replace(/\{\{CIUDAD\}\}/g, docData.ciudad)
        .replace(/\{\{PARTE1\}\}/g, p1)
        .replace(/\{\{PARTE2\}\}/g, p2)
        .replace(/\{\{INMUEBLE\}\}/g, propInfo)
        .replace(/\{\{MONTO\}\}/g, docData.montoOperacion)
        .replace(/\{\{CLAUSULAS\}\}/g, docData.clausulasAdicionales);
    }

    if (formatoActivo === "Convenio de Comisión Compartida entre Asesores / Colegas") {
      return `CONVENIO DE COMISIÓN COMPARTIDA INMOBILIARIA\nEn ${docData.ciudad}, a ${docData.fecha}.\n\nPARTES:\n1. ${brandConfig.nombre} — Participación: ${pctVision}% ($${montoCompartidoVision.toLocaleString("es-MX")} MXN).\n2. Asesor / Colega Aliado: ${acm.colegaCompartidaNombre || "[NOMBRE ASESOR / INMOBILIARIA]"} — Participación: ${pctColega}% ($${montoCompartidoColega.toLocaleString("es-MX")} MXN).\n\nINMUEBLE: ${propInfo}\nHONORARIOS TOTALES ESTIMADOS (CON IVA): $${comisionTotalConIva.toLocaleString("es-MX")} MXN.\nCONDICIONES: ${docData.clausulasAdicionales}`;
    }

    return `CONTRATO DE PRESTACIÓN DE SERVICIOS DE INTERMEDIACIÓN (${docData.anexoProfeco})\nRegistro PROFECO N° ${brandConfig.profecoRegistro} • Expediente ${brandConfig.profecoExpediente} • Oficio ${brandConfig.profecoOficio} • Fecha ${brandConfig.profecoFecha}\n\nINTERMEDIARIA: ${brandConfig.nombre}, domicilio ${brandConfig.domicilio}.\nCLIENTE / PROPIETARIO: ${p2}, RFC: ${docData.parte2Rfc || "[RFC]"}, domicilio: ${docData.parte2Domicilio || "[Domicilio]"}.\nINMUEBLE: ${propInfo}, precio $${docData.montoOperacion} MXN, vigencia ${docData.plazoDiasOMeses}, honorarios ${docData.comisionPct} + IVA.\nCLÁUSULAS ADICIONALES: ${docData.clausulasAdicionales}`;
  };

  const buildOsmEmbedUrl = (lat, lng) => {
    const d = 0.015;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lng}`;
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 font-sans antialiased">
      {/* ENCABEZADO: SOLO VISIÓN Inmobiliaria Tijuana (SIN NOMBRE PERSONAL NI LICENCIA) */}
      <header className="bg-[#0B192C] text-white border-b border-amber-500/30 sticky top-0 z-30 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setPerfilModo("publico");
              setVistaPublica("comprar");
              setPropiedadDetalleId(null);
            }}
            className="flex items-center gap-3 text-left"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D4AF37] to-amber-600 text-[#0B192C] flex items-center justify-center font-extrabold shadow">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                {brandConfig.nombre}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-300">
                Tijuana, Baja California • {brandConfig.telefono}
              </div>
            </div>
          </button>

          {/* Navegación Pública Separada: Quiero Comprar vs Quiero Vender vs Registro */}
          {esPublico && (
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setVistaPublica("comprar");
                  setPropiedadDetalleId(null);
                }}
                className={`px-3 py-2 rounded-lg transition ${
                  vistaPublica === "comprar"
                    ? "bg-[#D4AF37] text-[#0B192C]"
                    : "text-slate-200 hover:bg-slate-800"
                }`}
              >
                Quiero Comprar / Rentar
              </button>

              <button
                type="button"
                onClick={() => {
                  setVistaPublica("vender");
                  setPropiedadDetalleId(null);
                }}
                className={`px-3 py-2 rounded-lg transition ${
                  vistaPublica === "vender"
                    ? "bg-[#D4AF37] text-[#0B192C]"
                    : "text-slate-200 hover:bg-slate-800"
                }`}
              >
                Quiero Vender / Rentar mi Propiedad
              </button>

              <button
                type="button"
                onClick={() => {
                  setVistaPublica("registro");
                  setPropiedadDetalleId(null);
                }}
                className={`px-3 py-2 rounded-lg transition inline-flex items-center gap-1 ${
                  vistaPublica === "registro"
                    ? "bg-[#D4AF37] text-[#0B192C]"
                    : "text-slate-200 hover:bg-slate-800"
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" /> Registro Asesores
              </button>
            </div>
          )}

          {/* Botones de Acceso al Perfil Privado */}
          <div className="flex items-center gap-2">
            {esPublico ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setTipoLogin("asesor");
                    setModoRecuperarPass(false);
                    setMensajeSeguridad("");
                    setModalLoginOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 px-3 py-2 rounded-lg text-xs font-semibold"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#D4AF37]" /> Acceso Asesores
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTipoLogin("directora");
                    setModoRecuperarPass(false);
                    setMensajeSeguridad("");
                    setModalLoginOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#D4AF37] hover:bg-amber-400 text-[#0B192C] px-3.5 py-2 rounded-lg text-xs font-bold"
                >
                  <Lock className="w-3.5 h-3.5" /> Perfil Privado
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs bg-amber-500/20 text-[#D4AF37] border border-amber-500/40 px-3 py-1.5 rounded-lg font-semibold">
                  {esDirectora
                    ? "Perfil Privado: Directora"
                    : `${asesorAutenticado?.rol}: ${asesorAutenticado?.nombre}`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPerfilModo("publico");
                    setAsesorAutenticadoId(null);
                    setVistaPublica("comprar");
                    setPropiedadDetalleId(null);
                  }}
                  className="inline-flex items-center gap-1 bg-white text-[#0B192C] px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-100"
                >
                  Ver Perfil Público
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Barra de Pestañas del Perfil Privado (filtrada según permisos) */}
        {esPrivado && (
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 pb-3 flex gap-2 overflow-x-auto">
            <button
              onClick={() => setTab("propiedades")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                tab === "propiedades"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Building2 className="w-4 h-4" /> Propiedades
            </button>

            {puedeVerCrm && (
              <button
                onClick={() => setTab("crm")}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                  tab === "crm"
                    ? "bg-[#D4AF37] text-[#0B192C]"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                <Users className="w-4 h-4" /> CRM & Perfilamiento MUO
              </button>
            )}

            <button
              onClick={() => setTab("calculadoras")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                tab === "calculadoras"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Calculator className="w-4 h-4" /> ACM PDF y Comisión Compartida
            </button>

            {puedeVerFormatos && (
              <button
                onClick={() => setTab("formatos")}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                  tab === "formatos"
                    ? "bg-[#D4AF37] text-[#0B192C]"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                <FileText className="w-4 h-4" /> Formatos Privados ({todosLosFormatos.length})
              </button>
            )}

            <button
              onClick={() => setTab("directorios")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                tab === "directorios"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <BookOpen className="w-4 h-4" /> Directorios Tijuana
            </button>

            {esDirectora && (
              <>
                <button
                  onClick={() => setTab("captaciones")}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                    tab === "captaciones"
                      ? "bg-[#D4AF37] text-[#0B192C]"
                      : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                  }`}
                >
                  <Home className="w-4 h-4" /> Solicitudes Vender ({captacionesPropietarios.length})
                </button>

                <button
                  onClick={() => setTab("visibilidad")}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                    tab === "visibilidad"
                      ? "bg-[#D4AF37] text-[#0B192C]"
                      : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                  }`}
                >
                  <KeyRound className="w-4 h-4" /> Autorizar Asesores, Permisos y Legales
                  {solicitudesPendientesCount > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px]">
                      {solicitudesPendientesCount}
                    </span>
                  )}
                </button>
              </>
            )}
          </nav>
        )}
      </header>

      {/* MODAL DE INICIO DE SESIÓN CON OJITO Y RECUPERAR CONTRASEÑA */}
      {modalLoginOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className="font-extrabold text-lg text-[#0B192C]">
                {modoRecuperarPass ? "Recuperar Contraseña" : "Acceso al Perfil Privado"}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setModalLoginOpen(false);
                  setModoRecuperarPass(false);
                  setMensajeRecuperacion("");
                }}
                className="text-xs text-slate-500 hover:text-slate-800"
              >
                Cerrar
              </button>
            </div>

            {modoRecuperarPass ? (
              <form onSubmit={manejarRecuperarPass} className="space-y-3 text-sm">
                <p className="text-xs text-slate-600">
                  Ingresa tu <strong>usuario</strong> o <strong>correo electrónico</strong> registrado para recuperar tu acceso:
                </p>
                <input
                  type="text"
                  required
                  placeholder="Usuario o correo electrónico"
                  value={datoRecuperacion}
                  onChange={(e) => setDatoRecuperacion(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2"
                />
                {mensajeRecuperacion && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 font-medium">
                    {mensajeRecuperacion}
                  </div>
                )}
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setModoRecuperarPass(false);
                      setMensajeRecuperacion("");
                    }}
                    className="text-xs font-bold text-slate-600 hover:underline"
                  >
                    ← Volver a iniciar sesión
                  </button>
                  <button
                    type="submit"
                    className="bg-[#0B192C] text-[#D4AF37] px-4 py-2 rounded-xl text-xs font-bold"
                  >
                    Recuperar Acceso
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      setTipoLogin("asesor");
                      setMensajeSeguridad("");
                    }}
                    className={`py-2 rounded-lg ${
                      tipoLogin === "asesor"
                        ? "bg-[#0B192C] text-white"
                        : "text-slate-700"
                    }`}
                  >
                    Asesor / Colaborador
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTipoLogin("directora");
                      setMensajeSeguridad("");
                    }}
                    className={`py-2 rounded-lg ${
                      tipoLogin === "directora"
                        ? "bg-[#0B192C] text-white"
                        : "text-slate-700"
                    }`}
                  >
                    Directora
                  </button>
                </div>

                <form onSubmit={manejarLoginPrivado} className="space-y-3 text-sm">
                  {tipoLogin === "asesor" && (
                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Usuario del Asesor / Colaborador
                      </label>
                      <input
                        type="text"
                        required
                        value={usuarioLogin}
                        onChange={(e) => setUsuarioLogin(e.target.value)}
                        placeholder="Ej. asesor.tij"
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Contraseña
                    </label>
                    <div className="relative mt-1">
                      <input
                        type={verPassLogin ? "text" : "password"}
                        required
                        value={inputPass}
                        onChange={(e) => setInputPass(e.target.value)}
                        placeholder="Ingresa tu contraseña"
                        className="w-full border rounded-lg px-3 py-2 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setVerPassLogin(!verPassLogin)}
                        className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-800"
                        title={verPassLogin ? "Ocultar contraseña" : "Ver contraseña"}
                      >
                        {verPassLogin ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {mensajeSeguridad && (
                    <p className="text-xs text-red-600 font-medium">
                      {mensajeSeguridad}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#0B192C] text-[#D4AF37] py-2.5 rounded-xl font-bold hover:bg-slate-800"
                  >
                    Iniciar Sesión
                  </button>

                  <div className="flex items-center justify-between pt-2 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setModoRecuperarPass(true);
                        setMensajeSeguridad("");
                      }}
                      className="text-amber-700 font-semibold hover:underline"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setModalLoginOpen(false);
                        setPerfilModo("publico");
                        setVistaPublica("registro");
                      }}
                      className="text-slate-600 font-semibold hover:underline"
                    >
                      Solicitar registro
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* ============================================================
          PERFIL PÚBLICO
         ============================================================ */}
      {esPublico && (
        <div className="pb-14">
          {/* 1. SECCIÓN: QUIERO COMPRAR / RENTAR (CATÁLOGO + MAPA + FICHA DETALLADA) */}
          {vistaPublica === "comprar" && (
            <>
              {propiedadDetalle ? (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
                  <button
                    type="button"
                    onClick={() => {
                      setPropiedadDetalleId(null);
                      setFotoActivaIdx(0);
                      setVisitaEnviada(false);
                    }}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0B192C] hover:text-amber-700 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-sm"
                  >
                    <ArrowLeft className="w-4 h-4" /> Volver al listado y mapa
                  </button>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0B192C] text-[#D4AF37]">
                          {propiedadDetalle.tipoInmueble} en {propiedadDetalle.operacion}
                        </span>
                        <span className="text-xs font-mono text-slate-500">
                          ID: {propiedadDetalle.clave}
                        </span>
                      </div>
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C]">
                        {propiedadDetalle.titulo}
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-amber-700" />
                        {propiedadDetalle.colonia}, {propiedadDetalle.municipio}, Baja California
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <div className="text-xs text-slate-500 font-semibold uppercase">
                        {propiedadDetalle.operacion === "Renta" ? "Renta Mensual" : "Precio de Venta"}
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#0B192C]">
                        ${Number(propiedadDetalle.precio).toLocaleString("es-MX")}{" "}
                        <span className="text-sm font-bold text-amber-700">MXN</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-4">
                      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                        <img
                          src={propiedadDetalle.fotos[fotoActivaIdx] || propiedadDetalle.fotos[0]}
                          alt={propiedadDetalle.titulo}
                          className="w-full h-80 sm:h-[420px] object-cover"
                        />
                        {propiedadDetalle.fotos.length > 1 && (
                          <div className="p-3 flex gap-2 overflow-x-auto bg-slate-50 border-t">
                            {propiedadDetalle.fotos.map((url, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setFotoActivaIdx(idx)}
                                className={`rounded-lg overflow-hidden border-2 flex-shrink-0 ${
                                  fotoActivaIdx === idx
                                    ? "border-[#D4AF37]"
                                    : "border-transparent opacity-75"
                                }`}
                              >
                                <img
                                  src={url}
                                  alt={`Vista ${idx + 1}`}
                                  className="w-20 h-14 object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                        <div className="p-3 rounded-xl bg-slate-50">
                          <Maximize2 className="w-5 h-5 mx-auto text-[#0B192C] mb-1" />
                          <div className="text-xs text-slate-500">Terreno</div>
                          <div className="font-extrabold text-sm text-[#0B192C]">
                            {propiedadDetalle.terrenoM2} m²
                          </div>
                        </div>

                        {propiedadDetalle.tipoInmueble !== "Terreno" && (
                          <>
                            <div className="p-3 rounded-xl bg-slate-50">
                              <Home className="w-5 h-5 mx-auto text-[#0B192C] mb-1" />
                              <div className="text-xs text-slate-500">Construcción</div>
                              <div className="font-extrabold text-sm text-[#0B192C]">
                                {propiedadDetalle.construccionM2} m²
                              </div>
                            </div>
                            <div className="p-3 rounded-xl bg-slate-50">
                              <BedDouble className="w-5 h-5 mx-auto text-[#0B192C] mb-1" />
                              <div className="text-xs text-slate-500">Recámaras</div>
                              <div className="font-extrabold text-sm text-[#0B192C]">
                                {propiedadDetalle.recamaras}
                              </div>
                            </div>
                            <div className="p-3 rounded-xl bg-slate-50">
                              <Bath className="w-5 h-5 mx-auto text-[#0B192C] mb-1" />
                              <div className="text-xs text-slate-500">Baños / Estac.</div>
                              <div className="font-extrabold text-sm text-[#0B192C]">
                                {propiedadDetalle.banos} • {propiedadDetalle.estacionamientos} autos
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                        <h2 className="font-extrabold text-lg text-[#0B192C]">
                          Descripción de la Propiedad
                        </h2>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {propiedadDetalle.descripcion}
                        </p>
                        <div className="pt-2 border-t flex flex-wrap gap-2">
                          {propiedadDetalle.amenidades.map((am) => (
                            <span
                              key={am}
                              className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold"
                            >
                              ✓ {am}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                        <div className="flex items-center justify-between">
                          <h2 className="font-extrabold text-lg text-[#0B192C]">
                            Ubicación en Mapa
                          </h2>
                          <a
                            href={propiedadDetalle.mapsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-bold text-amber-700 hover:underline inline-flex items-center gap-1"
                          >
                            Abrir en Google Maps <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                        <div className="rounded-xl overflow-hidden border border-slate-200 h-72">
                          <iframe
                            title="Mapa de ubicación"
                            src={buildOsmEmbedUrl(propiedadDetalle.lat, propiedadDetalle.lng)}
                            className="w-full h-full border-0"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 sticky top-24">
                        <div className="border-b pb-4">
                          <div className="font-extrabold text-base text-[#0B192C]">
                            {brandConfig.nombre}
                          </div>
                          <div className="text-xs text-slate-600 mt-1">
                            Tel: {brandConfig.telefono}
                          </div>
                          <div className="text-xs text-slate-600">
                            {brandConfig.correo}
                          </div>
                        </div>

                        <a
                          href={`https://wa.me/52${brandConfig.telefono.replace(
                            /\D/g,
                            ""
                          )}?text=${encodeURIComponent(
                            `Hola ${brandConfig.nombre}, me interesa recibir información sobre la propiedad ${propiedadDetalle.clave}: "${propiedadDetalle.titulo}".`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-sm font-extrabold shadow"
                        >
                          <Phone className="w-4 h-4" /> Contactar por WhatsApp
                        </a>

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            setVisitaEnviada(true);
                          }}
                          className="space-y-3 pt-2 border-t text-xs"
                        >
                          <div className="font-bold text-sm text-[#0B192C] flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-amber-700" /> Agendar Visita
                          </div>
                          <input
                            type="text"
                            required
                            placeholder="Tu nombre completo"
                            value={solicitudVisita.nombre}
                            onChange={(e) =>
                              setSolicitudVisita({ ...solicitudVisita, nombre: e.target.value })
                            }
                            className="w-full border rounded-lg px-3 py-2"
                          />
                          <input
                            type="tel"
                            required
                            placeholder="Tu teléfono / WhatsApp"
                            value={solicitudVisita.telefono}
                            onChange={(e) =>
                              setSolicitudVisita({ ...solicitudVisita, telefono: e.target.value })
                            }
                            className="w-full border rounded-lg px-3 py-2"
                          />
                          <input
                            type="date"
                            value={solicitudVisita.fecha}
                            onChange={(e) =>
                              setSolicitudVisita({ ...solicitudVisita, fecha: e.target.value })
                            }
                            className="w-full border rounded-lg px-3 py-2"
                          />
                          <button
                            type="submit"
                            className="w-full bg-[#0B192C] text-[#D4AF37] py-2.5 rounded-xl font-bold hover:bg-slate-800"
                          >
                            Solicitar Cita
                          </button>
                          {visitaEnviada && (
                            <p className="text-emerald-700 font-semibold">
                              ✓ Solicitud registrada. Nos pondremos en contacto contigo a la brevedad.
                            </p>
                          )}
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Hero Buscador */}
                  <section className="bg-[#0B192C] text-white py-9 px-4 sm:px-6 border-b border-amber-500/30">
                    <div className="max-w-7xl mx-auto space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                            Propiedades en Venta y Renta • Tijuana, Baja California
                          </span>
                          <h1 className="text-2xl sm:text-3xl font-extrabold">
                            Encuentra tu próxima casa o terreno en Tijuana
                          </h1>
                        </div>
                        <button
                          type="button"
                          onClick={() => setVistaPublica("vender")}
                          className="bg-white/10 hover:bg-white/20 border border-amber-400/50 text-[#D4AF37] px-4 py-2 rounded-xl text-xs font-bold"
                        >
                          ¿Quieres vender o rentar tu propiedad? Clic aquí →
                        </button>
                      </div>

                      <div className="bg-white text-slate-900 p-3.5 rounded-2xl shadow-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 text-xs">
                        <select
                          value={filtrosProp.operacion}
                          onChange={(e) =>
                            setFiltrosProp({ ...filtrosProp, operacion: e.target.value })
                          }
                          className="border border-slate-300 rounded-xl px-3 py-2.5 font-semibold"
                        >
                          <option value="Todas">Operación (Todas)</option>
                          <option value="Venta">En Venta</option>
                          <option value="Renta">En Renta</option>
                        </select>

                        <select
                          value={filtrosProp.tipoInmueble}
                          onChange={(e) =>
                            setFiltrosProp({ ...filtrosProp, tipoInmueble: e.target.value })
                          }
                          className="border border-slate-300 rounded-xl px-3 py-2.5 font-semibold"
                        >
                          <option value="Todos">Tipo (Casa / Terreno)</option>
                          <option value="Casa">Casa</option>
                          <option value="Terreno">Terreno</option>
                        </select>

                        <select
                          value={filtrosProp.municipio}
                          onChange={(e) =>
                            setFiltrosProp({ ...filtrosProp, municipio: e.target.value })
                          }
                          className="border border-slate-300 rounded-xl px-3 py-2.5 font-semibold"
                        >
                          <option value="Todos">Municipio (Todos)</option>
                          {MUNICIPIOS_BC.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>

                        <select
                          value={filtrosProp.recamarasMin}
                          onChange={(e) =>
                            setFiltrosProp({ ...filtrosProp, recamarasMin: e.target.value })
                          }
                          className="border border-slate-300 rounded-xl px-3 py-2.5 font-semibold"
                        >
                          <option value="Todas">Recámaras (Todas)</option>
                          <option value="2">2+ Recámaras</option>
                          <option value="3">3+ Recámaras</option>
                        </select>

                        <input
                          type="text"
                          placeholder="Colonia o zona (Ej. Casa Blanca)..."
                          value={filtrosProp.colonia}
                          onChange={(e) =>
                            setFiltrosProp({ ...filtrosProp, colonia: e.target.value })
                          }
                          className="border border-slate-300 rounded-xl px-3 py-2.5"
                        />

                        <select
                          value={ordenPropiedades}
                          onChange={(e) => setOrdenPropiedades(e.target.value)}
                          className="border border-slate-300 rounded-xl px-3 py-2.5 font-bold bg-slate-50"
                        >
                          <option value="recientes">Ordenar: Más recientes</option>
                          <option value="precio_asc">Precio: Menor a mayor</option>
                          <option value="precio_desc">Precio: Mayor a menor</option>
                          <option value="m2_desc">Superficie: Mayor m²</option>
                        </select>
                      </div>
                    </div>
                  </section>

                  <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs sm:text-sm font-semibold text-slate-700">
                        Mostrando{" "}
                        <strong className="text-[#0B192C]">
                          {propiedadesPublicasFiltradas.length}
                        </strong>{" "}
                        propiedades disponibles
                      </div>

                      <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 shadow-sm text-xs font-bold">
                        <button
                          type="button"
                          onClick={() => setVistaCatalogo("mapa")}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg ${
                            vistaCatalogo === "mapa"
                              ? "bg-[#0B192C] text-[#D4AF37]"
                              : "text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          <MapIcon className="w-3.5 h-3.5" /> Lista + Mapa
                        </button>
                        <button
                          type="button"
                          onClick={() => setVistaCatalogo("cuadricula")}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg ${
                            vistaCatalogo === "cuadricula"
                              ? "bg-[#0B192C] text-[#D4AF37]"
                              : "text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          <LayoutGrid className="w-3.5 h-3.5" /> Cuadrícula
                        </button>
                      </div>
                    </div>

                    {vistaCatalogo === "mapa" ? (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-7 space-y-4">
                          {propiedadesPublicasFiltradas.map((prop) => {
                            const esTerreno = prop.tipoInmueble === "Terreno";
                            return (
                              <div
                                key={prop.id}
                                onMouseEnter={() =>
                                  setMapaCentro({
                                    lat: prop.lat,
                                    lng: prop.lng,
                                    label: `${prop.titulo} (${prop.colonia})`,
                                  })
                                }
                                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-[#D4AF37] transition grid grid-cols-1 sm:grid-cols-12"
                              >
                                <div
                                  onClick={() => setPropiedadDetalleId(prop.id)}
                                  className="sm:col-span-5 relative cursor-pointer"
                                >
                                  <img
                                    src={prop.fotos[0]}
                                    alt={prop.titulo}
                                    className="w-full h-48 sm:h-full object-cover"
                                  />
                                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#0B192C] text-[#D4AF37]">
                                    {prop.tipoInmueble} • {prop.operacion}
                                  </span>
                                </div>

                                <div className="sm:col-span-7 p-4 flex flex-col justify-between space-y-3">
                                  <div className="space-y-1.5">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-lg font-extrabold text-[#0B192C]">
                                        ${Number(prop.precio).toLocaleString("es-MX")} MXN
                                        {prop.operacion === "Renta" && (
                                          <span className="text-xs font-normal text-slate-500">
                                            {" "}
                                            / mes
                                          </span>
                                        )}
                                      </span>
                                      <span className="text-[11px] font-mono text-slate-400">
                                        {prop.clave}
                                      </span>
                                    </div>

                                    <h2
                                      onClick={() => setPropiedadDetalleId(prop.id)}
                                      className="font-bold text-sm sm:text-base text-slate-900 hover:text-amber-700 cursor-pointer"
                                    >
                                      {prop.titulo}
                                    </h2>

                                    <p className="text-xs text-slate-600 flex items-center gap-1">
                                      <MapPin className="w-3.5 h-3.5 text-amber-700" />
                                      {prop.colonia}, {prop.municipio}, B.C.
                                    </p>

                                    <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-700 font-medium">
                                      <span>📐 {prop.terrenoM2} m² terreno</span>
                                      {!esTerreno && (
                                        <>
                                          <span>🏠 {prop.construccionM2} m² const.</span>
                                          <span>🛏️ {prop.recamaras} rec.</span>
                                          <span>🚿 {prop.banos} baños</span>
                                        </>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
                                    <button
                                      type="button"
                                      onClick={() => setPropiedadDetalleId(prop.id)}
                                      className="bg-[#0B192C] hover:bg-slate-800 text-[#D4AF37] px-3.5 py-1.5 rounded-xl text-xs font-bold"
                                    >
                                      Ver Ficha Completa
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setMapaCentro({
                                          lat: prop.lat,
                                          lng: prop.lng,
                                          label: `${prop.titulo} (${prop.colonia})`,
                                        })
                                      }
                                      className="text-xs font-semibold text-slate-600 hover:text-[#0B192C] underline"
                                    >
                                      Ubicar en mapa
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className="lg:col-span-5 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm sticky top-24 space-y-2.5">
                          <div className="flex items-center justify-between px-1">
                            <div className="text-xs font-bold text-[#0B192C] truncate">
                              📍 {mapaCentro.label}
                            </div>
                            <a
                              href={`https://maps.google.com/?q=${mapaCentro.lat},${mapaCentro.lng}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[11px] font-bold text-amber-700 hover:underline whitespace-nowrap"
                            >
                              Google Maps ↗
                            </a>
                          </div>
                          <div className="rounded-xl overflow-hidden border border-slate-200 h-[500px]">
                            <iframe
                              title="Mapa de propiedades Tijuana"
                              src={buildOsmEmbedUrl(mapaCentro.lat, mapaCentro.lng)}
                              className="w-full h-full border-0"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {propiedadesPublicasFiltradas.map((prop) => {
                          const esTerreno = prop.tipoInmueble === "Terreno";
                          return (
                            <div
                              key={prop.id}
                              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                            >
                              <div
                                onClick={() => setPropiedadDetalleId(prop.id)}
                                className="relative cursor-pointer"
                              >
                                <img
                                  src={prop.fotos[0]}
                                  alt={prop.titulo}
                                  className="w-full h-52 object-cover"
                                />
                                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-[#0B192C] text-[#D4AF37]">
                                  {prop.tipoInmueble} en {prop.operacion}
                                </span>
                              </div>

                              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                                <div className="space-y-2">
                                  <div className="text-lg font-extrabold text-[#0B192C]">
                                    ${Number(prop.precio).toLocaleString("es-MX")} MXN
                                  </div>
                                  <h3
                                    onClick={() => setPropiedadDetalleId(prop.id)}
                                    className="font-bold text-base text-slate-900 hover:text-amber-700 cursor-pointer"
                                  >
                                    {prop.titulo}
                                  </h3>
                                  <p className="text-xs text-slate-600 flex items-center gap-1">
                                    <MapPin className="w-3.5 h-3.5 text-amber-700" />
                                    {prop.colonia}, {prop.municipio}, B.C.
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    Terreno {prop.terrenoM2} m²
                                    {!esTerreno &&
                                      ` • Const. ${prop.construccionM2} m² • ${prop.recamaras} Rec. • ${prop.banos} Baños`}
                                  </p>
                                </div>

                                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                                  <button
                                    type="button"
                                    onClick={() => setPropiedadDetalleId(prop.id)}
                                    className="bg-[#0B192C] hover:bg-slate-800 text-[#D4AF37] px-4 py-2 rounded-xl text-xs font-bold"
                                  >
                                    Ver Detalles
                                  </button>
                                  <a
                                    href={`https://wa.me/52${brandConfig.telefono.replace(
                                      /\D/g,
                                      ""
                                    )}?text=${encodeURIComponent(
                                      `Hola ${brandConfig.nombre}, me interesa "${prop.titulo}".`
                                    )}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-xs font-bold text-emerald-700 hover:underline"
                                  >
                                    WhatsApp
                                  </a>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {/* 2. SECCIÓN: QUIERO VENDER / RENTAR MI PROPIEDAD (FORMULARIO COMPLETO DE CAPTACIÓN) */}
          {vistaPublica === "vender" && (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
              <div className="bg-[#0B192C] text-white p-7 rounded-2xl shadow-lg space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Promoción Inmobiliaria Profesional • {brandConfig.nombre}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold">
                  ¿Deseas Vender o Rentar tu Propiedad en Tijuana o Baja California?
                </h1>
                <p className="text-xs sm:text-sm text-slate-200">
                  Compártenos los datos de tu inmueble y situación documental. Realizamos un análisis comparativo de mercado y te acompañamos hasta el cierre en notaría.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCaptacionesPropietarios([
                    {
                      id: Date.now(),
                      fecha: new Date().toLocaleDateString("es-MX"),
                      ...formVender,
                    },
                    ...captacionesPropietarios,
                  ]);
                  setEnviadoVender(true);
                }}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5"
              >
                <h2 className="font-extrabold text-lg text-[#0B192C] border-b pb-2">
                  1. Datos de Contacto del Propietario
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formVender.nombrePropietario}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          nombrePropietario: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formVender.telefono}
                      onChange={(e) =>
                        setFormVender({ ...formVender, telefono: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      value={formVender.correo}
                      onChange={(e) =>
                        setFormVender({ ...formVender, correo: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                </div>

                <h2 className="font-extrabold text-lg text-[#0B192C] border-b pb-2 pt-2">
                  2. Situación Jurídica y Documentación
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      ¿Cuenta con Título / Escritura? *
                    </label>
                    <select
                      value={formVender.tieneTitulo}
                      onChange={(e) =>
                        setFormVender({ ...formVender, tieneTitulo: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1 font-semibold"
                    >
                      <option>Sí, escritura inscrita en RPPC</option>
                      <option>Sí, título de propiedad / cesión en trámite</option>
                      <option>En proceso de sucesión / intestado</option>
                      <option>No cuenta con escritura aún</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Estado de Gravamen / Hipoteca
                    </label>
                    <select
                      value={formVender.estadoGravamen}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          estadoGravamen: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    >
                      <option>Libre de gravamen</option>
                      <option>Con hipoteca Infonavit vigente</option>
                      <option>Con hipoteca bancaria vigente</option>
                      <option>Otro gravamen / embargo</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Pagos de Predial, Agua y Luz
                    </label>
                    <select
                      value={formVender.adeudosServicios}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          adeudosServicios: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    >
                      <option>Al corriente en Predial, Agua y Luz</option>
                      <option>Tiene adeudo parcial de predial o agua</option>
                      <option>Por verificar</option>
                    </select>
                  </div>
                </div>

                <h2 className="font-extrabold text-lg text-[#0B192C] border-b pb-2 pt-2">
                  3. Características y Ubicación de la Propiedad
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Operación Deseada
                    </label>
                    <select
                      value={formVender.operacionDeseada}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          operacionDeseada: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1 font-bold"
                    >
                      <option value="Venta">Vender mi propiedad</option>
                      <option value="Renta">Rentar mi propiedad</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Tipo de Propiedad
                    </label>
                    <select
                      value={formVender.tipoPropiedad}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          tipoPropiedad: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    >
                      <option>Casa</option>
                      <option>Departamento</option>
                      <option>Terreno</option>
                      <option>Local / Bodega Comercial</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Municipio
                    </label>
                    <select
                      value={formVender.municipio}
                      onChange={(e) =>
                        setFormVender({ ...formVender, municipio: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    >
                      {MUNICIPIOS_BC.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Colonia / Fraccionamiento *
                    </label>
                    <input
                      type="text"
                      required
                      value={formVender.colonia}
                      onChange={(e) =>
                        setFormVender({ ...formVender, colonia: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-700">
                      Calle o Referencia de Ubicación
                    </label>
                    <input
                      type="text"
                      value={formVender.direccionAproximada}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          direccionAproximada: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Superficie Terreno (m²)
                    </label>
                    <input
                      type="number"
                      value={formVender.terrenoM2}
                      onChange={(e) =>
                        setFormVender({ ...formVender, terrenoM2: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Superficie Construcción (m²)
                    </label>
                    <input
                      type="number"
                      value={formVender.construccionM2}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          construccionM2: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Precio Estimado Pretendido (MXN)
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. $2,200,000"
                      value={formVender.precioEstimado}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          precioEstimado: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Recámaras
                    </label>
                    <input
                      type="number"
                      value={formVender.recamaras}
                      onChange={(e) =>
                        setFormVender({ ...formVender, recamaras: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Baños
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={formVender.banos}
                      onChange={(e) =>
                        setFormVender({ ...formVender, banos: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      ¿Aceptaría Créditos?
                    </label>
                    <select
                      value={formVender.aceptaCreditos}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          aceptaCreditos: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    >
                      <option>Sí (Infonavit / Bancario / Contado)</option>
                      <option>Solo Bancario o Contado</option>
                      <option>Solo Contado</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label className="text-xs font-semibold text-slate-700">
                      Equipamiento, remodelaciones o detalles adicionales
                    </label>
                    <textarea
                      rows={3}
                      value={formVender.comentarios}
                      onChange={(e) =>
                        setFormVender({
                          ...formVender,
                          comentarios: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                </div>

                {enviadoVender && (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 font-semibold">
                    ✓ ¡Gracias! Hemos recibido los datos de tu propiedad. Nuestro equipo de {brandConfig.nombre} revisará la información y te contactará para agendar una valoración.
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#0B192C] text-[#D4AF37] px-8 py-3 rounded-xl text-sm font-extrabold hover:bg-slate-800"
                >
                  Enviar Datos de mi Propiedad
                </button>
              </form>
            </div>
          )}

          {/* 3. SECCIÓN: REGISTRO DE ASESORES Y COLABORADORES (PENDIENTE DE AUTORIZACIÓN) */}
          {vistaPublica === "registro" && (
            <div className="max-w-xl mx-auto px-4 sm:px-6 pt-10">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md space-y-5">
                <div className="border-b pb-4 space-y-1">
                  <span className="text-xs font-bold uppercase text-amber-700">
                    Únete al Equipo • {brandConfig.nombre}
                  </span>
                  <h1 className="text-2xl font-extrabold text-[#0B192C]">
                    Registro de Asesores y Colaboradores
                  </h1>
                  <p className="text-xs text-slate-600">
                    Completa tus datos para solicitar tu cuenta. Una vez enviada, la Directora revisará y autorizará tu acceso y permisos.
                  </p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (
                      !formRegistroAsesor.nombre.trim() ||
                      !formRegistroAsesor.usuario.trim() ||
                      !formRegistroAsesor.contrasena.trim()
                    )
                      return;

                    const existe = asesores.some(
                      (a) =>
                        a.usuario.toLowerCase() ===
                        formRegistroAsesor.usuario.trim().toLowerCase()
                    );
                    if (existe) {
                      setRegistroEnviadoMsg(
                        "Ese nombre de usuario ya está en uso. Elige otro usuario."
                      );
                      return;
                    }

                    setAsesores([
                      ...asesores,
                      {
                        id: Date.now(),
                        nombre: formRegistroAsesor.nombre.trim(),
                        rol: formRegistroAsesor.rol,
                        telefono: formRegistroAsesor.telefono.trim(),
                        correo: formRegistroAsesor.correo.trim(),
                        usuario: formRegistroAsesor.usuario.trim(),
                        contrasena: formRegistroAsesor.contrasena,
                        estatus: "Pendiente",
                        permisos: {
                          puedePublicar: true,
                          puedeVerCrm: false,
                          puedeVerComisiones: false,
                          puedeVerFormatos: false,
                        },
                      },
                    ]);

                    setRegistroEnviadoMsg(
                      "✓ Solicitud de registro enviada correctamente. Tu cuenta quedará activa en cuanto sea autorizada por la Directora."
                    );
                    setFormRegistroAsesor({
                      nombre: "",
                      rol: "Asesor",
                      telefono: "",
                      correo: "",
                      usuario: "",
                      contrasena: "",
                    });
                  }}
                  className="space-y-3 text-sm"
                >
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formRegistroAsesor.nombre}
                      onChange={(e) =>
                        setFormRegistroAsesor({
                          ...formRegistroAsesor,
                          nombre: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Perfil Solicitado
                      </label>
                      <select
                        value={formRegistroAsesor.rol}
                        onChange={(e) =>
                          setFormRegistroAsesor({
                            ...formRegistroAsesor,
                            rol: e.target.value,
                          })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1 font-semibold"
                      >
                        <option value="Asesor">Asesor Inmobiliario</option>
                        <option value="Colaborador">Colaborador Operativo</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formRegistroAsesor.telefono}
                        onChange={(e) =>
                          setFormRegistroAsesor({
                            ...formRegistroAsesor,
                            telefono: e.target.value,
                          })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      value={formRegistroAsesor.correo}
                      onChange={(e) =>
                        setFormRegistroAsesor({
                          ...formRegistroAsesor,
                          correo: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Usuario deseado *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. juan.perez"
                        value={formRegistroAsesor.usuario}
                        onChange={(e) =>
                          setFormRegistroAsesor({
                            ...formRegistroAsesor,
                            usuario: e.target.value,
                          })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Contraseña *
                      </label>
                      <div className="relative mt-1">
                        <input
                          type={verPassRegistro ? "text" : "password"}
                          required
                          value={formRegistroAsesor.contrasena}
                          onChange={(e) =>
                            setFormRegistroAsesor({
                              ...formRegistroAsesor,
                              contrasena: e.target.value,
                            })
                          }
                          className="w-full border rounded-lg px-3 py-2 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setVerPassRegistro(!verPassRegistro)}
                          className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-800"
                        >
                          {verPassRegistro ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {registroEnviadoMsg && (
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 font-semibold">
                      {registroEnviadoMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#0B192C] text-[#D4AF37] py-3 rounded-xl font-extrabold hover:bg-slate-800"
                  >
                    Enviar Solicitud de Registro
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* 4. SECCIONES LEGALES PÚBLICAS (EDITABLES POR LA DIRECTORA) */}
          {["derechos", "etica", "privacidad"].includes(vistaPublica) && (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 space-y-5">
              <button
                type="button"
                onClick={() => setVistaPublica("comprar")}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#0B192C] bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" /> Volver al inicio
              </button>

              <div className="bg-white p-7 sm:p-10 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase">
                  {vistaPublica === "derechos" && (
                    <>
                      <FileCheck2 className="w-4 h-4" /> Marco de Protección al Consumidor
                    </>
                  )}
                  {vistaPublica === "etica" && (
                    <>
                      <Scale className="w-4 h-4" /> Normativa Interna de Conducta
                    </>
                  )}
                  {vistaPublica === "privacidad" && (
                    <>
                      <ShieldAlert className="w-4 h-4" /> Protección de Datos Personales
                    </>
                  )}
                </div>

                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800">
                  {vistaPublica === "derechos" && textosLegales.derechosConsumidor}
                  {vistaPublica === "etica" && textosLegales.codigoEtica}
                  {vistaPublica === "privacidad" && textosLegales.avisoPrivacidad}
                </pre>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================
          PERFIL PRIVADO (DIRECTORA Y ASESORES AUTORIZADOS)
         ============================================================ */}
      {esPrivado && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-7">
          {/* 1. PROPIEDADES Y PUBLICACIÓN CON EXTRACCIÓN DE GOOGLE MAPS */}
          {tab === "propiedades" && (
            <div className="space-y-6">
              {puedePublicarProp ? (
                <form
                  onSubmit={agregarPropiedad}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                    <h2 className="font-bold text-lg text-[#0B192C]">
                      Publicar Nueva Propiedad (Casa o Terreno)
                    </h2>
                    <span className="text-xs text-slate-600 font-semibold">
                      Publicando como: {nombreQuienPublica}
                    </span>
                  </div>

                  {estadoFbAuto && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      {estadoFbAuto}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Tipo de Inmueble
                      </label>
                      <select
                        value={nuevaProp.tipoInmueble}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, tipoInmueble: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1 font-bold"
                      >
                        <option value="Casa">Casa</option>
                        <option value="Terreno">Terreno</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Operación
                      </label>
                      <select
                        value={nuevaProp.operacion}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, operacion: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      >
                        <option value="Venta">Venta</option>
                        <option value="Renta">Renta</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Municipio
                      </label>
                      <select
                        value={nuevaProp.municipio}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, municipio: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      >
                        {MUNICIPIOS_BC.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Colonia
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Casa Blanca, El Florido..."
                        value={nuevaProp.colonia}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, colonia: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="text-xs font-semibold text-slate-700">
                        Título de la Propiedad
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Título descriptivo"
                        value={nuevaProp.titulo}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, titulo: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Precio (MXN)
                      </label>
                      <input
                        type="number"
                        value={nuevaProp.precio}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, precio: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Terreno (m²)
                      </label>
                      <input
                        type="number"
                        value={nuevaProp.terrenoM2}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, terrenoM2: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>

                    {nuevaProp.tipoInmueble !== "Terreno" && (
                      <>
                        <div>
                          <label className="text-xs font-semibold text-slate-700">
                            Construcción (m²)
                          </label>
                          <input
                            type="number"
                            value={nuevaProp.construccionM2}
                            onChange={(e) =>
                              setNuevaProp({
                                ...nuevaProp,
                                construccionM2: e.target.value,
                              })
                            }
                            className="w-full border rounded-lg px-3 py-2 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-700">
                            Recámaras
                          </label>
                          <input
                            type="number"
                            value={nuevaProp.recamaras}
                            onChange={(e) =>
                              setNuevaProp({
                                ...nuevaProp,
                                recamaras: e.target.value,
                              })
                            }
                            className="w-full border rounded-lg px-3 py-2 mt-1"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-700">
                            Baños
                          </label>
                          <input
                            type="number"
                            step="0.5"
                            value={nuevaProp.banos}
                            onChange={(e) =>
                              setNuevaProp({ ...nuevaProp, banos: e.target.value })
                            }
                            className="w-full border rounded-lg px-3 py-2 mt-1"
                          />
                        </div>
                      </>
                    )}

                    {/* Campo para pegar enlace de Google Maps y extraer latitud/longitud */}
                    <div className="md:col-span-2">
                      <label className="text-xs font-semibold text-slate-700">
                        Pegar Enlace de Google Maps (Extrae coordenadas automáticamente)
                      </label>
                      <input
                        type="url"
                        placeholder="https://www.google.com/maps/@32.49817,-116.94619,15z..."
                        value={nuevaProp.googleMapsLink}
                        onChange={(e) =>
                          manejarCambioEnlaceGoogleMaps(e.target.value)
                        }
                        className="w-full border border-amber-300 rounded-lg px-3 py-2 mt-1 bg-amber-50/40"
                      />
                      {avisoCoordsExtraidas && (
                        <p className="text-[11px] text-amber-800 mt-1 font-medium">
                          {avisoCoordsExtraidas}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Latitud (Auto / Manual)
                      </label>
                      <input
                        type="number"
                        step="0.00001"
                        value={nuevaProp.lat}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, lat: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700">
                        Longitud (Auto / Manual)
                      </label>
                      <input
                        type="number"
                        step="0.00001"
                        value={nuevaProp.lng}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, lng: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="text-xs font-semibold text-slate-700">
                        URL Foto Principal
                      </label>
                      <input
                        type="text"
                        placeholder="https://..."
                        value={nuevaProp.fotoUrl}
                        onChange={(e) =>
                          setNuevaProp({ ...nuevaProp, fotoUrl: e.target.value })
                        }
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <label className="inline-flex items-center gap-1.5 text-xs font-medium">
                      <input
                        type="checkbox"
                        checked={nuevaProp.visiblePublico}
                        onChange={(e) =>
                          setNuevaProp({
                            ...nuevaProp,
                            visiblePublico: e.target.checked,
                          })
                        }
                      />
                      Publicar en Portal Público (Lista + Mapa)
                    </label>
                    <button
                      type="submit"
                      className="bg-[#0B192C] text-[#D4AF37] px-6 py-2.5 rounded-xl text-sm font-extrabold hover:bg-slate-800"
                    >
                      + Publicar Propiedad
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  Tu cuenta actualmente solo tiene permisos de consulta. Solicita permiso de publicación a la Directora si necesitas subir propiedades.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {propiedades.map((prop) => (
                  <div
                    key={prop.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
                  >
                    <img
                      src={prop.fotos[0]}
                      alt={prop.titulo}
                      className="w-full h-44 object-cover"
                    />
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-[#0B192C]">
                            {prop.tipoInmueble} • {prop.operacion}
                          </span>
                          <span className="text-amber-700">
                            ${Number(prop.precio).toLocaleString("es-MX")} MXN
                          </span>
                        </div>
                        <h3 className="font-bold text-base text-[#0B192C] mt-1">
                          {prop.titulo}
                        </h3>
                        <p className="text-xs text-slate-600">
                          {prop.colonia}, {prop.municipio} • Coords: {prop.lat}, {prop.lng} • Publicó:{" "}
                          <strong>{prop.asesorPublicador}</strong>
                        </p>
                      </div>
                      <div className="flex gap-2 pt-2 border-t">
                        <button
                          type="button"
                          onClick={() =>
                            copiarTexto(generarCopyPropiedad(prop), prop.id)
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B192C] text-xs font-bold"
                        >
                          <Copy className="w-3.5 h-3.5" />{" "}
                          {copiadoId === prop.id ? "Copiado" : "Copiar Texto"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. ACM + COMISIÓN COMPARTIDA */}
          {tab === "calculadoras" && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0B192C]">
                    ACM PDF y Comisión Compartida
                  </h2>
                  <p className="text-xs text-slate-500">{brandConfig.nombre}</p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 bg-[#0B192C] text-[#D4AF37] px-4 py-2.5 rounded-xl text-xs font-bold"
                >
                  <Printer className="w-4 h-4" /> Imprimir / PDF
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border">
                  <span className="text-xs text-slate-500">Valor Físico Base</span>
                  <div className="text-xl font-extrabold text-[#0B192C]">
                    ${valorFisicoBase.toLocaleString("es-MX")} MXN
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border">
                  <span className="text-xs text-slate-500">Promedio m² Similares</span>
                  <div className="text-xl font-extrabold text-[#0B192C]">
                    ${promedioM2ConstruccionSimilares.toLocaleString("es-MX")} MXN/m²
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0B192C] text-white">
                  <span className="text-xs text-slate-300">Valor Mercado Sugerido</span>
                  <div className="text-2xl font-extrabold text-[#D4AF37]">
                    ${valorMercadoSugerido.toLocaleString("es-MX")} MXN
                  </div>
                </div>
              </div>

              {puedeVerComisiones && (
                <div className="p-5 rounded-2xl bg-amber-50 border border-amber-300 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-[#0B192C] flex items-center gap-2">
                      <Handshake className="w-4 h-4 text-amber-800" /> Honorarios y
                      Comisión Compartida
                    </h3>
                    <label className="flex items-center gap-2 text-xs font-bold">
                      <input
                        type="checkbox"
                        checked={acm.compartirComision}
                        onChange={(e) =>
                          setAcm({ ...acm, compartirComision: e.target.checked })
                        }
                      />
                      Activar Comisión Compartida
                    </label>
                  </div>

                  {acm.compartirComision && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-white border border-amber-200 text-xs">
                      <div>
                        <label className="font-semibold block">
                          Asesor / Inmobiliaria Aliada
                        </label>
                        <input
                          type="text"
                          value={acm.colegaCompartidaNombre}
                          onChange={(e) =>
                            setAcm({
                              ...acm,
                              colegaCompartidaNombre: e.target.value,
                            })
                          }
                          className="w-full border rounded-lg px-2.5 py-1.5 mt-1"
                        />
                      </div>
                      <div>
                        <label className="font-semibold block">
                          % para Asesor / Aliado ({pctColega}% / {pctVision}%)
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={acm.pctCompartidoColega}
                          onChange={(e) =>
                            setAcm({
                              ...acm,
                              pctCompartidoColega: Number(e.target.value),
                            })
                          }
                          className="w-full border rounded-lg px-2.5 py-1.5 mt-1 font-bold"
                        />
                      </div>
                      <div className="flex flex-col justify-center bg-slate-50 p-2.5 rounded-lg">
                        <span>
                          {brandConfig.nombre} ({pctVision}%):{" "}
                          <strong>${montoCompartidoVision.toLocaleString("es-MX")}</strong>
                        </span>
                        <span>
                          {acm.colegaCompartidaNombre} ({pctColega}%):{" "}
                          <strong>${montoCompartidoColega.toLocaleString("es-MX")}</strong>
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="text-xs font-bold text-[#0B192C]">
                    Total Honorarios + IVA ({acm.ivaFronteraPct}%): $
                    {comisionTotalConIva.toLocaleString("es-MX")} MXN
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. FORMATOS PRIVADOS */}
          {tab === "formatos" && puedeVerFormatos && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-bold text-base text-[#0B192C]">
                  Formatos Privados Editables
                </h2>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setMostrarNuevoFormato(!mostrarNuevoFormato)}
                    className="inline-flex items-center gap-1 bg-amber-500 text-[#0B192C] px-3 py-2 rounded-lg text-xs font-bold"
                  >
                    <FilePlus2 className="w-4 h-4" /> Nuevo Formato
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="bg-[#0B192C] text-white px-3.5 py-2 rounded-lg text-xs font-bold"
                  >
                    Imprimir / PDF
                  </button>
                </div>
              </div>

              {mostrarNuevoFormato && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!nuevoFormatoForm.titulo.trim()) return;
                    const t = nuevoFormatoForm.titulo.trim();
                    setFormatosPersonalizados((prev) => ({
                      ...prev,
                      [t]: nuevoFormatoForm.cuerpo,
                    }));
                    setFormatoActivo(t);
                    setMostrarNuevoFormato(false);
                  }}
                  className="p-4 rounded-xl bg-amber-50 border border-amber-300 space-y-2"
                >
                  <input
                    type="text"
                    required
                    placeholder="Nombre del formato"
                    value={nuevoFormatoForm.titulo}
                    onChange={(e) =>
                      setNuevoFormatoForm({
                        ...nuevoFormatoForm,
                        titulo: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                  />
                  <textarea
                    rows={4}
                    required
                    value={nuevoFormatoForm.cuerpo}
                    onChange={(e) =>
                      setNuevoFormatoForm({
                        ...nuevoFormatoForm,
                        cuerpo: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-xs font-mono bg-white"
                  />
                  <button
                    type="submit"
                    className="bg-[#0B192C] text-white px-4 py-1.5 rounded-lg text-xs font-bold"
                  >
                    Guardar Formato
                  </button>
                </form>
              )}

              <select
                value={formatoActivo}
                onChange={(e) => setFormatoActivo(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm font-bold"
              >
                {todosLosFormatos.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>

              <pre className="whitespace-pre-wrap font-sans text-sm bg-slate-50 p-5 rounded-xl border">
                {renderTextoFormato()}
              </pre>
            </div>
          )}

          {/* 4. CRM & PERFILAMIENTO MUO */}
          {tab === "crm" && puedeVerCrm && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <h2 className="font-bold text-lg text-[#0B192C]">
                CRM & Perfilamiento MUO Infonavit 2026
              </h2>
              {prospectos.map((p) => {
                const d = calcularDiagnosticoMuo(p.perfilMuo);
                return (
                  <div key={p.id} className="p-4 rounded-xl bg-slate-50 border">
                    <div className="font-bold text-[#0B192C]">
                      {p.nombre} • {d.puntosTotales} pts MUO • DTI {d.dtiPct}%
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 5. DIRECTORIOS */}
          {tab === "directorios" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {directorio.map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-2xl border space-y-1">
                  <div className="text-xs font-bold text-amber-700">
                    {item.categoria} • {item.registro}
                  </div>
                  <div className="font-bold text-[#0B192C]">{item.nombre}</div>
                  <div className="text-xs text-slate-600">{item.direccion}</div>
                  <div className="text-xs font-semibold">Tel: {item.telefono}</div>
                </div>
              ))}
            </div>
          )}

          {/* 6. SOLICITUDES DE PROPIETARIOS QUE QUIEREN VENDER / RENTAR */}
          {tab === "captaciones" && esDirectora && (
            <div className="space-y-4">
              <h2 className="font-extrabold text-lg text-[#0B192C]">
                Propietarios Interesados en Vender o Rentar ({captacionesPropietarios.length})
              </h2>
              {captacionesPropietarios.length === 0 ? (
                <div className="bg-white p-6 rounded-2xl border text-xs text-slate-500">
                  Aún no hay solicitudes registradas desde la pestaña pública "Quiero Vender / Rentar mi Propiedad".
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {captacionesPropietarios.map((cap) => (
                    <div
                      key={cap.id}
                      className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0B192C] text-[#D4AF37] font-bold">
                          {cap.operacionDeseada} • {cap.tipoPropiedad}
                        </span>
                        <span className="text-slate-400">{cap.fecha}</span>
                      </div>
                      <div className="font-extrabold text-sm text-[#0B192C]">
                        {cap.nombrePropietario} • 📞 {cap.telefono}
                      </div>
                      <div>
                        <strong>Ubicación:</strong> {cap.colonia}, {cap.municipio} ({cap.direccionAproximada || "Sin calle"})
                      </div>
                      <div>
                        <strong>Título / Escritura:</strong> {cap.tieneTitulo}
                      </div>
                      <div>
                        <strong>Gravamen / Adeudos:</strong> {cap.estadoGravamen} • {cap.adeudosServicios}
                      </div>
                      <div>
                        <strong>Superficie y Precio:</strong> Terreno {cap.terrenoM2 || "N/D"} m² • Const. {cap.construccionM2 || "N/D"} m² • Pretendido: {cap.precioEstimado || "Por valuar"}
                      </div>
                      {cap.comentarios && (
                        <p className="p-2 rounded bg-slate-50 text-slate-700">
                          {cap.comentarios}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 7. PANEL DE DIRECTORA: AUTORIZAR ASESORES, PERMISOS, CONTACTO Y LEGALES */}
          {tab === "visibilidad" && esDirectora && (
            <div className="space-y-6">
              {/* Autorización de registros y edición de permisos */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                  <h2 className="font-extrabold text-base text-[#0B192C] flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-amber-700" /> Autorización de Asesores, Colaboradores y Permisos
                  </h2>
                  <span className="text-xs text-slate-500">
                    Solo tú puedes autorizar nuevos registros y definir sus permisos
                  </span>
                </div>

                <div className="space-y-3">
                  {asesores.map((a) => (
                    <div
                      key={a.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-extrabold text-sm text-[#0B192C]">
                            {a.nombre}
                          </span>{" "}
                          <span className="px-2 py-0.5 rounded bg-slate-200 font-bold">
                            {a.rol}
                          </span>
                          <div className="text-slate-600 mt-0.5">
                            Usuario: <code>{a.usuario}</code> • Clave:{" "}
                            <code>{a.contrasena}</code> • Tel: {a.telefono || "N/A"} •{" "}
                            {a.correo || "Sin correo"}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-full font-bold ${
                              a.estatus === "Aprobado"
                                ? "bg-emerald-100 text-emerald-900"
                                : a.estatus === "Pendiente"
                                ? "bg-amber-100 text-amber-900"
                                : "bg-rose-100 text-rose-900"
                            }`}
                          >
                            {a.estatus}
                          </span>

                          {a.estatus !== "Aprobado" && (
                            <button
                              type="button"
                              onClick={() =>
                                setAsesores(
                                  asesores.map((item) =>
                                    item.id === a.id
                                      ? { ...item, estatus: "Aprobado" }
                                      : item
                                  )
                                )
                              }
                              className="inline-flex items-center gap-1 bg-emerald-600 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-emerald-700"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" /> Autorizar
                            </button>
                          )}

                          {a.estatus === "Aprobado" && (
                            <button
                              type="button"
                              onClick={() =>
                                setAsesores(
                                  asesores.map((item) =>
                                    item.id === a.id
                                      ? { ...item, estatus: "Suspendido" }
                                      : item
                                  )
                                )
                              }
                              className="inline-flex items-center gap-1 bg-rose-600 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-rose-700"
                            >
                              <XCircle className="w-3.5 h-3.5" /> Suspender
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Permisos individuales editables por la Directora */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 pt-2 border-t border-slate-200">
                        <label className="flex items-center gap-2 bg-white p-2 rounded-lg border">
                          <input
                            type="checkbox"
                            checked={!!a.permisos?.puedePublicar}
                            onChange={(e) =>
                              actualizarPermisoAsesor(
                                a.id,
                                "puedePublicar",
                                e.target.checked
                              )
                            }
                          />
                          <span>Publicar propiedades</span>
                        </label>

                        <label className="flex items-center gap-2 bg-white p-2 rounded-lg border">
                          <input
                            type="checkbox"
                            checked={!!a.permisos?.puedeVerCrm}
                            onChange={(e) =>
                              actualizarPermisoAsesor(
                                a.id,
                                "puedeVerCrm",
                                e.target.checked
                              )
                            }
                          />
                          <span>Acceso CRM y MUO</span>
                        </label>

                        <label className="flex items-center gap-2 bg-white p-2 rounded-lg border">
                          <input
                            type="checkbox"
                            checked={!!a.permisos?.puedeVerComisiones}
                            onChange={(e) =>
                              actualizarPermisoAsesor(
                                a.id,
                                "puedeVerComisiones",
                                e.target.checked
                              )
                            }
                          />
                          <span>Ver comisiones y compartida</span>
                        </label>

                        <label className="flex items-center gap-2 bg-white p-2 rounded-lg border">
                          <input
                            type="checkbox"
                            checked={!!a.permisos?.puedeVerFormatos}
                            onChange={(e) =>
                              actualizarPermisoAsesor(
                                a.id,
                                "puedeVerFormatos",
                                e.target.checked
                              )
                            }
                          />
                          <span>Acceso formatos privados</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Datos de Contacto Editables (Teléfono y Correo Nuevo) y Contraseña Directora */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <h2 className="font-extrabold text-base text-[#0B192C] flex items-center gap-2">
                  <Settings className="w-5 h-5 text-amber-700" /> Teléfono, Correo Público y Contraseña de Directora
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Teléfono Oficial Público
                    </label>
                    <input
                      type="text"
                      value={brandConfig.telefono}
                      onChange={(e) =>
                        setBrandConfig({ ...brandConfig, telefono: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Correo Oficial Público (Editable)
                    </label>
                    <input
                      type="email"
                      value={brandConfig.correo}
                      onChange={(e) =>
                        setBrandConfig({ ...brandConfig, correo: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      Contraseña de Directora
                    </label>
                    <input
                      type="text"
                      value={passwordDirectora}
                      onChange={(e) => setPasswordDirectora(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 mt-1 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Editor de Documentos Legales Públicos */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-5">
                <h2 className="font-extrabold text-base text-[#0B192C]">
                  Editar Textos Legales del Portal Público
                </h2>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">
                      1. Carta de Derechos del Consumidor (Editable)
                    </label>
                    <textarea
                      rows={6}
                      value={textosLegales.derechosConsumidor}
                      onChange={(e) =>
                        setTextosLegales({
                          ...textosLegales,
                          derechosConsumidor: e.target.value,
                        })
                      }
                      className="w-full border rounded-xl p-3 font-sans leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-800 block mb-1">
                      2. Código de Ética Inmobiliaria (Editable)
                    </label>
                    <textarea
                      rows={6}
                      value={textosLegales.codigoEtica}
                      onChange={(e) =>
                        setTextosLegales({
                          ...textosLegales,
                          codigoEtica: e.target.value,
                        })
                      }
                      className="w-full border rounded-xl p-3 font-sans leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-800 block mb-1">
                      3. Aviso de Privacidad Integral (Editable)
                    </label>
                    <textarea
                      rows={7}
                      value={textosLegales.avisoPrivacidad}
                      onChange={(e) =>
                        setTextosLegales({
                          ...textosLegales,
                          avisoPrivacidad: e.target.value,
                        })
                      }
                      className="w-full border rounded-xl p-3 font-sans leading-relaxed"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* PIE DE PÁGINA CON ENLACES A DERECHOS DEL CONSUMIDOR, CÓDIGO DE ÉTICA Y AVISO DE PRIVACIDAD */}
      <footer className="bg-[#0B192C] text-slate-300 text-xs py-8 px-4 sm:px-6 mt-12 border-t border-amber-500/30 print:hidden">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700 pb-4">
            <div>
              <strong className="text-white text-sm">{brandConfig.nombre}</strong>
              <p className="text-slate-400 mt-0.5">
                Intermediación inmobiliaria en Tijuana y Baja California
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> {brandConfig.telefono}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> {brandConfig.correo}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px]">
            <div className="flex flex-wrap gap-4 font-semibold text-[#D4AF37]">
              <button
                type="button"
                onClick={() => {
                  setPerfilModo("publico");
                  setVistaPublica("derechos");
                  window.scrollTo(0, 0);
                }}
                className="hover:underline"
              >
                Carta de Derechos del Consumidor
              </button>
              <button
                type="button"
                onClick={() => {
                  setPerfilModo("publico");
                  setVistaPublica("etica");
                  window.scrollTo(0, 0);
                }}
                className="hover:underline"
              >
                Código de Ética
              </button>
              <button
                type="button"
                onClick={() => {
                  setPerfilModo("publico");
                  setVistaPublica("privacidad");
                  window.scrollTo(0, 0);
                }}
                className="hover:underline"
              >
                Aviso de Privacidad
              </button>
              <button
                type="button"
                onClick={() => {
                  setPerfilModo("publico");
                  setVistaPublica("registro");
                  window.scrollTo(0, 0);
                }}
                className="hover:underline"
              >
                Registro de Asesores
              </button>
            </div>
            <div className="text-slate-400">
              © {new Date().getFullYear()} {brandConfig.nombre}. Todos los derechos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
