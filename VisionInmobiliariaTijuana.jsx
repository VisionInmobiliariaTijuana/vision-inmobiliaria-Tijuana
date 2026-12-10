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
  const deuda = Number(p.de
