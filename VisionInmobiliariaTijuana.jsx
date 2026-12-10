import React, { useState, useEffect } from "react";
import {
  Building2,
  Users,
  Calculator,
  FileText,
  Video,
  Sparkles,
  Lock,
  Plus,
  Share2,
  Printer,
  Copy,
  Check,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Eye,
  KeyRound,
  AlertTriangle,
  BookOpen,
  Upload,
  Search,
  Home,
  Award,
  ClipboardCheck,
  FilePlus2,
  Handshake,
  UserCheck,
  LogIn,
  ShieldCheck,
} from "lucide-react";

const BRAND = {
  nombre: "VISIÓN Inmobiliaria Tijuana",
  asesora: "Lic. Adriana Arroyo",
  licencia: "TIJ20260041",
  telefono: "664 797 6755",
  correo: "lic.adrianainmobiliaria@gmail.com",
  rfc: "AOAA821018F16",
  domicilio: "Quimbombo N° 24921, Col. El Florido 2, C.P. 22237, Tijuana, B.C.",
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
  { clave: "florido", etiqueta: "El Florido / Zona Este", m2Terreno: 5200, m2Construccion: 13500 },
  { clave: "casa blanca", etiqueta: "Casa Blanca / Las Torres", m2Terreno: 4800, m2Construccion: 12800 },
  { clave: "chapultepec", etiqueta: "Chapultepec / Hipódromo", m2Terreno: 12500, m2Construccion: 22500 },
  { clave: "otay", etiqueta: "Otay / Garita", m2Terreno: 7800, m2Construccion: 16500 },
  { clave: "playas", etiqueta: "Playas de Tijuana", m2Terreno: 8500, m2Construccion: 17500 },
  { clave: "rio", etiqueta: "Zona Río / Centro", m2Terreno: 11000, m2Construccion: 21000 },
];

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
    };
  }
  return {
    zonaDetectada: ubicacionTexto?.trim()
      ? `${ubicacionTexto.trim()} (Referencia Tijuana)`
      : "Tijuana General",
    m2Terreno: 6200,
    m2Construccion: 14500,
  };
}

function obtenerPorcentajePorRango(precio) {
  const monto = Number(precio) || 0;
  if (monto >= 5000000) return 6;
  if (monto >= 3000000) return 7;
  return 8;
}

const ESTATUS_STYLES = {
  Disponible: "bg-emerald-100 text-emerald-900 border-emerald-300",
  Apartada: "bg-amber-100 text-amber-900 border-amber-300",
  "En proceso de venta": "bg-sky-100 text-sky-900 border-sky-300",
  "En proceso de renta": "bg-indigo-100 text-indigo-900 border-indigo-300",
  Vendida: "bg-rose-100 text-rose-900 border-rose-300",
  Rentada: "bg-purple-100 text-purple-900 border-purple-300",
};

const AMENIDADES_OPCIONES = [
  "Clósets en recámaras",
  "Cocina integral",
  "Patio trasero",
  "Cuarto de lavar",
  "Privada / Acceso controlado",
  "Seguridad 24/7",
  "Tinaco / Cisterna",
  "Aire acondicionado / Minisplit",
  "Estacionamiento techado",
  "Acepta mascotas (Renta)",
];

const PAGOS_OPCIONES = [
  "Infonavit",
  "Crediterreno Infonavit",
  "Cofinavit",
  "Bancario",
  "Contado",
  "Arrendamiento",
];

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
    usuario: "asesor.tij",
    contrasena: "VisionAsesor2026",
    activo: true,
    puedePublicar: true,
    puedeVerComisiones: true,
  },
  {
    id: 2,
    nombre: "Colaborador Operativo 1",
    usuario: "colaborador1",
    contrasena: "VisionColab2026",
    activo: true,
    puedePublicar: true,
    puedeVerComisiones: false,
  },
];

const INITIAL_PROPIEDADES = [
  {
    id: 1,
    tipoInmueble: "Casa",
    operacion: "Venta",
    estatus: "Disponible",
    municipio: "Tijuana",
    colonia: "El Florido",
    titulo: "Residencia Remodelada en Privada — El Florido / Zona Este",
    precio: 1850000,
    terrenoM2: 120,
    construccionM2: 135,
    recamaras: 3,
    banos: 2.5,
    estacionamientos: 2,
    amenidades: ["Clósets en recámaras", "Cocina integral", "Privada / Acceso controlado", "Cuarto de lavar"],
    creditos: ["Infonavit", "Bancario", "Contado"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    mapsUrl: "https://maps.google.com/?q=El+Florido+Tijuana+BC",
    visiblePublico: true,
    asesorPublicador: "Lic. Adriana Arroyo (Lic. TIJ20260041)",
    fotos: ["https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80"],
    descripcion: "Residencia en privada con acceso controlado, cocina integral, clósets completos y documentación en regla.",
  },
  {
    id: 2,
    tipoInmueble: "Terreno",
    operacion: "Venta",
    estatus: "Disponible",
    municipio: "Tijuana",
    colonia: "Casa Blanca / Las Torres",
    titulo: "Terreno Habitacional Urbanizado — Cerca de Casa Blanca y Las Torres",
    precio: 1150000,
    terrenoM2: 200,
    construccionM2: 0,
    recamaras: 0,
    banos: 0,
    estacionamientos: 0,
    amenidades: ["Privada / Acceso controlado"],
    creditos: ["Crediterreno Infonavit", "Bancario", "Contado"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    mapsUrl: "https://maps.google.com/?q=Casa+Blanca+Tijuana+BC",
    visiblePublico: true,
    asesorPublicador: "Lic. Adriana Arroyo (Lic. TIJ20260041)",
    fotos: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"],
    descripcion: "Terreno habitacional con acceso pavimentado, servicios disponibles en la zona y libre de gravamen.",
  },
  {
    id: 3,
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
    amenidades: ["Clósets en recámaras", "Cocina integral", "Patio trasero", "Aire acondicionado / Minisplit", "Seguridad 24/7"],
    creditos: ["Arrendamiento"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    mapsUrl: "https://maps.google.com/?q=Chapultepec+Tijuana+BC",
    visiblePublico: true,
    asesorPublicador: "Lic. Adriana Arroyo (Lic. TIJ20260041)",
    fotos: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80"],
    descripcion: "Residencia amplia en zona ejecutiva de Tijuana con excelente conectividad y seguridad.",
  },
  {
    id: 4,
    tipoInmueble: "Casa",
    operacion: "Venta",
    estatus: "Disponible",
    municipio: "Tijuana",
    colonia: "El Florido",
    titulo: "Casa de Dos Niveles con Patio — El Florido",
    precio: 2150000,
    terrenoM2: 140,
    construccionM2: 155,
    recamaras: 3,
    banos: 2,
    estacionamientos: 2,
    amenidades: ["Clósets en recámaras", "Cocina integral", "Patio trasero"],
    creditos: ["Infonavit", "Cofinavit", "Bancario", "Contado"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    mapsUrl: "https://maps.google.com/?q=El+Florido+2+Tijuana+BC",
    visiblePublico: true,
    asesorPublicador: "Lic. Adriana Arroyo (Lic. TIJ20260041)",
    fotos: ["https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80"],
    descripcion: "Propiedad similar en El Florido con patio trasero y cocina integral.",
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
  {
    id: 2,
    nombre: "María Fernanda López",
    telefono: "6645558899",
    etapa: "Tibio",
    tipoCredito: "Vivienda del Bienestar / Infonavit",
    montoDisponible: 680000,
    busca: "Casa",
    perfilMuo: {
      edad: 27,
      salarioDiarioIntegrado: 360,
      salarioMensual: 10944,
      saldoSubcuenta: 62000,
      deudaMensual: 1500,
      bimestresContinuos: 6,
      tipoTrabajador: "Fijo / Permanente",
      cambioAforeMenos6Meses: "No",
      cambioEmpleo3Bimestres: "No",
      usoMejoravit6Meses: "No",
      comportamientoCrediticio: "Bueno (MOP 1-2)",
      docsEnRegla: true,
    },
  },
];

const INITIAL_DIRECTORIO = [
  { id: 1, categoria: "Notaría Pública", registro: "Notaría #1", nombre: "Lic. Salvador Eugenio Lemus Quintanilla", direccion: "Calle Novena No. 2022-5, Zona Centro, Tijuana, B.C.", telefono: "664 685 5013", correo: "notaria1tijuana@prodigy.net.mx", notas: "Notaría Pública Tijuana" },
  { id: 2, categoria: "Notaría Pública", registro: "Notaría #2", nombre: "Lic. Gabriel Moreno Mafud", direccion: "Netzahualcóyotl No. 1204 Desp. 203, Zona Urbana Río Tijuana", telefono: "664 683 5047", correo: "", notas: "Zona Río Tijuana" },
  { id: 6, categoria: "Notaría Pública", registro: "Notaría #12", nombre: "Lic. Héctor Manuel López Cisneros", direccion: "Plaza Galerías Hipódromo, Blvd. Agua Caliente 11999-Local 107", telefono: "664 684 4112", correo: "hmlopez@notaria12tijuana.com", notas: "Hipódromo Agua Caliente" },
  { id: 7, categoria: "Notaría Pública", registro: "Notaría #14", nombre: "Lic. Arturo Blas Elizondo Corral", direccion: "Paseo del Pedregal No. 707, Fracc. Playas de Tijuana", telefono: "664 630 8713", correo: "info@notaria14.com", notas: "Playas de Tijuana" },
  { id: 11, categoria: "Perito Municipal (Valuador / Deslindador)", registro: "PV-IMP-0113", nombre: "Ing. Mauricio de Jesús Zapata Mata", direccion: "Tijuana, B.C. (Padrón Peritos Valuadores IMPLAN Tijuana)", telefono: "664 368 6627", correo: "mzapatamata@yahoo.com", notas: "Perito Valuador Municipal registrado ante IMPLAN" },
  { id: 12, categoria: "Perito Municipal (Valuador / Deslindador)", registro: "PV-IMP-0213", nombre: "Arq. Lorena Catarina Branks Medina", direccion: "Tijuana, B.C. (Padrón Peritos Valuadores IMPLAN Tijuana)", telefono: "664 680 0417", correo: "arq.lbranks@gmail.com", notas: "Perito Valuador y Desarrollo Urbano IMPLAN" },
  { id: 13, categoria: "Perito Municipal (Valuador / Deslindador)", registro: "Reg. Municipal 2003", nombre: "Ing. Cecilio Pintado Morales", direccion: "Paseo del Centenario No. 10288-C, Zona Río Tijuana", telefono: "664 284 2731", correo: "", notas: "Perito Deslindador y Topografía Catastral Ayuntamiento de Tijuana" },
  { id: 15, categoria: "Perito / Unidad de Valuación Infonavit", registro: "Delegación Tijuana", nombre: "Módulo y Padrón de Unidades de Valuación Infonavit Baja California", direccion: "Paseo Centenario Edif. 4 Int. 2, Zona Río Tijuana, B.C.", telefono: "800 008 3900", correo: "https://portalmx.infonavit.org.mx", notas: "Unidades de valuación autorizadas vigentes para avalúo electrónico Infonavit" },
];

const INITIAL_VIDEOS = [
  { id: 1, titulo: "Modelo Único de Originación Infonavit 2026: Puntos, SDI, DTI y Afore", categoria: "Compradores Infonavit", url: "https://www.youtube.com", publico: true, notas: "Cómo preparar tu historial desde 1 año antes hasta la firma en notaría." },
  { id: 2, titulo: "Crediterreno Infonavit y Vivienda del Bienestar en Tijuana", categoria: "Programas y Terrenos", url: "https://www.facebook.com", publico: true, notas: "Requisitos de terrenos con servicios, pavimento y uso de suelo en B.C." },
];

// Formatos estrictamente privados / operativos internos (no visibles en perfil público)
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

  const alertas = [];
  if (puntosTotales < 1080) {
    alertas.push(`Puntaje actual (${puntosTotales} pts) por debajo de 1,080 pts para compra tradicional (Crediterreno requiere 980 pts).`);
  }
  if (dtiPct > 70) {
    alertas.push(`Capacidad de Pago DTI alta (${dtiPct}%): Reduce deudas para no recortar el crédito.`);
  }
  if (p.cambioAforeMenos6Meses === "Sí") {
    alertas.push("Cambio de AFORE menor a 6 meses: Validar registro y actualización de saldo.");
  }
  if (p.cambioEmpleo3Bimestres === "Sí") {
    alertas.push("Cambio de empleo o razón social en los últimos 3 bimestres: Confirmar continuidad patronal.");
  }
  if (p.usoMejoravit6Meses === "Sí") {
    alertas.push("Uso reciente de Mejoravit (< 6 meses): Esperar 6 meses desde su liquidación.");
  }
  if (!p.docsEnRegla) {
    alertas.push("Expediente documental pendiente: Revisar Acta de nacimiento, matrimonio, CURP, RFC, NSS y CSF.");
  }

  return {
    puntosTotales,
    dtiPct,
    salarioMensual,
    calificaBienestar,
    desglose: { ptsEdadSdi, ptsSubcuenta, ptsBimestres, ptsTipoTrabajador, ptsEmpresa, ptsBuroDti },
    alertas,
  };
}

export default function VisionInmobiliariaTijuana() {
  // Perfil público por defecto en la primera visita; puede cambiar a Perfil Privado (Directora o Asesor con usuario/contraseña)
  const [tab, setTab] = useState("propiedades");
  const [perfilModo, setPerfilModo] = useState("publico"); // "publico" | "privado"
  const [rolPrivado, setRolPrivado] = useState("directora"); // "directora" | "asesor"
  const [asesorAutenticado, setAsesorAutenticado] = useState(null);

  // Cuentas de asesores / colaboradores
  const [asesores, setAsesores] = useState(INITIAL_ASESORES);
  const [nuevoAsesor, setNuevoAsesor] = useState({
    nombre: "",
    usuario: "",
    contrasena: "",
    puedePublicar: true,
    puedeVerComisiones: false,
  });

  // Login privado (Directora o Asesor con usuario y contraseña)
  const [modalLoginOpen, setModalLoginOpen] = useState(false);
  const [tipoLogin, setTipoLogin] = useState("asesor"); // "asesor" | "directora"
  const [usuarioLogin, setUsuarioLogin] = useState("");
  const [passwordDirectora, setPasswordDirectora] = useState("Vision2026#");
  const [inputPass, setInputPass] = useState("");
  const [mensajeSeguridad, setMensajeSeguridad] = useState("");

  const [canales, setCanales] = useState({
    youtube: "https://youtube.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    facebookWebhookUrl: "",
  });

  const [estadoFbAuto, setEstadoFbAuto] = useState("");
  const [propiedades, setPropiedades] = useState(INITIAL_PROPIEDADES);

  // Filtros en perfil público y privado
  const [filtrosProp, setFiltrosProp] = useState({
    operacion: "Todas",
    tipoInmueble: "Todos",
    municipio: "Todos",
    colonia: "",
    precioMax: "",
    pagoAceptado: "Todos",
    estatus: "Todos",
  });

  const [propiedadChecklistOpenId, setPropiedadChecklistOpenId] = useState(null);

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
    amenidades: ["Clósets en recámaras", "Cocina integral"],
    creditos: ["Infonavit", "Bancario", "Contado"],
    reglasCasa: { ...REGLAS_CASA_DEFAULT },
    reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
    mapsUrl: "",
    fotoUrl: "",
    fotosSubidas: [],
    descripcion: "",
    visiblePublico: true,
    publicarAutoFb: true,
  });

  // CRM y Perfilamiento MUO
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

  // ACM + Comisión por rangos + Comisión compartida
  const [acm, setAcm] = useState({
    tituloInmueble: "Residencia en Privada — El Florido, Tijuana",
    ubicacionGoogle: "El Florido, Tijuana, B.C.",
    zonaDetectada: "El Florido / Zona Este",
    m2Terreno: 120,
    valorM2Terreno: 5200,
    m2Construccion: 135,
    valorM2Construccion: 13500,
    factorEstado: 1.0,
    modoComisionAutomatico: true,
    comisionPctEditable: 8,
    aplicarMinimo100k: true,
    comisionMinimaBase: 100000,
    ivaFronteraPct: 8,
    // Compartir comisión
    compartirComision: false,
    colegaCompartidaNombre: "Asesor / Inmobiliaria Aliada",
    pctCompartidoColega: 50, // % de la comisión total que corresponde a la otra parte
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

  const [idsSimilaresSeleccionados, setIdsSimilaresSeleccionados] = useState([1, 4]);
  const [comparablesManuales, setComparablesManuales] = useState([]);
  const [nuevoCompManual, setNuevoCompManual] = useState({
    zona: "",
    precio: 2300000,
    terrenoM2: 120,
    construccionM2: 130,
  });

  // Contratos y Formatos Privados Editables + Anexar nuevos formatos
  const [pdfContratoUrl, setPdfContratoUrl] = useState("");
  const [pdfContratoNombre, setPdfContratoNombre] = useState("");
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
    propiedadId: 1,
    montoOperacion: "1,850,000.00",
    montoApartado: "25,000.00",
    plazoDiasOMeses: "120 días naturales",
    comisionPct: "8%",
    anexoProfeco: "Contrato Principal",
    clausulasAdicionales:
      "Las partes manifiestan su conformidad con las condiciones físicas y documentales del inmueble.",
  });

  // Directorios, Videos e IA
  const [directorio, setDirectorio] = useState(INITIAL_DIRECTORIO);
  const [filtroDirCat, setFiltroDirCat] = useState("Todas");
  const [busquedaDir, setBusquedaDir] = useState("");
  const [nuevoDir, setNuevoDir] = useState({
    categoria: "Notaría Pública",
    registro: "",
    nombre: "",
    direccion: "",
    telefono: "",
    correo: "",
    notas: "",
  });

  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [nuevoVideo, setNuevoVideo] = useState({
    titulo: "",
    categoria: "Compradores Infonavit",
    url: "",
    publico: true,
    notas: "",
  });
  const [promptIa, setPromptIa] = useState("");
  const [respuestaIa, setRespuestaIa] = useState(
    "Hola Lic. Adriana, aquí tienes tu portal público con estilo ejecutivo y tu perfil privado con acceso por usuario/contraseña para asesores, comisión compartida y formatos internos."
  );
  const [copiadoId, setCopiadoId] = useState(null);

  const esPublico = perfilModo === "publico";
  const esPrivado = perfilModo === "privado";
  const esDirectora = esPrivado && rolPrivado === "directora";
  const esAsesor = esPrivado && rolPrivado === "asesor";

  const puedeVerComisiones =
    esDirectora || (esAsesor && asesorAutenticado?.puedeVerComisiones);

  // Cálculos ACM y Comisión Compartida
  const propiedadesEnVentaCercanas = propiedades.filter((p) => {
    if (p.operacion !== "Venta") return false;
    const u = (acm.ubicacionGoogle || "").toLowerCase().trim();
    if (!u) return true;
    const palabras = u
      .split(/[\s,]+/)
      .filter((w) => w.length >= 3 && !["tijuana", "b.c.", "bc", "mexico"].includes(w));
    if (palabras.length === 0) return true;
    const textoProp = `${p.colonia} ${p.municipio} ${p.titulo}`.toLowerCase();
    return palabras.some((pal) => textoProp.includes(pal));
  });

  const listaSimilaresParaCalculo = [
    ...propiedades
      .filter((p) => idsSimilaresSeleccionados.includes(p.id))
      .map((p) => ({
        id: `prop-${p.id}`,
        zona: `${p.titulo} (${p.colonia})`,
        precio: Number(p.precio) || 0,
        terrenoM2: Number(p.terrenoM2) || 0,
        construccionM2: Number(p.construccionM2) || 0,
      })),
    ...comparablesManuales,
  ];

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
    ? `${BRAND.asesora} (Lic. ${BRAND.licencia})`
    : asesorAutenticado
    ? `${asesorAutenticado.nombre} (@${asesorAutenticado.usuario})`
    : `${BRAND.asesora} (Lic. ${BRAND.licencia})`;

  const generarCopyPropiedad = (prop) => {
    const etiquetaPrecio =
      prop.operacion === "Renta"
        ? `💰 Renta mensual: $${Number(prop.precio).toLocaleString("es-MX")} MXN`
        : `💰 Precio de venta: $${Number(prop.precio).toLocaleString("es-MX")} MXN`;
    return `🏛️ *${BRAND.nombre}* — [${prop.tipoInmueble.toUpperCase()} EN ${prop.operacion.toUpperCase()} • ${prop.estatus.toUpperCase()}]\n🏡 *${prop.titulo}*\n📍 ${prop.colonia}, ${prop.municipio}, B.C.\n${etiquetaPrecio}\n📐 Terreno: ${prop.terrenoM2} m²${
      prop.tipoInmueble !== "Terreno" ? ` | Construcción: ${prop.construccionM2} m²` : ""
    }\n\n${prop.descripcion}\n\n*${BRAND.asesora}* • Lic. ${BRAND.licencia}\n📞 ${BRAND.telefono}`;
  };

  const enviarWebhookFacebook = async (propiedad) => {
    if (!canales.facebookWebhookUrl.trim()) {
      setEstadoFbAuto(
        `Propiedad publicada por ${nombreQuienPublica}. Para auto-publicar directo en Facebook sin clic extra, configura el Webhook en el panel de Directora.`
      );
      return;
    }
    try {
      await fetch(canales.facebookWebhookUrl.trim(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pagina: BRAND.nombre,
          publicadoPor: nombreQuienPublica,
          propiedad,
          mensaje: generarCopyPropiedad(propiedad),
        }),
      });
      setEstadoFbAuto(`¡Propiedad publicada y enviada a Facebook por ${nombreQuienPublica}!`);
    } catch {
      setEstadoFbAuto("Propiedad guardada en el catálogo.");
    }
  };

  const agregarPropiedad = async (e) => {
    e.preventDefault();
    if (!nuevaProp.titulo.trim()) return;
    const galeriaFinal = [
      ...nuevaProp.fotosSubidas,
      ...(nuevaProp.fotoUrl.trim() ? [nuevaProp.fotoUrl.trim()] : []),
    ];
    if (galeriaFinal.length === 0) {
      galeriaFinal.push(
        nuevaProp.tipoInmueble === "Terreno"
          ? "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"
          : "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80"
      );
    }

    const item = {
      id: Date.now(),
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
      amenidades: nuevaProp.amenidades,
      creditos: nuevaProp.creditos,
      reglasCasa: { ...nuevaProp.reglasCasa },
      reglasTerreno: { ...nuevaProp.reglasTerreno },
      mapsUrl:
        nuevaProp.mapsUrl ||
        `https://maps.google.com/?q=${encodeURIComponent(
          `${nuevaProp.colonia} ${nuevaProp.municipio} BC`
        )}`,
      visiblePublico: nuevaProp.visiblePublico,
      asesorPublicador: nombreQuienPublica,
      fotos: galeriaFinal,
      descripcion:
        nuevaProp.descripcion ||
        "Propiedad verificada con asesoría profesional y certeza jurídica.",
    };

    setPropiedades([item, ...propiedades]);
    if (nuevaProp.publicarAutoFb) {
      await enviarWebhookFacebook(item);
    }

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
      amenidades: ["Clósets en recámaras", "Cocina integral"],
      creditos: ["Infonavit", "Bancario", "Contado"],
      reglasCasa: { ...REGLAS_CASA_DEFAULT },
      reglasTerreno: { ...REGLAS_TERRENO_DEFAULT },
      mapsUrl: "",
      fotoUrl: "",
      fotosSubidas: [],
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
        setAsesorAutenticado(null);
        setModalLoginOpen(false);
        setInputPass("");
      } else {
        setMensajeSeguridad("Contraseña de directora incorrecta.");
      }
      return;
    }

    const found = asesores.find(
      (a) =>
        a.activo &&
        a.usuario.trim().toLowerCase() === usuarioLogin.trim().toLowerCase() &&
        a.contrasena === inputPass
    );
    if (found) {
      setPerfilModo("privado");
      setRolPrivado("asesor");
      setAsesorAutenticado(found);
      setModalLoginOpen(false);
      setUsuarioLogin("");
      setInputPass("");
      if (
        ["formatos", "visibilidad"].includes(tab)
      ) {
        setTab("propiedades");
      }
    } else {
      setMensajeSeguridad("Usuario o contraseña de asesor incorrectos.");
    }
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
      return `CONVENIO DE COMISIÓN COMPARTIDA INMOBILIARIA\nEn ${docData.ciudad}, a ${docData.fecha}.\n\nPARTES:\n1. ${BRAND.nombre}, representada por ${BRAND.asesora} (Licencia Inmobiliaria ${BRAND.licencia}) — Participación: ${pctVision}% ($${montoCompartidoVision.toLocaleString("es-MX")} MXN).\n2. Asesor / Colega Aliado: ${acm.colegaCompartidaNombre || "[NOMBRE ASESOR / INMOBILIARIA]"} — Participación: ${pctColega}% ($${montoCompartidoColega.toLocaleString("es-MX")} MXN).\n\nINMUEBLE: ${propInfo}\nHONORARIOS TOTALES ESTIMADOS (CON IVA): $${comisionTotalConIva.toLocaleString("es-MX")} MXN.\nCONDICIONES: ${docData.clausulasAdicionales}`;
    }

    switch (formatoActivo) {
      case "Recibo y Convenio de Apartado de Inmueble":
        return `RECIBO Y CONVENIO DE APARTADO DE INMUEBLE\nEn ${docData.ciudad}, a ${docData.fecha}.\n\n${BRAND.nombre} (${BRAND.asesora}, Lic. ${BRAND.licencia}, RFC ${BRAND.rfc}) recibe de ${p1} (RFC: ${docData.parte1Rfc || "N/A"}, Tel: ${docData.parte1Telefono || "N/A"}) la cantidad de $${docData.montoApartado} MXN por concepto de APARTADO del inmueble: ${propInfo}.\nPrecio de operación: $${docData.montoOperacion} MXN | Plazo: ${docData.plazoDiasOMeses}.\nObservaciones: ${docData.clausulasAdicionales}`;
      case "Contrato de Promesa de Compraventa":
        return `CONTRATO PRIVADO DE PROMESA DE COMPRAVENTA\nEn ${docData.ciudad}, a ${docData.fecha}.\n\nVENDEDOR: ${p2} (RFC: ${docData.parte2Rfc || "N/A"}) | COMPRADOR: ${p1} (RFC: ${docData.parte1Rfc || "N/A"}).\nINTERMEDIARIA: ${BRAND.asesora} (${BRAND.nombre}, Lic. ${BRAND.licencia}).\nINMUEBLE: ${propInfo} | PRECIO: $${docData.montoOperacion} MXN | APARTADO: $${docData.montoApartado} MXN | PLAZO: ${docData.plazoDiasOMeses}.\nCLÁUSULAS ADICIONALES: ${docData.clausulasAdicionales}`;
      case "Contrato de Preventa Inmobiliaria":
        return `CONTRATO DE PREVENTA INMOBILIARIA\nEn ${docData.ciudad}, a ${docData.fecha}.\n\nVENDEDOR: ${p2} | COMPRADOR: ${p1} | ASESORA: ${BRAND.asesora} (Lic. ${BRAND.licencia}).\nINMUEBLE: ${propInfo} | PRECIO: $${docData.montoOperacion} MXN | ENTREGA: ${docData.plazoDiasOMeses}.\nNOTAS: ${docData.clausulasAdicionales}`;
      case "Contrato de Arrendamiento Habitacional (Tijuana, B.C.)":
        return `CONTRATO DE ARRENDAMIENTO HABITACIONAL\nEn ${docData.ciudad}, a ${docData.fecha}.\n\nARRENDADOR: ${p2} | ARRENDATARIO: ${p1} | INMUEBLE: ${propInfo}.\nVIGENCIA: ${docData.plazoDiasOMeses} | CONDICIONES: ${docData.clausulasAdicionales}`;
      case "Carta de Intención / Oferta Formal de Compra":
        return `CARTA DE INTENCIÓN Y OFERTA FORMAL DE COMPRA\n${docData.ciudad}, a ${docData.fecha}.\n\nOFERENTE: ${p1} | PROPIETARIO: ${p2} | ASESORA: ${BRAND.asesora} (Lic. ${BRAND.licencia}).\nINMUEBLE: ${propInfo} | OFERTA: $${docData.montoOperacion} MXN | APARTADO: $${docData.montoApartado} MXN.\nCONDICIONES: ${docData.clausulasAdicionales}`;
      case "Autorización de Promoción (Exclusiva / Abierta)":
        return `AUTORIZACIÓN DE PROMOCIÓN INMOBILIARIA\n${docData.ciudad}, a ${docData.fecha}.\n\nPROPIETARIO: ${p2} autoriza a ${BRAND.asesora} (${BRAND.nombre}, Lic. ${BRAND.licencia}) la promoción de ${propInfo}.\nPRECIO: $${docData.montoOperacion} MXN | VIGENCIA: ${docData.plazoDiasOMeses} | HONORARIOS: ${docData.comisionPct} + IVA.\nNOTAS: ${docData.clausulasAdicionales}`;
      case "Hoja de Visita y Registro de Prospecto":
        return `CONSTANCIA DE VISITA Y REGISTRO DE PROSPECTO\n${docData.ciudad}, a ${docData.fecha}.\n\nPROSPECTO: ${p1} (Tel: ${docData.parte1Telefono || "N/A"}) visitó ${propInfo} acompañado por ${BRAND.asesora} (Lic. ${BRAND.licencia}).\nOBSERVACIONES: ${docData.clausulasAdicionales}`;
      case "Acta de Entrega-Recepción de Inmueble e Inventario":
        return `ACTA DE ENTREGA-RECEPCIÓN E INVENTARIO\n${docData.ciudad}, a ${docData.fecha}.\n\nENTREGA: ${p2} | RECIBE: ${p1} | ASESORA: ${BRAND.asesora} (Lic. ${BRAND.licencia}).\nINMUEBLE: ${propInfo}.\nINVENTARIO Y OBSERVACIONES: ${docData.clausulasAdicionales}`;
      default:
        return `CONTRATO DE PRESTACIÓN DE SERVICIOS DE INTERMEDIACIÓN PARA LA COMPRAVENTA DE INMUEBLE DESTINADO A CASA HABITACIÓN (${docData.anexoProfeco})\nRegistro PROFECO N° ${BRAND.profecoRegistro} • Expediente ${BRAND.profecoExpediente} • Oficio ${BRAND.profecoOficio} • Fecha ${BRAND.profecoFecha}\n\nINTERMEDIARIA: ${BRAND.asesora} (RFC: ${BRAND.rfc}), domicilio ${BRAND.domicilio}, Licencia Inmobiliaria ${BRAND.licencia}.\nCLIENTE / PROPIETARIO: ${p2}, RFC: ${docData.parte2Rfc || "[RFC]"}, domicilio: ${docData.parte2Domicilio || "[Domicilio]"}.\nINMUEBLE: ${propInfo}, precio $${docData.montoOperacion} MXN, vigencia ${docData.plazoDiasOMeses}, honorarios ${docData.comisionPct} + IVA.\nCLÁUSULAS ADICIONALES: ${docData.clausulasAdicionales}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 font-sans antialiased">
      {/* Barra Superior Estilo Corporativo / Franquicia */}
      <header className="bg-[#0B192C] text-white border-b border-amber-500/30 sticky top-0 z-30 shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setPerfilModo("publico");
              setTab("propiedades");
            }}
            className="flex items-center gap-3 text-left"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D4AF37] to-amber-600 text-[#0B192C] flex items-center justify-center font-extrabold shadow">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                {BRAND.nombre}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-300">
                {BRAND.asesora} • Lic.{" "}
                <span className="text-[#D4AF37] font-semibold">{BRAND.licencia}</span>{" "}
                • Tijuana, B.C.
              </div>
            </div>
          </button>

          {/* Navegación en Perfil Público */}
          {esPublico && (
            <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-200">
              <button
                type="button"
                onClick={() => setTab("propiedades")}
                className="hover:text-[#D4AF37] transition"
              >
                Propiedades
              </button>
              <button
                type="button"
                onClick={() => setTab("servicios")}
                className="hover:text-[#D4AF37] transition"
              >
                Comprar y Vender
              </button>
              <button
                type="button"
                onClick={() => setTab("videos")}
                className="hover:text-[#D4AF37] transition"
              >
                Guías y Videos
              </button>
              <a
                href={`https://wa.me/52${BRAND.telefono.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D4AF37] transition"
              >
                Contacto
              </a>
            </div>
          )}

          {/* Switch entre Perfil Público y Perfil Privado (Directora / Asesor) */}
          <div className="flex items-center gap-2">
            {esPublico ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setTipoLogin("asesor");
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
                    : `Asesor: ${asesorAutenticado?.nombre || ""}`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setPerfilModo("publico");
                    setAsesorAutenticado(null);
                    setTab("propiedades");
                  }}
                  className="inline-flex items-center gap-1 bg-white text-[#0B192C] px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-100"
                >
                  Ver Perfil Público
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Barra de Pestañas del Perfil Privado */}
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
              <Building2 className="w-4 h-4" /> Propiedades y Publicación
            </button>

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

            <button
              onClick={() => setTab("videos")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                tab === "videos"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Video className="w-4 h-4" /> Videos
            </button>

            <button
              onClick={() => setTab("ia")}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                tab === "ia"
                  ? "bg-[#D4AF37] text-[#0B192C]"
                  : "bg-slate-800 text-slate-200 hover:bg-slate-700"
              }`}
            >
              <Sparkles className="w-4 h-4" /> Copiloto IA
            </button>

            {esDirectora && (
              <button
                onClick={() => setTab("visibilidad")}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap ${
                  tab === "visibilidad"
                    ? "bg-[#D4AF37] text-[#0B192C]"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                }`}
              >
                <KeyRound className="w-4 h-4" /> Asesores y Ajustes
              </button>
            )}
          </nav>
        )}
      </header>

      {/* Modal de Inicio de Sesión para Perfil Privado (Asesor con Usuario/Contraseña o Directora) */}
      {modalLoginOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className="font-extrabold text-lg text-[#0B192C]">
                Acceso al Perfil Privado
              </h2>
              <button
                type="button"
                onClick={() => setModalLoginOpen(false)}
                className="text-xs text-slate-500 hover:text-slate-800"
              >
                Cerrar
              </button>
            </div>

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
                Directora ({BRAND.asesora})
              </button>
            </div>

            <form onSubmit={manejarLoginPrivado} className="space-y-3 text-sm">
              {tipoLogin === "asesor" && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Usuario del Asesor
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
                <input
                  type="password"
                  required
                  value={inputPass}
                  onChange={(e) => setInputPass(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />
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
            </form>
          </div>
        </div>
      )}

      {/* ============================================================
          PERFIL PÚBLICO ESTILO CORPORATIVO / FRANQUICIA DE ALTO NIVEL
         ============================================================ */}
      {esPublico && (
        <div className="space-y-12 pb-12">
          {/* Hero Principal con Buscador Integrado */}
          <section className="relative bg-[#0B192C] text-white overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')",
              }}
            />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-6">
              <div className="max-w-3xl space-y-3">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                  Asesoría Inmobiliaria Certificada • Licencia {BRAND.licencia}
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  Tu próximo hogar o inversión en Tijuana y Baja California
                </h1>
                <p className="text-slate-200 text-sm sm:text-base max-w-2xl">
                  Acompañamiento integral con certeza jurídica, evaluación
                  técnica y atención personalizada de{" "}
                  <strong className="text-white">{BRAND.asesora}</strong> —{" "}
                  {BRAND.nombre}.
                </p>
              </div>

              {/* Buscador tipo portal inmobiliario */}
              <div className="bg-white text-slate-900 p-4 sm:p-5 rounded-2xl shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <select
                  value={filtrosProp.operacion}
                  onChange={(e) =>
                    setFiltrosProp({ ...filtrosProp, operacion: e.target.value })
                  }
                  className="border border-slate-300 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold"
                >
                  <option value="Todas">Comprar o Rentar</option>
                  <option value="Venta">En Venta</option>
                  <option value="Renta">En Renta</option>
                </select>

                <select
                  value={filtrosProp.tipoInmueble}
                  onChange={(e) =>
                    setFiltrosProp({
                      ...filtrosProp,
                      tipoInmueble: e.target.value,
                    })
                  }
                  className="border border-slate-300 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold"
                >
                  <option value="Todos">Casa o Terreno</option>
                  <option value="Casa">Casa</option>
                  <option value="Terreno">Terreno</option>
                </select>

                <select
                  value={filtrosProp.municipio}
                  onChange={(e) =>
                    setFiltrosProp({ ...filtrosProp, municipio: e.target.value })
                  }
                  className="border border-slate-300 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold"
                >
                  <option value="Todos">Municipio (Todos)</option>
                  {MUNICIPIOS_BC.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Colonia o zona..."
                  value={filtrosProp.colonia}
                  onChange={(e) =>
                    setFiltrosProp({ ...filtrosProp, colonia: e.target.value })
                  }
                  className="border border-slate-300 rounded-xl px-3 py-2.5 text-xs sm:text-sm"
                />

                <button
                  type="button"
                  onClick={() => setTab("propiedades")}
                  className="bg-[#0B192C] hover:bg-slate-800 text-[#D4AF37] font-extrabold rounded-xl px-4 py-2.5 text-xs sm:text-sm flex items-center justify-center gap-2 transition"
                >
                  <Search className="w-4 h-4" /> Buscar Propiedades
                </button>
              </div>
            </div>
          </section>

          {/* Tarjetas de Servicios estilo Franquicia / Broker Corporativo */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#0B192C] text-[#D4AF37] flex items-center justify-center">
                <Home className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-lg text-[#0B192C]">
                Compra y Renta con Confianza
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Casas, residencias y terrenos seleccionados con revisión física y
                documental para que tomes una decisión segura.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#0B192C] text-[#D4AF37] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-lg text-[#0B192C]">
                Vende tu Propiedad al Mejor Valor
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Análisis comparativo de mercado, promoción profesional y
                acompañamiento notarial hasta el cierre de la operación.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#0B192C] text-[#D4AF37] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-lg text-[#0B192C]">
                Acompañamiento Crédito y Trámite
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Orientación clara en cada etapa del proceso inmobiliario y
                crediticio en Tijuana y Baja California.
              </p>
            </div>
          </section>

          {/* Catálogo Público Filtrado */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-2xl font-extrabold text-[#0B192C]">
                  Propiedades Destacadas
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Catálogo actualizado por {BRAND.nombre}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setFiltrosProp({
                    operacion: "Todas",
                    tipoInmueble: "Todos",
                    municipio: "Todos",
                    colonia: "",
                    precioMax: "",
                    pagoAceptado: "Todos",
                    estatus: "Todos",
                  })
                }
                className="text-xs font-bold text-amber-700 hover:underline"
              >
                Ver todas las propiedades
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {propiedades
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
                    : pr.colonia
                        .toLowerCase()
                        .includes(filtrosProp.colonia.toLowerCase())
                )
                .map((prop) => {
                  const esTerreno = prop.tipoInmueble === "Terreno";
                  const waMsg = encodeURIComponent(
                    `Hola ${BRAND.asesora}, me interesa la propiedad "${prop.titulo}" en ${prop.colonia}, ${prop.municipio}.`
                  );
                  return (
                    <div
                      key={prop.id}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                    >
                      <div className="relative">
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
                            {prop.operacion === "Renta" && (
                              <span className="text-xs font-normal text-slate-500">
                                {" "}
                                / mes
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-base text-slate-900">
                            {prop.titulo}
                          </h3>
                          <p className="text-xs text-slate-600 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-amber-700" />{" "}
                            {prop.colonia}, {prop.municipio}, B.C.
                          </p>
                          <p className="text-xs text-slate-500">
                            Terreno {prop.terrenoM2} m²
                            {!esTerreno &&
                              ` • Const. ${prop.construccionM2} m² • ${prop.recamaras} Rec. • ${prop.banos} Baños`}
                          </p>
                          <p className="text-xs text-slate-700 pt-1">
                            {prop.descripcion}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                          <a
                            href={`https://wa.me/52${BRAND.telefono.replace(
                              /\D/g,
                              ""
                            )}?text=${waMsg}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 bg-[#0B192C] hover:bg-slate-800 text-[#D4AF37] px-4 py-2 rounded-xl text-xs font-bold"
                          >
                            <Phone className="w-3.5 h-3.5" /> Solicitar Informes
                          </a>
                          <a
                            href={prop.mapsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-semibold text-slate-600 hover:underline inline-flex items-center gap-1"
                          >
                            Ubicación <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        </div>
      )}

      {/* ============================================================
          PERFIL PRIVADO (DIRECTORA Y ASESORES AUTENTICADOS)
         ============================================================ */}
      {esPrivado && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-7">
          {/* 1. PROPIEDADES Y PUBLICACIÓN POR DIRECTORA O ASESOR */}
          {tab === "propiedades" && (
            <div className="space-y-6">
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
                        setNuevaProp({
                          ...nuevaProp,
                          tipoInmueble: e.target.value,
                        })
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
                      placeholder="Ej. El Florido, Otay..."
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

                  <div>
                    <label className="text-xs font-semibold text-slate-700">
                      URL Foto (opcional)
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

                {/* Checklist físico/jurídico según casa o terreno */}
                <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
                  <h3 className="text-xs font-bold uppercase text-[#0B192C]">
                    {nuevaProp.tipoInmueble === "Terreno"
                      ? "Checklist Terreno (Crediterreno Infonavit y B.C.)"
                      : "Checklist Casa Habitación"}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                    {(nuevaProp.tipoInmueble === "Terreno"
                      ? REGLAS_TERRENO_LABELS
                      : REGLAS_CASA_LABELS
                    ).map(([key, label]) => {
                      const grupo =
                        nuevaProp.tipoInmueble === "Terreno"
                          ? "reglasTerreno"
                          : "reglasCasa";
                      return (
                        <label key={key} className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            checked={nuevaProp[grupo][key]}
                            onChange={(e) =>
                              setNuevaProp({
                                ...nuevaProp,
                                [grupo]: {
                                  ...nuevaProp[grupo],
                                  [key]: e.target.checked,
                                },
                              })
                            }
                            className="mt-0.5"
                          />
                          <span>{label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-4 text-xs font-medium">
                    <label className="inline-flex items-center gap-1.5">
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
                      Publicar en Portal Público
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={nuevaProp.publicarAutoFb}
                        onChange={(e) =>
                          setNuevaProp({
                            ...nuevaProp,
                            publicarAutoFb: e.target.checked,
                          })
                        }
                      />
                      Enviar a Facebook
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="bg-[#0B192C] text-[#D4AF37] px-6 py-2.5 rounded-xl text-sm font-extrabold hover:bg-slate-800"
                  >
                    + Publicar Propiedad
                  </button>
                </div>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {propiedades.map((prop) => {
                  const esTerreno = prop.tipoInmueble === "Terreno";
                  const grupoReglas = esTerreno ? "reglasTerreno" : "reglasCasa";
                  const listaReglas = esTerreno
                    ? REGLAS_TERRENO_LABELS
                    : REGLAS_CASA_LABELS;
                  const reglasObj = prop[grupoReglas] || {};
                  const cumplidas = listaReglas.filter(
                    ([k]) => reglasObj[k]
                  ).length;

                  return (
                    <div
                      key={prop.id}
                      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
                    >
                      <img
                        src={prop.fotos[0]}
                        alt={prop.titulo}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#0B192C] text-[#D4AF37]">
                              {prop.tipoInmueble} • {prop.operacion}
                            </span>
                            <span className="font-extrabold text-amber-700">
                              ${Number(prop.precio).toLocaleString("es-MX")} MXN
                            </span>
                          </div>
                          <h3 className="font-bold text-base text-[#0B192C]">
                            {prop.titulo}
                          </h3>
                          <p className="text-xs text-slate-600">
                            {prop.colonia}, {prop.municipio} • Publicó:{" "}
                            <strong>{prop.asesorPublicador}</strong>
                          </p>
                          <div className="flex items-center justify-between text-xs pt-1">
                            <span>
                              Checklist: {cumplidas}/{listaReglas.length}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setPropiedadChecklistOpenId(
                                  propiedadChecklistOpenId === prop.id
                                    ? null
                                    : prop.id
                                )
                              }
                              className="text-amber-700 font-semibold underline"
                            >
                              {propiedadChecklistOpenId === prop.id
                                ? "Ocultar"
                                : "Ver checklist"}
                            </button>
                          </div>
                          {propiedadChecklistOpenId === prop.id && (
                            <div className="p-2.5 rounded-lg bg-slate-50 border text-xs space-y-1">
                              {listaReglas.map(([k, lbl]) => (
                                <div key={k}>
                                  {reglasObj[k] ? "✓" : "○"} {lbl}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2 border-t">
                          <button
                            type="button"
                            onClick={() =>
                              copiarTexto(generarCopyPropiedad(prop), prop.id)
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B192C] text-xs font-bold"
                          >
                            {copiadoId === prop.id ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Copiado
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copiar Texto
                              </>
                            )}
                          </button>
                          <a
                            href={canales.facebook}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1877F2] text-white text-xs font-semibold"
                          >
                            <Share2 className="w-3.5 h-3.5" /> Facebook
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. ACM PDF + COMISIÓN POR RANGOS + COMISIÓN COMPARTIDA */}
          {tab === "calculadoras" && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 print:border-0 print:shadow-none">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                <div>
                  <span className="text-xs font-bold uppercase text-amber-700">
                    Análisis de Mercado Comparativo (ACM) • {BRAND.nombre}
                  </span>
                  <h2 className="text-xl font-extrabold text-[#0B192C]">
                    {acm.tituloInmueble}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {BRAND.asesora} • Lic. {BRAND.licencia} • Tel: {BRAND.telefono}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="print:hidden inline-flex items-center gap-2 bg-[#0B192C] text-[#D4AF37] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold"
                >
                  <Printer className="w-4 h-4" /> Imprimir / Guardar ACM en PDF
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm print:hidden">
                <div className="md:col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Inmueble Analizado
                  </label>
                  <input
                    type="text"
                    value={acm.tituloInmueble}
                    onChange={(e) =>
                      setAcm({ ...acm, tituloInmueble: e.target.value })
                    }
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Ubicación / Colonia (Busca similares en venta y estima m²)
                  </label>
                  <input
                    type="text"
                    value={acm.ubicacionGoogle}
                    onChange={(e) =>
                      setAcm({ ...acm, ubicacionGoogle: e.target.value })
                    }
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    Terreno (m²)
                  </label>
                  <input
                    type="number"
                    value={acm.m2Terreno}
                    onChange={(e) =>
                      setAcm({ ...acm, m2Terreno: Number(e.target.value) })
                    }
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    Valor m² Terreno (Editable)
                  </label>
                  <input
                    type="number"
                    value={acm.valorM2Terreno}
                    onChange={(e) =>
                      setAcm({
                        ...acm,
                        valorM2Terreno: Number(e.target.value),
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 mt-1 font-semibold"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    Construcción (m²)
                  </label>
                  <input
                    type="number"
                    value={acm.m2Construccion}
                    onChange={(e) =>
                      setAcm({
                        ...acm,
                        m2Construccion: Number(e.target.value),
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600">
                    Valor m² Construcción (Editable)
                  </label>
                  <input
                    type="number"
                    value={acm.valorM2Construccion}
                    onChange={(e) =>
                      setAcm({
                        ...acm,
                        valorM2Construccion: Number(e.target.value),
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 mt-1 font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-2 print:hidden">
                <h3 className="text-xs font-bold uppercase text-[#0B192C]">
                  Propiedades en Venta Cercanas / Similares ({propiedadesEnVentaCercanas.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {propiedadesEnVentaCercanas.map((p) => {
                    const marcada = idsSimilaresSeleccionados.includes(p.id);
                    return (
                      <label
                        key={p.id}
                        className={`flex items-start gap-2 p-3 rounded-xl border text-xs cursor-pointer ${
                          marcada
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-slate-50 text-slate-800 border-slate-200"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={marcada}
                          onChange={() =>
                            setIdsSimilaresSeleccionados((prev) =>
                              prev.includes(p.id)
                                ? prev.filter((id) => id !== p.id)
                                : [...prev, p.id]
                            )
                          }
                          className="mt-0.5"
                        />
                        <div>
                          <div className="font-bold">{p.titulo}</div>
                          <div
                            className={
                              marcada ? "text-amber-300" : "text-slate-600"
                            }
                          >
                            ${Number(p.precio).toLocaleString("es-MX")} MXN •{" "}
                            {p.colonia} • {p.terrenoM2} m² terreno
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border">
                  <span className="text-xs text-slate-500">Valor Físico Base</span>
                  <div className="text-xl font-extrabold text-[#0B192C]">
                    ${valorFisicoBase.toLocaleString("es-MX")} MXN
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border">
                  <span className="text-xs text-slate-500">
                    Promedio m² Comparables
                  </span>
                  <div className="text-xl font-extrabold text-[#0B192C]">
                    ${promedioM2ConstruccionSimilares.toLocaleString("es-MX")}{" "}
                    MXN/m²
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-[#0B192C] text-white">
                  <span className="text-xs text-slate-300">
                    Valor Sugerido de Mercado
                  </span>
                  <div className="text-2xl font-extrabold text-[#D4AF37]">
                    ${valorMercadoSugerido.toLocaleString("es-MX")} MXN
                  </div>
                </div>
              </div>

              {puedeVerComisiones && (
                <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-300 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-[#0B192C] flex items-center gap-2">
                      <Handshake className="w-4 h-4 text-amber-800" /> Honorarios por
                      Rango y Comisión Compartida
                    </h3>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#0B192C] text-[#D4AF37]">
                      Rango automático: {pctRangoAutomatico}% (&lt;$3M: 8% • $3M-$5M:
                      7% • &gt;$5M: 6%)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs print:hidden">
                    <label className="flex items-center gap-2 bg-white p-2.5 rounded-lg border font-medium">
                      <input
                        type="checkbox"
                        checked={acm.modoComisionAutomatico}
                        onChange={(e) =>
                          setAcm({
                            ...acm,
                            modoComisionAutomatico: e.target.checked,
                            comisionPctEditable: pctRangoAutomatico,
                          })
                        }
                      />
                      <span>% automático por rango</span>
                    </label>
                    <div>
                      <label className="font-semibold block">% Editable</label>
                      <input
                        type="number"
                        step="0.5"
                        disabled={acm.modoComisionAutomatico}
                        value={
                          acm.modoComisionAutomatico
                            ? pctRangoAutomatico
                            : acm.comisionPctEditable
                        }
                        onChange={(e) =>
                          setAcm({
                            ...acm,
                            comisionPctEditable: Number(e.target.value),
                          })
                        }
                        className="w-full border rounded-lg px-2.5 py-1.5 mt-1 bg-white font-bold"
                      />
                    </div>
                    <label className="flex items-center gap-2 bg-white p-2.5 rounded-lg border font-medium">
                      <input
                        type="checkbox"
                        checked={acm.aplicarMinimo100k}
                        onChange={(e) =>
                          setAcm({
                            ...acm,
                            aplicarMinimo100k: e.target.checked,
                          })
                        }
                      />
                      <span>Mín. $100,000 + IVA</span>
                    </label>
                    <label className="flex items-center gap-2 bg-white p-2.5 rounded-lg border font-bold text-[#0B192C]">
                      <input
                        type="checkbox"
                        checked={acm.compartirComision}
                        onChange={(e) =>
                          setAcm({
                            ...acm,
                            compartirComision: e.target.checked,
                          })
                        }
                      />
                      <span>Compartir Comisión</span>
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
                          {BRAND.nombre} ({pctVision}%):{" "}
                          <strong>
                            ${montoCompartidoVision.toLocaleString("es-MX")}
                          </strong>
                        </span>
                        <span>
                          {acm.colegaCompartidaNombre} ({pctColega}%):{" "}
                          <strong>
                            ${montoCompartidoColega.toLocaleString("es-MX")}
                          </strong>
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-200 text-xs">
                    <span>
                      Base: <strong>${comisionBaseFinal.toLocaleString("es-MX")}</strong> •
                      IVA ({acm.ivaFronteraPct}%):{" "}
                      <strong>${ivaComisionCalculado.toLocaleString("es-MX")}</strong>
                    </span>
                    <span className="text-sm font-extrabold text-[#0B192C]">
                      Total Honorarios + IVA: $
                      {comisionTotalConIva.toLocaleString("es-MX")} MXN
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3. FORMATOS PRIVADOS EDITABLES + ANEXAR NUEVOS FORMATOS */}
          {tab === "formatos" && (
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 print:hidden">
                <div>
                  <h2 className="font-bold text-base text-[#0B192C]">
                    Formatos Inmobiliarios Privados (Uso Interno / Notaría / Clientes)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Estos formatos solo están disponibles en el Perfil Privado.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setMostrarNuevoFormato(!mostrarNuevoFormato)}
                    className="inline-flex items-center gap-1.5 bg-amber-500 text-[#0B192C] px-3.5 py-2 rounded-lg text-xs font-bold"
                  >
                    <FilePlus2 className="w-4 h-4" /> Anexar Nuevo Formato
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 bg-[#0B192C] text-white px-3.5 py-2 rounded-lg text-xs font-bold"
                  >
                    <Printer className="w-4 h-4" /> Imprimir / PDF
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
                    setNuevoFormatoForm({
                      titulo: "",
                      cuerpo:
                        "FORMATO INMOBILIARIO PRIVADO\nFecha: {{FECHA}} | Ciudad: {{CIUDAD}}\nParte 1: {{PARTE1}} | Parte 2: {{PARTE2}}\nInmueble: {{INMUEBLE}}\nMonto: ${{MONTO}} MXN\nCláusulas: {{CLAUSULAS}}",
                    });
                    setMostrarNuevoFormato(false);
                  }}
                  className="bg-white p-5 rounded-2xl border-2 border-amber-400 space-y-3 print:hidden"
                >
                  <h3 className="font-bold text-sm text-[#0B192C]">
                    Nuevo Formato Inmobiliario Editable
                  </h3>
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
                    className="w-full border rounded-lg px-3 py-2 text-sm"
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
                    className="w-full border rounded-lg px-3 py-2 text-sm font-mono"
                  />
                  <button
                    type="submit"
                    className="bg-[#0B192C] text-white px-4 py-2 rounded-lg text-xs font-bold"
                  >
                    Guardar Formato
                  </button>
                </form>
              )}

              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 print:hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-slate-600">
                      Formato Seleccionado
                    </label>
                    <select
                      value={formatoActivo}
                      onChange={(e) => setFormatoActivo(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 mt-1 font-bold"
                    >
                      {todosLosFormatos.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600">
                      Propiedad
                    </label>
                    <select
                      value={docData.propiedadId}
                      onChange={(e) =>
                        setDocData({
                          ...docData,
                          propiedadId: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    >
                      {propiedades.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.titulo}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Parte 1 (Comprador / Prospecto)"
                    value={docData.parte1Nombre}
                    onChange={(e) =>
                      setDocData({ ...docData, parte1Nombre: e.target.value })
                    }
                    className="border rounded-lg px-3 py-2"
                  />
                  <input
                    type="text"
                    placeholder="Parte 2 (Propietario / Vendedor)"
                    value={docData.parte2Nombre}
                    onChange={(e) =>
                      setDocData({ ...docData, parte2Nombre: e.target.value })
                    }
                    className="border rounded-lg px-3 py-2"
                  />
                  <input
                    type="text"
                    placeholder="Monto Operación (MXN)"
                    value={docData.montoOperacion}
                    onChange={(e) =>
                      setDocData({ ...docData, montoOperacion: e.target.value })
                    }
                    className="border rounded-lg px-3 py-2"
                  />
                  <textarea
                    rows={2}
                    placeholder="Cláusulas adicionales..."
                    value={docData.clausulasAdicionales}
                    onChange={(e) =>
                      setDocData({
                        ...docData,
                        clausulasAdicionales: e.target.value,
                      })
                    }
                    className="border rounded-lg px-3 py-2 md:col-span-3"
                  />
                </div>
              </div>

              <div className="bg-white p-7 rounded-2xl border border-slate-300 space-y-3">
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="font-bold text-sm text-[#0B192C]">
                    {formatoActivo}
                  </span>
                  <button
                    type="button"
                    onClick={() => copiarTexto(renderTextoFormato(), "doc")}
                    className="print:hidden inline-flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-lg text-xs font-semibold"
                  >
                    <Copy className="w-3.5 h-3.5" />{" "}
                    {copiadoId === "doc" ? "Copiado" : "Copiar"}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800">
                  {renderTextoFormato()}
                </pre>
              </div>
            </div>
          )}

          {/* 4. CRM + PERFILAMIENTO MUO + VIVIENDA BIENESTAR + 18 PASOS */}
          {tab === "crm" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 print:hidden">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!nuevoProspecto.nombre.trim()) return;
                    const id = Date.now();
                    setProspectos([
                      {
                        id,
                        ...nuevoProspecto,
                        perfilMuo: {
                          edad: 30,
                          salarioDiarioIntegrado: 650,
                          salarioMensual: 19760,
                          saldoSubcuenta: 120000,
                          deudaMensual: 3500,
                          bimestresContinuos: 6,
                          tipoTrabajador: "Fijo / Permanente",
                          cambioAforeMenos6Meses: "No",
                          cambioEmpleo3Bimestres: "No",
                          usoMejoravit6Meses: "No",
                          comportamientoCrediticio: "Excelente (MOP 1 - Sin atrasos)",
                          docsEnRegla: true,
                        },
                      },
                      ...prospectos,
                    ]);
                    setProspectoActivoId(id);
                    setNuevoProspecto({
                      nombre: "",
                      telefono: "",
                      etapa: "Caliente",
                      tipoCredito: "Infonavit Individual",
                      montoDisponible: 1800000,
                      busca: "Casa",
                    });
                  }}
                  className="bg-white p-5 rounded-2xl border space-y-3"
                >
                  <h2 className="font-bold text-base text-[#0B192C]">
                    Nuevo Prospecto
                  </h2>
                  <input
                    type="text"
                    required
                    placeholder="Nombre"
                    value={nuevoProspecto.nombre}
                    onChange={(e) =>
                      setNuevoProspecto({
                        ...nuevoProspecto,
                        nombre: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="WhatsApp"
                    value={nuevoProspecto.telefono}
                    onChange={(e) =>
                      setNuevoProspecto({
                        ...nuevoProspecto,
                        telefono: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#0B192C] text-white py-2 rounded-lg text-sm font-bold"
                  >
                    Agregar al CRM
                  </button>
                </form>

                <div className="lg:col-span-2 space-y-3">
                  {prospectos.map((p) => {
                    const d = calcularDiagnosticoMuo(p.perfilMuo);
                    return (
                      <div
                        key={p.id}
                        className="bg-white p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-2"
                      >
                        <div>
                          <div className="font-bold text-[#0B192C]">
                            {p.nombre} •{" "}
                            <span className="text-amber-700">
                              {d.puntosTotales} pts MUO
                            </span>
                          </div>
                          <div className="text-xs text-slate-600">
                            DTI: {d.dtiPct}% •{" "}
                            {d.calificaBienestar
                              ? "Califica Vivienda Bienestar"
                              : "No aplica Vivienda Bienestar por salario"}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setProspectoActivoId(p.id)}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold"
                        >
                          Perfilar / PDF
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {prospectoSeleccionado && diagProspecto && (
                <div className="bg-white p-6 rounded-2xl border space-y-4 print:border-0">
                  <div className="flex items-center justify-between border-b pb-3">
                    <div>
                      <h3 className="font-extrabold text-lg text-[#0B192C]">
                        Perfilamiento MUO: {prospectoSeleccionado.nombre}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {BRAND.nombre} • {BRAND.asesora} • Lic. {BRAND.licencia}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="print:hidden inline-flex items-center gap-1.5 bg-[#0B192C] text-[#D4AF37] px-3.5 py-2 rounded-lg text-xs font-bold"
                    >
                      <Printer className="w-4 h-4" /> Imprimir PDF Prospecto
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs print:hidden">
                    <div>
                      <label className="font-semibold block">SDI (MXN)</label>
                      <input
                        type="number"
                        value={prospectoSeleccionado.perfilMuo.salarioDiarioIntegrado}
                        onChange={(e) =>
                          actualizarPerfilProspecto(
                            "salarioDiarioIntegrado",
                            Number(e.target.value)
                          )
                        }
                        className="w-full border rounded-lg px-2.5 py-1.5 mt-1"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block">
                        Bimestres Continuos
                      </label>
                      <input
                        type="number"
                        value={prospectoSeleccionado.perfilMuo.bimestresContinuos}
                        onChange={(e) =>
                          actualizarPerfilProspecto(
                            "bimestresContinuos",
                            Number(e.target.value)
                          )
                        }
                        className="w-full border rounded-lg px-2.5 py-1.5 mt-1"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block">
                        Tipo Trabajador
                      </label>
                      <select
                        value={prospectoSeleccionado.perfilMuo.tipoTrabajador}
                        onChange={(e) =>
                          actualizarPerfilProspecto(
                            "tipoTrabajador",
                            e.target.value
                          )
                        }
                        className="w-full border rounded-lg px-2.5 py-1.5 mt-1"
                      >
                        <option>Fijo / Permanente</option>
                        <option>Temporal / Eventual</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-semibold block">
                        Cambio AFORE &lt; 6m
                      </label>
                      <select
                        value={prospectoSeleccionado.perfilMuo.cambioAforeMenos6Meses}
                        onChange={(e) =>
                          actualizarPerfilProspecto(
                            "cambioAforeMenos6Meses",
                            e.target.value
                          )
                        }
                        className="w-full border rounded-lg px-2.5 py-1.5 mt-1"
                      >
                        <option>No</option>
                        <option>Sí</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-[#0B192C] text-white">
                      <div>Puntaje MUO Estimado</div>
                      <div className="text-2xl font-extrabold text-[#D4AF37]">
                        {diagProspecto.puntosTotales} pts
                      </div>
                      <div className="text-slate-300 mt-1">
                        Tradicional: 1,080 pts • Crediterreno: 980 pts • DTI:{" "}
                        {diagProspecto.dtiPct}%
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                      <strong>Vivienda del Bienestar:</strong>{" "}
                      {diagProspecto.calificaBienestar
                        ? "Califica por nivel salarial"
                        : "No califica por salario"}
                      <p className="text-slate-700 mt-1">
                        Requisitos: ingreso de 1 a 2 salarios mínimos (~$17,500
                        MXN/mes frontera), ≥ 3 bimestres continuos, sin vivienda
                        previa y sin Mejoravit en 6 meses.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                      <strong>Consejos:</strong> Mantener buen historial desde 1
                      año antes hasta firma en notaría, sin cambiar de empleo ni
                      AFORE, y tener actas, CURP, RFC, NSS y CSF sin errores.
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white p-6 rounded-2xl border space-y-2 print:hidden">
                <h3 className="font-bold text-sm text-[#0B192C]">
                  Checklist del Trámite Infonavit (18 Etapas)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                  {CHECKLIST_INFONAVIT_COMPLETO.map((paso, idx) => (
                    <label key={idx} className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        checked={!!checklistTramiteMarcado[idx]}
                        onChange={(e) =>
                          setChecklistTramiteMarcado({
                            ...checklistTramiteMarcado,
                            [idx]: e.target.checked,
                          })
                        }
                        className="mt-0.5"
                      />
                      <span>{paso}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. DIRECTORIOS */}
          {tab === "directorios" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {directorio.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-5 rounded-2xl border space-y-1.5"
                >
                  <div className="text-xs font-bold text-amber-700">
                    {item.categoria} • {item.registro}
                  </div>
                  <div className="font-bold text-[#0B192C]">{item.nombre}</div>
                  <div className="text-xs text-slate-600">📍 {item.direccion}</div>
                  <div className="text-xs font-semibold">📞 {item.telefono}</div>
                </div>
              ))}
            </div>
          )}

          {/* 6. VIDEOS */}
          {tab === "videos" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {videos.map((v) => (
                <div key={v.id} className="bg-white p-5 rounded-2xl border space-y-2">
                  <div className="font-bold text-[#0B192C]">{v.titulo}</div>
                  <div className="text-xs text-slate-600">{v.notas}</div>
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-[#0B192C] text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
                  >
                    Abrir Video
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* 7. COPILOTO IA */}
          {tab === "ia" && (
            <div className="bg-white p-6 rounded-2xl border space-y-3">
              <h2 className="font-bold text-base text-[#0B192C]">Copiloto IA</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!promptIa.trim()) return;
                  setRespuestaIa(
                    `Listo, ${BRAND.asesora}. Para "${promptIa}", recuerda validar los puntos MUO, el checklist físico/jurídico del inmueble o terreno y el formato correspondiente.`
                  );
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={promptIa}
                  onChange={(e) => setPromptIa(e.target.value)}
                  placeholder="Escribe tu consulta..."
                  className="flex-1 border rounded-lg px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="bg-[#0B192C] text-white px-4 py-2 rounded-lg text-sm font-bold"
                >
                  Consultar
                </button>
              </form>
              <div className="p-4 rounded-xl bg-slate-50 border text-sm">
                {respuestaIa}
              </div>
            </div>
          )}

          {/* 8. ASESORES CON USUARIO/CONTRASEÑA Y AJUSTES DE DIRECTORA */}
          {tab === "visibilidad" && esDirectora && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border space-y-4">
                <h2 className="font-bold text-base text-[#0B192C] flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-amber-700" /> Cuentas de
                  Asesores / Colaboradores
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!nuevoAsesor.nombre.trim() || !nuevoAsesor.usuario.trim() || !nuevoAsesor.contrasena.trim())
                      return;
                    setAsesores([
                      ...asesores,
                      { id: Date.now(), ...nuevoAsesor, activo: true },
                    ]);
                    setNuevoAsesor({
                      nombre: "",
                      usuario: "",
                      contrasena: "",
                      puedePublicar: true,
                      puedeVerComisiones: false,
                    });
                  }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs"
                >
                  <input
                    type="text"
                    required
                    placeholder="Nombre del asesor"
                    value={nuevoAsesor.nombre}
                    onChange={(e) =>
                      setNuevoAsesor({ ...nuevoAsesor, nombre: e.target.value })
                    }
                    className="border rounded-lg px-2.5 py-2"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Usuario"
                    value={nuevoAsesor.usuario}
                    onChange={(e) =>
                      setNuevoAsesor({ ...nuevoAsesor, usuario: e.target.value })
                    }
                    className="border rounded-lg px-2.5 py-2"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Contraseña"
                    value={nuevoAsesor.contrasena}
                    onChange={(e) =>
                      setNuevoAsesor({
                        ...nuevoAsesor,
                        contrasena: e.target.value,
                      })
                    }
                    className="border rounded-lg px-2.5 py-2"
                  />
                  <label className="flex items-center gap-1.5 sm:col-span-2">
                    <input
                      type="checkbox"
                      checked={nuevoAsesor.puedeVerComisiones}
                      onChange={(e) =>
                        setNuevoAsesor({
                          ...nuevoAsesor,
                          puedeVerComisiones: e.target.checked,
                        })
                      }
                    />
                    <span>Permitir ver comisiones y comisión compartida</span>
                  </label>
                  <button
                    type="submit"
                    className="bg-[#0B192C] text-white rounded-lg px-3 py-2 font-bold"
                  >
                    + Crear Asesor
                  </button>
                </form>

                <div className="space-y-2 text-xs">
                  {asesores.map((a) => (
                    <div
                      key={a.id}
                      className="p-3 rounded-xl bg-slate-50 border flex items-center justify-between gap-2"
                    >
                      <div>
                        <strong>{a.nombre}</strong> • Usuario:{" "}
                        <code className="bg-white px-1.5 py-0.5 rounded border">
                          {a.usuario}
                        </code>{" "}
                        • Clave:{" "}
                        <code className="bg-white px-1.5 py-0.5 rounded border">
                          {a.contrasena}
                        </code>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setAsesores(
                            asesores.map((item) =>
                              item.id === a.id
                                ? { ...item, activo: !item.activo }
                                : item
                            )
                          )
                        }
                        className={`px-2.5 py-1 rounded-lg font-bold ${
                          a.activo
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-rose-100 text-rose-900"
                        }`}
                      >
                        {a.activo ? "Activo" : "Suspendido"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border space-y-4">
                <h2 className="font-bold text-base text-[#0B192C]">
                  Seguridad y Webhook de Facebook
                </h2>
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Contraseña de Directora
                  </label>
                  <input
                    type="text"
                    value={passwordDirectora}
                    onChange={(e) => setPasswordDirectora(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    URL Webhook Facebook (Make.com / Zapier)
                  </label>
                  <input
                    type="url"
                    placeholder="https://hook.us1.make.com/..."
                    value={canales.facebookWebhookUrl}
                    onChange={(e) =>
                      setCanales({
                        ...canales,
                        facebookWebhookUrl: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm mt-1"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* Pie de Página */}
      <footer className="bg-[#0B192C] text-slate-300 text-xs py-6 px-4 sm:px-6 mt-12 border-t border-amber-500/30 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <strong className="text-white">{BRAND.nombre}</strong> •{" "}
            {BRAND.asesora} • Licencia Inmobiliaria{" "}
            <span className="text-[#D4AF37]">{BRAND.licencia}</span> • PROFECO{" "}
            {BRAND.profecoRegistro}
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> {BRAND.telefono}
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" /> {BRAND.correo}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
