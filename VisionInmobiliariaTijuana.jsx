import VisionGoogleMap from './components/VisionGoogleMap';
const [selectedPinId, setSelectedPinId] = useState(null);
import React, { useState, useMemo, useEffect, useRef } from 'react';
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
  Eye,
  EyeOff,
  Phone,
  X,
  ChevronRight,
  ChevronLeft,
  Copy,
  Check,
  Trash2,
  Mail,
  Upload,
  FileText,
  Plus,
  Building2,
  Scale,
  RotateCcw,
  KeyRound,
  Layers,
  Image as ImageIcon,
  Star,
  Link2,
  Percent,
  Filter
} from 'lucide-react';

// ============================================================================
// PERSISTENCIA LOCAL (INDEXEDDB + MIGRACIÓN DESDE LOCALSTORAGE)
// ============================================================================
const STORAGE_KEY = 'vision_inmobiliaria_tijuana_v2';
const DIRECTOR_EMAIL_KEY = 'vision_director_remembered_email_v2';

function getRememberedDirectorEmail() {
  try {
    return localStorage.getItem(DIRECTOR_EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

function setRememberedDirectorEmail(email, enabled) {
  try {
    if (enabled && email) {
      localStorage.setItem(DIRECTOR_EMAIL_KEY, email.toLowerCase().trim());
    } else {
      localStorage.removeItem(DIRECTOR_EMAIL_KEY);
    }
  } catch {
    // Ignorar en entornos restringidos
  }
}
const IDB_NAME = 'vision_inmobiliaria_tijuana_db';
const IDB_STORE = 'app_state';
const IDB_RECORD_KEY = 'state_v2';
const MAX_PROPERTY_IMAGES = 20;

const PROPERTY_STATUS_OPTIONS = [
  'EN VENTA',
  'DISPONIBLE',
  'APARTADA',
  'EN PROCESO DE VENTA',
  'EN RENTA',
  'VENDIDA / CERRADA'
];

const EMPTY_OWNER_DATA = {
  fullName: '',
  phone: '',
  email: '',
  rfc: '',
  curp: '',
  maritalStatus: 'Soltero/a',
  spouseName: '',
  spouseRfc: '',
  spouseCurp: '',
  address: '',
  idType: 'INE / IFE',
  idNumber: '',
  nationality: 'Mexicana',
  occupation: '',
  deedNumber: '',
  deedDate: '',
  notaryInfo: '',
  powerOfAttorney: ''
};

// ============================================================================
// HASH DE CONTRASEÑA EN CLIENTE (SIN TEXTO PLANO)
// ============================================================================
async function hashPassword(plainText) {
  const clean = String(plainText || '');
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(`vision_tj_salt_v2:${clean}`);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const hex = Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return `sha256:${hex}`;
  }
  let h = 2166136261;
  for (let i = 0; i < clean.length; i++) {
    h ^= clean.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv:${(h >>> 0).toString(16)}`;
}

function openVisionDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB no disponible'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function readStateFromIDB() {
  try {
    const db = await openVisionDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(IDB_RECORD_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function writeStateToIDB(state) {
  try {
    const db = await openVisionDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put(state, IDB_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignorar errores de cuota o entorno restringido
  }
}

async function clearStateInIDB() {
  try {
    const db = await openVisionDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.delete(IDB_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignorar
  }
}

function readLegacyLocalStorageState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// ============================================================================
// COMPRESIÓN Y REDIMENSIONADO DE IMÁGENES EN CLIENTE (MÁX. 1600PX, JPEG)
// ============================================================================
function compressImageFile(file, maxDimension = 1600, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Error al leer archivo'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagen no compatible'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function isValidImageUrl(url) {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function normalizeMapsUrl(rawUrl, fallbackQuery = 'Tijuana Baja California') {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fallbackQuery)}`;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function normalizePropertyImages(prop) {
  const rawList =
    Array.isArray(prop.images) && prop.images.length > 0
      ? prop.images
      : prop.image
      ? [prop.image]
      : [];
  const cleaned = rawList.filter(Boolean).slice(0, MAX_PROPERTY_IMAGES);
  const coverIndex =
    typeof prop.coverIndex === 'number' && prop.coverIndex >= 0 && prop.coverIndex < cleaned.length
      ? prop.coverIndex
      : 0;
  return {
    images: cleaned,
    coverIndex,
    image: cleaned[coverIndex] || prop.image || ''
  };
}

function hydratePropertiesList(list) {
  return (list || []).map((prop) => {
    const norm = normalizePropertyImages(prop);
    const pct = Number(prop.sharedCommissionPct || 0);
    return {
      ...prop,
      images: norm.images,
      coverIndex: norm.coverIndex,
      image: norm.image,
      isShared: typeof prop.isShared === 'boolean' ? prop.isShared : pct > 0,
      sharedCommissionPct: Number.isFinite(pct) ? pct : 0,
      ownerData: {
        ...EMPTY_OWNER_DATA,
        ...(prop.ownerData || {})
      }
    };
  });
}

function calcSharedCommissionAmount(price, pct) {
  const p = Number(price) || 0;
  const r = Number(pct) || 0;
  if (p <= 0 || r <= 0) return 0;
  return Math.round((p * r) / 100);
}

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
    <g stroke="url(#gold24k)" strokeWidth="2.6" strokeLinecap="round">
      <line x1="60" y1="10" x2="60" y2="22" />
      <line x1="45" y1="14" x2="50" y2="24" />
      <line x1="75" y1="14" x2="70" y2="24" />
      <line x1="33" y1="24" x2="41" y2="31" />
      <line x1="87" y1="24" x2="79" y2="31" />
      <line x1="25" y1="36" x2="35" y2="40" />
      <line x1="95" y1="36" x2="85" y2="40" />
    </g>
    <path
      d="M42 46C42 36.0589 50.0589 28 60 28C69.9411 28 78 36.0589 78 46"
      stroke="url(#gold24k)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path d="M16 32H34L48 59L40 66L16 32Z" fill="url(#gold24k)" />
    <path d="M104 32H86L68 68L78 73L104 32Z" fill="url(#gold24k)" />
    <path d="M44 74L60 106L76 74L67 70L60 85L53 70L44 74Z" fill="url(#gold24k)" />
    <path
      d="M39 62L60 44L81 62"
      stroke="url(#gold24k)"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="69" y="45" width="5" height="9" fill="url(#gold24k)" />
    <path
      d="M55 66V59C55 56.2386 57.2386 54 60 54C62.7614 54 65 56.2386 65 59V66H55Z"
      fill="url(#gold24k)"
    />
    <line x1="60" y1="54" x2="60" y2="66" stroke="#16324F" strokeWidth="1.5" />
    <line x1="55" y1="60" x2="65" y2="60" stroke="#16324F" strokeWidth="1.5" />
    <path
      d="M24 74C38 64 52 68 65 73C77 77 88 75 96 69C88 79 75 82 62 77C49 72 36 69 24 74Z"
      fill="url(#gold24k)"
    />
  </svg>
);

// ============================================================================
// COMPONENTE REUTILIZABLE DE CAMPO CONTRASEÑA CON OJITO Y AUTOCOMPLETAR
// ============================================================================
function PasswordField({
  value,
  onChange,
  placeholder = 'Contraseña',
  required = false,
  minLength,
  id,
  name = 'password',
  autoComplete = 'new-password',
  className = ''
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        required={required}
        minLength={minLength}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-lg border border-[#C89D3C]/50 bg-white pr-10 pl-3 py-2 text-sm text-[#16324F] focus:border-[#C89D3C] focus:outline-none ${className}`}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#16324F]/65 hover:text-[#16324F]"
      >
        {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
}

// ============================================================================
// GESTOR REUTILIZABLE DE GALERÍA (SUBIDA + URL + COMPRESIÓN + PORTADA + BORRAR)
// ============================================================================
function PropertyImageManager({
  images = [],
  coverIndex = 0,
  onChange,
  maxImages = MAX_PROPERTY_IMAGES,
  title = 'Galería de imágenes (máx. 20)'
}) {
  const [urlInput, setUrlInput] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [processing, setProcessing] = useState(false);

  const safeImages = Array.isArray(images) ? images : [];
  const remaining = Math.max(0, maxImages - safeImages.length);

  const handleFilesChange = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (!files.length) return;

    if (remaining <= 0) {
      setStatusMsg(`Ya alcanzaste el límite de ${maxImages} imágenes en esta propiedad.`);
      return;
    }

    const selected = files.slice(0, remaining);
    if (files.length > remaining) {
      setStatusMsg(
        `Solo se agregaron ${remaining} foto(s) para respetar el límite de ${maxImages} imágenes.`
      );
    } else {
      setStatusMsg('');
    }

    setProcessing(true);
    try {
      const compressedList = [];
      for (const file of selected) {
        if (!file.type.startsWith('image/')) continue;
        const compressed = await compressImageFile(file);
        compressedList.push(compressed);
      }
      if (compressedList.length > 0) {
        const nextImages = [...safeImages, ...compressedList].slice(0, maxImages);
        onChange({ images: nextImages, coverIndex });
      }
    } catch {
      setStatusMsg('No se pudo procesar alguna de las imágenes seleccionadas.');
    } finally {
      setProcessing(false);
    }
  };

  const handleAddUrl = () => {
    const cleanUrl = urlInput.trim();
    if (!cleanUrl) return;
    if (remaining <= 0) {
      setStatusMsg(`Ya alcanzaste el límite de ${maxImages} imágenes en esta propiedad.`);
      return;
    }
    if (!isValidImageUrl(cleanUrl)) {
      setStatusMsg('Ingresa un enlace válido que comience con http:// o https://');
      return;
    }
    const nextImages = [...safeImages, cleanUrl].slice(0, maxImages);
    onChange({ images: nextImages, coverIndex });
    setUrlInput('');
    setStatusMsg('');
  };

  const handleSetCover = (idx) => {
    onChange({ images: safeImages, coverIndex: idx });
  };

  const handleRemoveImage = (idx) => {
    const nextImages = safeImages.filter((_, i) => i !== idx);
    let nextCover = coverIndex;
    if (nextImages.length === 0) {
      nextCover = 0;
    } else if (idx === coverIndex) {
      nextCover = 0;
    } else if (idx < coverIndex) {
      nextCover = Math.max(0, coverIndex - 1);
    }
    onChange({ images: nextImages, coverIndex: nextCover });
  };

  return (
    <div className="p-3.5 rounded-xl bg-[#F7F3EB] border border-[#C89D3C]/50 space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-bold text-[#16324F] flex items-center gap-1.5">
          <ImageIcon className="w-4 h-4 text-[#C89D3C]" />
          {title}
        </span>
        <span className="px-2 py-0.5 rounded bg-[#16324F] text-[#E6C26B] font-semibold">
          {safeImages.length} / {maxImages} fotos
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-2">
        <label className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-dashed border-[#C89D3C] bg-white cursor-pointer font-semibold text-[#16324F] hover:bg-[#EFE6D5]/60">
          <Upload className="w-4 h-4 text-[#9E7621]" />
          {processing ? 'Comprimiendo...' : 'Subir fotos (PC / Celular)'}
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={processing || remaining <= 0}
            onChange={handleFilesChange}
            className="hidden"
          />
        </label>

        <div className="flex items-center gap-1.5">
          <div className="relative flex-1">
            <Link2 className="w-3.5 h-3.5 text-[#16324F]/50 absolute left-2.5 top-2.5" />
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddUrl();
                }
              }}
              placeholder="Pegar enlace de imagen (https://...)"
              className="w-full rounded-lg border border-[#C89D3C]/40 bg-white pl-8 pr-2.5 py-2 text-xs"
            />
          </div>
          <button
            type="button"
            disabled={remaining <= 0}
            onClick={handleAddUrl}
            className="px-3 py-2 rounded-lg bg-[#16324F] text-[#E6C26B] font-semibold disabled:opacity-50"
          >
            Agregar
          </button>
        </div>
      </div>

      {statusMsg && <p className="text-[11px] font-semibold text-amber-800">{statusMsg}</p>}

      {safeImages.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 pt-1">
          {safeImages.map((imgUrl, idx) => {
            const isCover = idx === coverIndex;
            return (
              <div
                key={`${idx}-${imgUrl.slice(0, 24)}`}
                className={`relative rounded-lg overflow-hidden border bg-white aspect-video group ${
                  isCover ? 'border-2 border-[#C89D3C] ring-2 ring-[#C89D3C]/30' : 'border-[#EFE6D5]'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`Foto ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                {isCover && (
                  <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#16324F] text-[#E6C26B] text-[10px] font-bold flex items-center gap-0.5">
                    <Star className="w-2.5 h-2.5 fill-current" />
                    Portada
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-1 bg-black/65 flex items-center justify-between gap-1">
                  <button
                    type="button"
                    onClick={() => handleSetCover(idx)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                      isCover
                        ? 'bg-[#C89D3C] text-[#16324F]'
                        : 'bg-white/90 text-[#16324F] hover:bg-[#E6C26B]'
                    }`}
                  >
                    {isCover ? 'Activa' : 'Portada'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="p-1 rounded bg-rose-700 text-white hover:bg-rose-800"
                    title="Eliminar foto"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// OPCIONES DE TIPOS DE AVALÚO PARA PERITOS
// ============================================================================
const APPRAISAL_TYPES = [
  {
    id: 'comercial',
    label: 'Comercial',
    desc: 'Fijar precio de venta, negociar o decisiones de inversión; requiere cédula profesional e inscripción en colegio de valuadores.'
  },
  {
    id: 'fiscal_catastral',
    label: 'Fiscal / Catastral',
    desc: 'Utilizado ante notaría para cálculo de ISAI (Impuesto Sobre Adquisición de Inmuebles) y trámites municipales.'
  },
  {
    id: 'bancario_hipotecario',
    label: 'Bancario / Hipotecario',
    desc: 'Obligatorio para créditos con instituciones bancarias.'
  },
  {
    id: 'infonavit',
    label: 'INFONAVIT',
    desc: 'Dictamen oficial que determina valor comercial y condiciones físicas del inmueble para crédito Infonavit.'
  },
  {
    id: 'judicial',
    label: 'Judicial',
    desc: 'Solicitado para juicios sucesorios (herencias), divorcios o litigios.'
  }
];

const SALE_PROCESS_STAGES = [
  'Disponible / Promoción',
  'Apartado',
  'Contrato de Promesa',
  'Avalúo en Proceso',
  'Certificado Hipotecario',
  'Certificado Fiscal',
  'Certificado CESPT',
  'Predial al Corriente',
  'Luz al Corriente',
  'Trámite INFONAVIT en Curso',
  'Escrituración / Notaría'
];

// ============================================================================
// DATOS INICIALES (SIN CONTRASEÑAS PREGUARDADAS)
// ============================================================================
const INITIAL_PROPERTIES = hydratePropertiesList([
  {
    id: 'PROP-001',
    title: 'Terreno Habitacional Urbanizado — Calle 7 #7614, Col. El Pípila',
    operation: 'Venta',
    type: 'Terreno',
    zone: 'Casa Blanca / Las Torres',
    colony: 'El Pípila (a 2 min de Casa Blanca y Las Torres)',
    address: 'Calle 7 #7614, Col. El Pípila, C.P. 22206, Tijuana, B.C.',
    cadastralKey: 'PP-007-7614-01',
    realFolio: 'FR-TIJ-984320',
    partida: 'Partida 4512-B Tomo 88',
    boundaries:
      'Norte: 10.00 m con Calle 7 | Sur: 10.00 m con Lote 19 | Oriente: 20.00 m con Lote 14 | Poniente: 20.00 m con Lote 12',
    processStage: 'Apartado',
    infonavitStage: 'Verificación de Polígono y Dictamen Técnico',
    isShared: true,
    sharedCommissionPct: 2.5,
    ownerData: {
      ...EMPTY_OWNER_DATA,
      fullName: 'Lic. Adriana Arroyo',
      phone: '664 797 6755',
      email: 'lic.adrianainmobiliaria@gmail.com',
      maritalStatus: 'Soltero/a',
      address: 'Tijuana, Baja California, México',
      nationality: 'Mexicana'
    },
    processFlags: {
      apartado: true,
      contratoPromesa: false,
      avaluo: false,
      certificadoHipotecario: false,
      certificadoFiscal: true,
      certificadoCespt: true,
      predialCorriente: true,
      luzCorriente: true,
      infonavitActivo: true
    },
    visibility: {
      publicFields: [
        'title',
        'operation',
        'type',
        'zone',
        'colony',
        'price',
        'landArea',
        'description',
        'mapsUrl'
      ],
      advisorFields: ['address', 'cadastralKey', 'processStage', 'infonavitStage', 'processFlags'],
      directorOnlyFields: ['realFolio', 'partida', 'boundaries', 'advisorId']
    },
    price: 1500000,
    currency: 'MXN',
    promoNote: 'Precio vigente en diciembre — sube a $1,650,000 MXN en enero',
    status: 'EN VENTA',
    landArea: 200,
    buildArea: 0,
    bedrooms: 0,
    bathrooms: 0,
    hasReel: true,
    advisorId: 'DIR-01',
    advisorName: 'Lic. Adriana Arroyo',
    coords: { x: 68, y: 48 },
    mapsUrl: 'https://maps.app.goo.gl/5V3fkCXksGM9Nx5P8?g_st=ac',
    coverIndex: 0,
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80'
    ],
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
    cadastralKey: 'CB-042-0412-09',
    realFolio: 'FR-TIJ-772190',
    partida: 'Partida 9910-A Tomo 104',
    boundaries:
      'Norte: 8.50 m con Privada del Sol | Sur: 8.50 m con Área Verde | Oriente: 16.00 m con Casa 410 | Poniente: 16.00 m con Casa 414',
    processStage: 'Contrato de Promesa',
    infonavitStage: 'Avalúo Infonavit Asignado',
    isShared: true,
    sharedCommissionPct: 2,
    ownerData: { ...EMPTY_OWNER_DATA },
    processFlags: {
      apartado: true,
      contratoPromesa: true,
      avaluo: true,
      certificadoHipotecario: true,
      certificadoFiscal: true,
      certificadoCespt: true,
      predialCorriente: true,
      luzCorriente: true,
      infonavitActivo: true
    },
    visibility: {
      publicFields: [
        'title',
        'operation',
        'type',
        'zone',
        'colony',
        'price',
        'landArea',
        'buildArea',
        'bedrooms',
        'bathrooms',
        'description',
        'mapsUrl'
      ],
      advisorFields: ['address', 'cadastralKey', 'processStage', 'infonavitStage', 'processFlags'],
      directorOnlyFields: ['realFolio', 'partida', 'boundaries', 'advisorId']
    },
    price: 2350000,
    currency: 'MXN',
    promoNote: '',
    status: 'EN VENTA',
    landArea: 135,
    buildArea: 148,
    bedrooms: 3,
    bathrooms: 2.5,
    hasReel: true,
    advisorId: 'DIR-01',
    advisorName: 'Lic. Adriana Arroyo',
    coords: { x: 64, y: 42 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Casa+Blanca+Tijuana+Baja+California',
    coverIndex: 0,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80'
    ],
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
    cadastralKey: 'FL-011-0108-03',
    realFolio: 'FR-TIJ-551094',
    partida: 'Partida 3102-C Tomo 61',
    boundaries:
      'Norte: 8.00 m con Av. Principal | Sur: 8.00 m con Lote 5 | Oriente: 15.00 m con Casa 106 | Poniente: 15.00 m con Casa 110',
    processStage: 'Apartado',
    infonavitStage: 'Integración de Expediente',
    isShared: false,
    sharedCommissionPct: 0,
    ownerData: { ...EMPTY_OWNER_DATA },
    processFlags: {
      apartado: true,
      contratoPromesa: false,
      avaluo: false,
      certificadoHipotecario: false,
      certificadoFiscal: false,
      certificadoCespt: true,
      predialCorriente: true,
      luzCorriente: true,
      infonavitActivo: false
    },
    visibility: {
      publicFields: [
        'title',
        'operation',
        'type',
        'zone',
        'colony',
        'price',
        'landArea',
        'buildArea',
        'bedrooms',
        'bathrooms',
        'description',
        'mapsUrl'
      ],
      advisorFields: ['address', 'cadastralKey', 'processStage', 'infonavitStage', 'processFlags'],
      directorOnlyFields: ['realFolio', 'partida', 'boundaries', 'advisorId']
    },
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
    coverIndex: 0,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80'
    ],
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
    cadastralKey: 'CH-003-0230-14',
    realFolio: 'FR-TIJ-339180',
    partida: 'Partida 7781-D Tomo 92',
    boundaries:
      'Norte: 10.00 m con Calle Sonora | Sur: 10.00 m con Lote 8 | Oriente: 20.00 m con Residencia 228 | Poniente: 20.00 m con Residencia 232',
    processStage: 'Escrituración / Notaría',
    infonavitStage: 'No aplica (Renta)',
    isShared: false,
    sharedCommissionPct: 0,
    ownerData: { ...EMPTY_OWNER_DATA },
    processFlags: {
      apartado: true,
      contratoPromesa: true,
      avaluo: true,
      certificadoHipotecario: true,
      certificadoFiscal: true,
      certificadoCespt: true,
      predialCorriente: true,
      luzCorriente: true,
      infonavitActivo: false
    },
    visibility: {
      publicFields: [
        'title',
        'operation',
        'type',
        'zone',
        'colony',
        'price',
        'landArea',
        'buildArea',
        'bedrooms',
        'bathrooms',
        'description',
        'mapsUrl'
      ],
      advisorFields: ['address', 'cadastralKey', 'processStage', 'infonavitStage', 'processFlags'],
      directorOnlyFields: ['realFolio', 'partida', 'boundaries', 'advisorId']
    },
    price: 28000,
    currency: 'MXN',
    promoNote: 'Renta mensual • Incluye mantenimiento',
    status: 'EN RENTA',
    landArea: 200,
    buildArea: 220,
    bedrooms: 3,
    bathrooms: 3,
    hasReel: true,
    advisorId: 'DIR-01',
    advisorName: 'Lic. Adriana Arroyo',
    coords: { x: 45, y: 46 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chapultepec+Tijuana+Baja+California',
    coverIndex: 0,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80'
    ],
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
]);

const INITIAL_ACCOUNTS = [
  {
    id: 'DIR-01',
    name: 'Lic. Adriana Arroyo',
    accountType: 'Directora',
    email: 'lic.adrianainmobiliaria@gmail.com',
    phone: '664 797 6755',
    license: 'TIJ20260041',
    address: 'Tijuana, Baja California, México',
    hasExperience: true,
    experienceDuration: 'Más de 10 años en bienes raíces Tijuana',
    hasCar: true,
    driverLicense: 'Vigente B.C.',
    colonies: ['Casa Blanca', 'Las Torres', 'El Pípila', 'Chapultepec', 'Zona Río', 'El Florido'],
    shareCommission: 'SÍ',
    infonavitCert: 'EC0903.02 / Asesor Certificado',
    otherCerts: 'Agente Profesional Inmobiliario Certificado TIJ20260041',
    appraisalTypes: ['Comercial', 'INFONAVIT'],
    status: 'Activo',
    tempPassword: '',
    passwordHash: '',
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
    accountType: 'Asesor',
    email: 'carlos.asesor@visiontijuana.mx',
    phone: '664 312 8890',
    license: 'En trámite',
    address: 'Blvd. Díaz Ordaz #1420, Tijuana, B.C.',
    hasExperience: true,
    experienceDuration: '2 años',
    hasCar: true,
    driverLicense: 'Licencia Automovilista B.C.',
    colonies: ['El Florido', 'Mariano Matamoros'],
    shareCommission: 'SÍ',
    infonavitCert: 'En proceso EC0903.02',
    otherCerts: '',
    appraisalTypes: [],
    status: 'Activo',
    tempPassword: '',
    passwordHash: '',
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
    accountType: 'Asesor',
    email: 'fernanda.rios@visiontijuana.mx',
    phone: '664 519 4410',
    license: 'En trámite',
    address: 'Av. Paseo de los Héroes #910, Zona Río, Tijuana, B.C.',
    hasExperience: false,
    experienceDuration: 'Sin experiencia previa',
    hasCar: true,
    driverLicense: 'Vigente',
    colonies: ['Zona Río', 'Chapultepec'],
    shareCommission: 'NO',
    infonavitCert: '',
    otherCerts: '',
    appraisalTypes: [],
    status: 'Pendiente de aprobación',
    tempPassword: '',
    passwordHash: '',
    permissions: {
      publishDirect: false,
      changeCriticalStatus: false,
      viewAllLeads: false,
      generateContracts: false
    }
  }
];

const INITIAL_NOTARIES = [
  {
    id: 'NOT-01',
    name: 'Notaría Pública No. 12 de Tijuana',
    notary: 'Lic. Jorge Alberto Limón',
    phone: '664 684 2210',
    email: 'contacto@notaria12tijuana.mx',
    address: 'Blvd. Sánchez Taboada #10214, Zona Río, Tijuana, B.C.',
    specialty: 'Escrituración Infonavit, Crediterreno, Compraventa y Poderes'
  },
  {
    id: 'NOT-02',
    name: 'Notaría Pública No. 7 de Tijuana',
    notary: 'Lic. María Elena Gastélum',
    phone: '664 681 5509',
    email: 'notaria7@tijuananotarios.mx',
    address: 'Calle Revolución #1450, Zona Centro, Tijuana, B.C.',
    specialty: 'Sucesiones, Régimen Condominal, Certificaciones y Fideicomisos'
  }
];

const INITIAL_APPRAISERS = [
  {
    id: 'PER-01',
    name: 'Ing. Arq. Marco Antonio Robles',
    license: 'CED-VAL-44910 • Colegio de Valuadores B.C.',
    phone: '664 622 9981',
    email: 'mrobles.valuacion@correo.mx',
    colonies: ['Casa Blanca', 'Las Torres', 'El Pípila', 'El Florido', 'Zona Río'],
    appraisalTypes: ['Comercial', 'Fiscal / Catastral', 'Bancario / Hipotecario', 'INFONAVIT']
  },
  {
    id: 'PER-02',
    name: 'Arq. Silvia Elena Núñez',
    license: 'PER-JUD-19823 • Padrón de Peritos',
    phone: '664 701 3340',
    email: 'snunez.peritajes@correo.mx',
    colonies: ['Chapultepec', 'Hipódromo', 'Playas de Tijuana', 'Zona Río'],
    appraisalTypes: ['Comercial', 'Fiscal / Catastral', 'Judicial']
  }
];

const INITIAL_CONTRACT_TEMPLATES = {
  'Contrato de Intermediación Inmobiliaria (NOM-247-SE-2021)': {
    fileName: 'intermediacion_nom247_vision_tijuana.html',
    fileFormat: 'HTML / Plantilla',
    body: `CONTRATO DE INTERMEDIACIÓN INMOBILIARIA — NOM-247-SE-2021
Ciudad: {{CIUDAD_FECHA}}
Agente / Directora: {{DIRECTORA_NOMBRE}} (Licencia Estatal Folio {{LICENCIA_DIRECTORA}}, Tel: {{TEL_DIRECTORA}}, Correo: {{CORREO_DIRECTORA}})

DATOS DEL VENDEDOR / PROPIETARIO:
Nombre: {{VENDEDOR_NOMBRE}} | Tel: {{VENDEDOR_TEL}} | RFC: {{VENDEDOR_RFC}} | CURP: {{VENDEDOR_CURP}}
Estado Civil: {{VENDEDOR_ESTADO_CIVIL}} | Domicilio: {{VENDEDOR_DOMICILIO}}

DATOS DEL COMPRADOR:
Nombre: {{COMPRADOR_NOMBRE}} | RFC: {{COMPRADOR_RFC}} | CURP: {{COMPRADOR_CURP}}

DATOS DEL INMUEBLE / TERRENO:
Ubicación: {{INMUEBLE_UBICACION}} | Clave Catastral: {{CLAVE_CATASTRAL}} | Folio Real: {{FOLIO_REAL}} | Partida: {{PARTIDA}}
Escritura: {{VENDEDOR_ESCRITURA}} | Notaría: {{VENDEDOR_NOTARIA}}
Medidas y Colindancias: {{MEDIDAS_COLINDANCIAS}}

CONDICIONES ECONÓMICAS Y FECHAS:
Monto de Operación: {{MONTO_OPERACION}} | Apartado / Anticipo: {{MONTO_APARTADO}} | Modalidad: {{MODALIDAD_PAGO}}
Fecha de Firma: {{FECHA_FIRMA}} | Vigencia / Cierre Estimado: {{FECHA_CIERRE}}

CLAUSULADO NOM-247-SE-2021:
Se hace entrega de Carta de Derechos del Consumidor, Aviso de Privacidad (LFPDPPP) y verificación documental previa.`
  },
  'Carta Oferta y Recibo de Apartado': {
    fileName: 'carta_oferta_apartado_vision.txt',
    fileFormat: 'TXT / Plantilla',
    body: `CARTA OFERTA Y RECIBO DE APARTADO INMOBILIARIO
Fecha: {{FECHA_FIRMA}} — {{CIUDAD_FECHA}}

Oferente / Comprador: {{COMPRADOR_NOMBRE}} (RFC: {{COMPRADOR_RFC}} | CURP: {{COMPRADOR_CURP}})
Propietario / Vendedor: {{VENDEDOR_NOMBRE}} (Tel: {{VENDEDOR_TEL}} | RFC: {{VENDEDOR_RFC}} | CURP: {{VENDEDOR_CURP}})
Inmueble / Terreno: {{INMUEBLE_UBICACION}} (Clave Catastral: {{CLAVE_CATASTRAL}} | Folio Real: {{FOLIO_REAL}})
Medidas y Colindancias: {{MEDIDAS_COLINDANCIAS}}

Monto Ofertado: {{MONTO_OPERACION}}
Cantidad Recibida por Apartado: {{MONTO_APARTADO}} ({{MODALIDAD_PAGO}})
Fecha Límite de Formalización / Promesa: {{FECHA_CIERRE}}

Intermedia: {{DIRECTORA_NOMBRE}} — VISIÓN Inmobiliaria Tijuana (Lic. {{LICENCIA_DIRECTORA}}).`
  },
  'Contrato Preparatorio de Promesa de Compraventa': {
    fileName: 'promesa_compraventa_vision_tijuana.docx.txt',
    fileFormat: 'DOCX / Plantilla',
    body: `CONTRATO PREPARATORIO DE PROMESA DE COMPRAVENTA
Lugar y Fecha: {{CIUDAD_FECHA}} — Fecha de Firma: {{FECHA_FIRMA}}

PROPIETARIO VENDEDOR:
Nombre: {{VENDEDOR_NOMBRE}} | Tel: {{VENDEDOR_TEL}} | Nacionalidad: {{VENDEDOR_NACIONALIDAD}}
RFC: {{VENDEDOR_RFC}} | CURP: {{VENDEDOR_CURP}} | Identificación: {{VENDEDOR_ID}}
Estado Civil: {{VENDEDOR_ESTADO_CIVIL}}
Cónyuge (si aplica): {{VENDEDOR_CONYUGE}}
Domicilio para notificaciones: {{VENDEDOR_DOMICILIO}}

COMPRADOR:
Nombre: {{COMPRADOR_NOMBRE}} — RFC: {{COMPRADOR_RFC}} — CURP: {{COMPRADOR_CURP}}

INMUEBLE / TERRENO OBJETO DE LA OPERACIÓN:
Dirección: {{INMUEBLE_UBICACION}}
Escritura No.: {{VENDEDOR_ESCRITURA}} | Notaría: {{VENDEDOR_NOTARIA}}
Clave Catastral: {{CLAVE_CATASTRAL}} | Folio Real: {{FOLIO_REAL}} | Partida: {{PARTIDA}}
Medidas y Colindancias: {{MEDIDAS_COLINDANCIAS}}

PRECIO PACTADO Y ESQUEMA:
Precio Total: {{MONTO_OPERACION}} | Anticipo / Enganche / Apartado: {{MONTO_APARTADO}} | Esquema: {{MODALIDAD_PAGO}}
Fecha Compromiso de Escrituración / Cierre: {{FECHA_CIERRE}}

Asesoría y Gestoría: {{DIRECTORA_NOMBRE}} (Lic. {{LICENCIA_DIRECTORA}}, Tel. {{TEL_DIRECTORA}}).`
  }
};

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
// UTILIDADES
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
  }).format(Number(amount) || 0);
}

function getStatusBadgeClass(status) {
  if (status === 'EN VENTA' || status === 'DISPONIBLE') {
    return 'bg-[#16324F] text-[#E6C26B]';
  }
  if (status === 'APARTADA') {
    return 'bg-[#C89D3C] text-[#16324F]';
  }
  if (status === 'EN RENTA') {
    return 'bg-sky-900 text-[#E6C26B]';
  }
  return 'bg-amber-800 text-white';
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================
export default function App() {
  const [dbHydrated, setDbHydrated] = useState(false);

  const [activeTab, setActiveTab] = useState('catalogo');
  const [legalModal, setLegalModal] = useState(null);

  // Estado de sesión RBAC
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [rememberDirector, setRememberDirector] = useState(() => Boolean(getRememberedDirectorEmail()));
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Datos principales persistidos en IndexedDB
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [captures, setCaptures] = useState(INITIAL_CAPTURES);
  const [notaries, setNotaries] = useState(INITIAL_NOTARIES);
  const [appraisers, setAppraisers] = useState(INITIAL_APPRAISERS);
  const [contractTemplates, setContractTemplates] = useState(INITIAL_CONTRACT_TEMPLATES);

  // Hidratación inicial desde IndexedDB
  useEffect(() => {
    let active = true;
    (async () => {
      const idbState = await readStateFromIDB();
      const source = idbState || readLegacyLocalStorageState();
      if (!active) return;

      if (source) {
        if (source.properties) setProperties(hydratePropertiesList(source.properties));
        if (source.accounts) setAccounts(source.accounts);
        if (source.leads) setLeads(source.leads);
        if (source.captures) setCaptures(source.captures);
        if (source.notaries) setNotaries(source.notaries);
        if (source.appraisers) setAppraisers(source.appraisers);
        if (source.contractTemplates) setContractTemplates(source.contractTemplates);

        if (!idbState) {
          await writeStateToIDB({
            ...source,
            properties: hydratePropertiesList(source.properties || INITIAL_PROPERTIES)
          });
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch {}
        }
      }
      setDbHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Sincronización automática a IndexedDB
  useEffect(() => {
    if (!dbHydrated) return;
    writeStateToIDB({
      properties,
      accounts,
      leads,
      captures,
      notaries,
      appraisers,
      contractTemplates
    });
  }, [
    dbHydrated,
    properties,
    accounts,
    leads,
    captures,
    notaries,
    appraisers,
    contractTemplates
  ]);

  const openLoginModal = () => {
  setLoginError('');
  const savedDirectorEmail = getRememberedDirectorEmail();
  setLoginEmail(savedDirectorEmail);
  setLoginPassword('');
  setRememberDirector(Boolean(savedDirectorEmail));
  setShowLoginModal(true);
};

  // Filtros catálogo y mapa
  const [filterOperation, setFilterOperation] = useState('Todas');
  const [filterType, setFilterType] = useState('Todos');
  const [filterZone, setFilterZone] = useState('Todas');
  const [filterBedrooms, setFilterBedrooms] = useState('Todas');
  const [filterQuery, setFilterQuery] = useState('');
  const [sortBy, setSortBy] = useState('recientes');
  const [showMap, setShowMap] = useState(true);
  const [searchOnMapMove, setSearchOnMapMove] = useState(true);
  const [mapZoom, setMapZoom] = useState(1);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [isDraggingMap, setIsDraggingMap] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const [selectedPinId, setSelectedPinId] = useState('PROP-001');
  const [hoveredPropId, setHoveredPropId] = useState(null);
  const [selectedPropertyDetail, setSelectedPropertyDetail] = useState(null);
  const [detailPhotoIdx, setDetailPhotoIdx] = useState(0);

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

  // Sub-pestaña interna del CRM y filtro de propiedades compartidas
  const [crmTab, setCrmTab] = useState('inventario');
  const [crmSharedFilter, setCrmSharedFilter] = useState('todas');

  // Estado Agregar Nueva Propiedad en Inventario
  const [showNewPropForm, setShowNewPropForm] = useState(false);
  const [newPropForm, setNewPropForm] = useState({
    title: '',
    operation: 'Venta',
    type: 'Terreno',
    zone: 'Casa Blanca / Las Torres',
    colony: '',
    address: '',
    cadastralKey: '',
    realFolio: '',
    partida: '',
    boundaries: '',
    processStage: 'Apartado',
    infonavitStage: 'Verificación de Polígono y Dictamen Técnico',
    isShared: true,
    sharedCommissionPct: 2.5,
    ownerData: { ...EMPTY_OWNER_DATA },
    processFlags: {
      apartado: false,
      contratoPromesa: false,
      avaluo: false,
      certificadoHipotecario: false,
      certificadoFiscal: false,
      certificadoCespt: false,
      predialCorriente: false,
      luzCorriente: false,
      infonavitActivo: true
    },
    visibility: {
      publicFields: [
        'title',
        'operation',
        'type',
        'zone',
        'colony',
        'price',
        'landArea',
        'description',
        'mapsUrl'
      ],
      advisorFields: ['address', 'cadastralKey', 'processStage', 'infonavitStage', 'processFlags'],
      directorOnlyFields: ['realFolio', 'partida', 'boundaries', 'advisorId']
    },
    price: 1500000,
    promoNote: '',
    status: 'EN VENTA',
    landArea: 200,
    buildArea: 0,
    bedrooms: 0,
    bathrooms: 0,
    mapsUrl: '',
    description: '',
    images: [],
    coverIndex: 0
  });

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

  // Permisos de propiedad
  const canEditProperty = (prop) =>
    currentUser?.accountType === 'Directora' || currentUser?.id === prop.advisorId;

  const canViewOwnerData = (prop) => {
    if (!currentUser) return false;
    if (currentUser.accountType === 'Directora') return true;
    return currentUser.id === prop.advisorId;
  };

  const canViewSharedCommission = (prop) => {
    if (!currentUser) return false;
    if (currentUser.accountType === 'Directora') return true;
    if (currentUser.id === prop.advisorId) return true;
    const isPartnerRole = [
      'Asesor',
      'Colaborador Inmobiliario',
      'Agente Profesional Inmobiliario'
    ].includes(currentUser.accountType);
    return isPartnerRole && currentUser.shareCommission === 'SÍ' && Boolean(prop.isShared);
  };

  // Estado Contratos
  const [contractForm, setContractForm] = useState({
    docType: 'Contrato Preparatorio de Promesa de Compraventa',
    propertyId: 'PROP-001',
    ciudadFecha: 'Tijuana, Baja California',
    fechaFirma: new Date().toISOString().slice(0, 10),
    fechaCierre: '',
    vendedorNombre: '',
    vendedorTel: '',
    vendedorRfc: '',
    vendedorCurp: '',
    vendedorEstadoCivil: '',
    vendedorConyuge: '',
    vendedorDomicilio: '',
    vendedorNacionalidad: 'Mexicana',
    vendedorId: '',
    vendedorEscritura: '',
    vendedorNotaria: '',
    compradorNombre: '',
    compradorRfc: '',
    compradorCurp: '',
    inmuebleUbicacion: '',
    claveCatastral: '',
    folioReal: '',
    partida: '',
    medidasColindancias: '',
    montoOperacion: '',
    montoApartado: '',
    modalidadPago: 'Crédito Infonavit / Crediterreno / Recurso Propio'
  });
  const [contractUploadNotice, setContractUploadNotice] = useState('');

  useEffect(() => {
    const p = properties.find((item) => item.id === contractForm.propertyId) || properties[0];
    if (!p) return;
    const allowOwner = canViewOwnerData(p);
    const od = allowOwner ? p.ownerData || {} : {};
    const conyugeLine =
      od.maritalStatus === 'Casado/a (Sociedad Conyugal)' && od.spouseName
        ? `${od.spouseName} (RFC: ${od.spouseRfc || '-'} | CURP: ${od.spouseCurp || '-'})`
        : 'No aplica';
    setContractForm((prev) => ({
      ...prev,
      vendedorNombre: od.fullName || '',
      vendedorTel: od.phone || '',
      vendedorRfc: od.rfc || '',
      vendedorCurp: od.curp || '',
      vendedorEstadoCivil: od.maritalStatus || '',
      vendedorConyuge: conyugeLine,
      vendedorDomicilio: od.address || '',
      vendedorNacionalidad: od.nationality || 'Mexicana',
      vendedorId: od.idNumber ? `${od.idType || 'INE'} ${od.idNumber}` : '',
      vendedorEscritura: od.deedNumber || '',
      vendedorNotaria: od.notaryInfo || '',
      inmuebleUbicacion: p.address || `${p.colony}, Tijuana, B.C.`,
      claveCatastral: p.cadastralKey || '',
      folioReal: p.realFolio || '',
      partida: p.partida || '',
      medidasColindancias: p.boundaries || `${p.landArea} m² de superficie`,
      montoOperacion: formatMoney(p.price, p.currency)
    }));
  }, [contractForm.propertyId, properties, currentUser]);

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

  // Formulario CREAR CUENTA (solo SÍ / NO en compartir comisión)
  const [accountTypeReg, setAccountTypeReg] = useState('Asesor');
  const [regForm, setRegForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    hasExperience: 'No',
    experienceDuration: '',
    hasCar: 'Sí',
    driverLicense: '',
    coloniesText: '',
    shareCommission: 'SÍ',
    license: '',
    infonavitCert: '',
    otherCerts: '',
    appraisalTypes: [],
    password: ''
  });
  const [regError, setRegError] = useState('');
  const [regSent, setRegSent] = useState(false);

  // Directorio Notarías y Peritos
  const [newNotary, setNewNotary] = useState({
    name: '',
    notary: '',
    phone: '',
    email: '',
    address: '',
    specialty: ''
  });
  const [newAppraiser, setNewAppraiser] = useState({
    name: '',
    license: '',
    phone: '',
    email: '',
    coloniesText: '',
    appraisalTypes: []
  });

  const detailProperty = useMemo(() => {
    if (!selectedPropertyDetail) return null;
    return properties.find((p) => p.id === selectedPropertyDetail.id) || selectedPropertyDetail;
  }, [selectedPropertyDetail, properties]);

  const openPropertyDetail = (prop) => {
    const norm = normalizePropertyImages(prop);
    setSelectedPropertyDetail(prop);
    setDetailPhotoIdx(norm.coverIndex);
  };

  // Propiedades filtradas en catálogo público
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
        if (searchOnMapMove && (Math.abs(mapPan.x) > 55 || Math.abs(mapPan.y) > 55)) {
          const shiftedX = p.coords.x + mapPan.x * 0.25;
          const shiftedY = p.coords.y + mapPan.y * 0.25;
          if (shiftedX < 10 || shiftedX > 92 || shiftedY < 10 || shiftedY > 92) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'precio-asc') return a.price - b.price;
        if (sortBy === 'precio-desc') return b.price - a.price;
        return 0;
      });
  }, [
    properties,
    filterOperation,
    filterType,
    filterZone,
    filterBedrooms,
    filterQuery,
    sortBy,
    searchOnMapMove,
    mapPan
  ]);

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

  const sofiSelectedProperty = properties.find((p) => p.id === sofiPropertyId) || properties[0];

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

  const renderedContractText = useMemo(() => {
    const tpl =
      contractTemplates[contractForm.docType]?.body ||
      INITIAL_CONTRACT_TEMPLATES['Contrato Preparatorio de Promesa de Compraventa'].body;

    const replacements = {
      '{{CIUDAD_FECHA}}': contractForm.ciudadFecha || 'Tijuana, Baja California',
      '{{DIRECTORA_NOMBRE}}': 'Lic. Adriana Arroyo',
      '{{LICENCIA_DIRECTORA}}': 'TIJ20260041',
      '{{TEL_DIRECTORA}}': '664 797 6755',
      '{{CORREO_DIRECTORA}}': 'lic.adrianainmobiliaria@gmail.com',
      '{{VENDEDOR_NOMBRE}}': contractForm.vendedorNombre || '[Nombre del Vendedor]',
      '{{VENDEDOR_TEL}}': contractForm.vendedorTel || '[Teléfono Vendedor]',
      '{{VENDEDOR_RFC}}': contractForm.vendedorRfc || '[RFC Vendedor]',
      '{{VENDEDOR_CURP}}': contractForm.vendedorCurp || '[CURP Vendedor]',
      '{{VENDEDOR_ESTADO_CIVIL}}': contractForm.vendedorEstadoCivil || '[Estado Civil]',
      '{{VENDEDOR_CONYUGE}}': contractForm.vendedorConyuge || 'No aplica',
      '{{VENDEDOR_DOMICILIO}}': contractForm.vendedorDomicilio || '[Domicilio Vendedor]',
      '{{VENDEDOR_NACIONALIDAD}}': contractForm.vendedorNacionalidad || 'Mexicana',
      '{{VENDEDOR_ID}}': contractForm.vendedorId || '[Identificación Oficial]',
      '{{VENDEDOR_ESCRITURA}}': contractForm.vendedorEscritura || '[No. de Escritura]',
      '{{VENDEDOR_NOTARIA}}': contractForm.vendedorNotaria || '[Notaría]',
      '{{COMPRADOR_NOMBRE}}': contractForm.compradorNombre || '[Nombre del Comprador]',
      '{{COMPRADOR_RFC}}': contractForm.compradorRfc || '[RFC Comprador]',
      '{{COMPRADOR_CURP}}': contractForm.compradorCurp || '[CURP Comprador]',
      '{{INMUEBLE_UBICACION}}': contractForm.inmuebleUbicacion || '[Ubicación del Inmueble]',
      '{{CLAVE_CATASTRAL}}': contractForm.claveCatastral || '[Clave Catastral]',
      '{{FOLIO_REAL}}': contractForm.folioReal || '[Folio Real]',
      '{{PARTIDA}}': contractForm.partida || '[Partida]',
      '{{MEDIDAS_COLINDANCIAS}}': contractForm.medidasColindancias || '[Medidas y Colindancias]',
      '{{MONTO_OPERACION}}': contractForm.montoOperacion || '[Monto de Operación]',
      '{{MONTO_APARTADO}}': contractForm.montoApartado || '[Monto de Apartado / Anticipo]',
      '{{MODALIDAD_PAGO}}': contractForm.modalidadPago || '[Modalidad de Pago]',
      '{{FECHA_FIRMA}}': contractForm.fechaFirma || '[Fecha de Firma]',
      '{{FECHA_CIERRE}}': contractForm.fechaCierre || '[Fecha de Cierre / Escritura]'
    };

    return Object.entries(replacements).reduce(
      (acc, [token, val]) => acc.split(token).join(val),
      tpl
    );
  }, [contractForm, contractTemplates]);

  // Handlers
  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const updateOwnerField = (propId, field, value) => {
    setProperties((prev) =>
      prev.map((item) =>
        item.id === propId
          ? {
              ...item,
              ownerData: {
                ...EMPTY_OWNER_DATA,
                ...(item.ownerData || {}),
                [field]: value
              }
            }
          : item
      )
    );
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    const cleanEmail = loginEmail.toLowerCase().trim();
    const cleanPass = loginPassword;

    if (!cleanEmail || !cleanPass) {
      setLoginError('Ingresa tu correo y contraseña.');
      return;
    }

    const found = accounts.find((a) => a.email.toLowerCase().trim() === cleanEmail);
    if (!found) {
      setLoginError('Correo no registrado en VISIÓN Inmobiliaria Tijuana.');
      return;
    }
    if (found.status !== 'Activo') {
      setLoginError('Tu cuenta está pendiente de aprobación o suspendida por Dirección.');
      return;
    }

    const enteredHash = await hashPassword(cleanPass);
    const matchesPersonal = found.passwordHash && found.passwordHash === enteredHash;
    const matchesTemp = found.tempPassword && found.tempPassword === cleanPass;

    if (!found.passwordHash && !found.tempPassword) {
      if (cleanPass.length < 6) {
        setLoginError('Define una contraseña de al menos 6 caracteres para activar tu acceso.');
        return;
      }
      const updated = { ...found, passwordHash: enteredHash };
      setAccounts((prev) => prev.map((a) => (a.id === found.id ? updated : a)));
      setCurrentUser(updated);
      setShowLoginModal(false);
      setActiveTab('crm');
      return;
    }

    if (!matchesPersonal && !matchesTemp) {
      setLoginError('Contraseña incorrecta. Verifica tus datos o solicita una clave temporal.');
      return;
    }

    if (found.accountType === 'Directora') {
  setRememberedDirectorEmail(found.email, rememberDirector);
} else {
  setRememberedDirectorEmail('', false);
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

  const toggleProcessFlag = (propId, flagKey) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propId
          ? {
              ...p,
              processFlags: {
                ...(p.processFlags || {}),
                [flagKey]: !(p.processFlags || {})[flagKey]
              }
            }
          : p
      )
    );
  };

  const toggleFieldVisibility = (propId, fieldKey, audience) => {
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id !== propId) return p;
        const vis = p.visibility || {
          publicFields: [],
          advisorFields: [],
          directorOnlyFields: []
        };
        const nextVis = {
          publicFields: vis.publicFields.filter((f) => f !== fieldKey),
          advisorFields: vis.advisorFields.filter((f) => f !== fieldKey),
          directorOnlyFields: vis.directorOnlyFields.filter((f) => f !== fieldKey)
        };
        if (audience === 'public') {
          nextVis.publicFields.push(fieldKey);
        } else if (audience === 'advisor') {
          nextVis.advisorFields.push(fieldKey);
        } else {
          nextVis.directorOnlyFields.push(fieldKey);
        }
        return { ...p, visibility: nextVis };
      })
    );
  };

  const handleUpdatePropertyGallery = (propId, { images, coverIndex }) => {
    setProperties((prev) =>
      prev.map((p) => {
        if (p.id !== propId) return p;
        const norm = normalizePropertyImages({ ...p, images, coverIndex });
        return {
          ...p,
          images: norm.images,
          coverIndex: norm.coverIndex,
          image: norm.image
        };
      })
    );
  };

  const handleCreateProperty = (e) => {
    e.preventDefault();
    const isLand = newPropForm.type === 'Terreno';
    const fallbackImg = isLand
      ? 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80'
      : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80';

    const rawImages =
      newPropForm.images && newPropForm.images.length > 0
        ? newPropForm.images.slice(0, MAX_PROPERTY_IMAGES)
        : [fallbackImg];
    const norm = normalizePropertyImages({
      images: rawImages,
      coverIndex: newPropForm.coverIndex,
      image: fallbackImg
    });

    const pct = newPropForm.isShared ? Math.max(0, Number(newPropForm.sharedCommissionPct) || 0) : 0;
    const colonyLabel = newPropForm.colony || newPropForm.zone;
    const created = {
      id: `PROP-${String(properties.length + 1).padStart(3, '0')}`,
      title:
        newPropForm.title.trim() ||
        `${newPropForm.type} en ${newPropForm.operation} — ${colonyLabel}`,
      operation: newPropForm.operation,
      type: newPropForm.type,
      zone: newPropForm.zone,
      colony: colonyLabel,
      address: newPropForm.address || `${colonyLabel}, Tijuana, B.C.`,
      cadastralKey: newPropForm.cadastralKey,
      realFolio: newPropForm.realFolio,
      partida: newPropForm.partida,
      boundaries: newPropForm.boundaries,
      processStage: newPropForm.processStage,
      infonavitStage: newPropForm.infonavitStage,
      isShared: Boolean(newPropForm.isShared),
      sharedCommissionPct: pct,
      ownerData: {
        ...EMPTY_OWNER_DATA,
        ...(newPropForm.ownerData || {})
      },
      processFlags: newPropForm.processFlags,
      visibility: newPropForm.visibility,
      price: Number(newPropForm.price) || 1500000,
      currency: 'MXN',
      promoNote: newPropForm.promoNote,
      status: newPropForm.status,
      landArea: Number(newPropForm.landArea) || 150,
      buildArea: isLand ? 0 : Number(newPropForm.buildArea) || 0,
      bedrooms: isLand ? 0 : Number(newPropForm.bedrooms) || 0,
      bathrooms: isLand ? 0 : Number(newPropForm.bathrooms) || 0,
      hasReel: false,
      advisorId: currentUser?.id || 'DIR-01',
      advisorName: currentUser?.name || 'Lic. Adriana Arroyo',
      coords: { x: 55 + ((properties.length * 7) % 30), y: 40 + ((properties.length * 9) % 35) },
      mapsUrl: normalizeMapsUrl(newPropForm.mapsUrl, `${colonyLabel} Tijuana Baja California`),
      images: norm.images,
      coverIndex: norm.coverIndex,
      image: norm.image,
      description:
        newPropForm.description ||
        'Inmueble registrado en VISIÓN Inmobiliaria Tijuana con expediente en seguimiento.',
      checklistType: isLand ? 'Terreno' : 'Vivienda',
      checklist: isLand
        ? {
            escrituraPrivadaRPPC: true,
            libreGravamen: true,
            predialAlCorriente: Boolean(newPropForm.processFlags.predialCorriente),
            usoSueloHabitacional: true,
            poligonoUrbanoInfonavit: true,
            serviciosPieLote: Boolean(newPropForm.processFlags.certificadoCespt),
            fueraZonaRiesgo: true
          }
        : {
            escrituraInscritaRPPC: true,
            libreGravamenOCartaSaldo: true,
            predialAguaLuzAlDia: Boolean(newPropForm.processFlags.predialCorriente),
            usoSueloHabitacional: true,
            vidaUtil30Anos: true,
            habitabilidadYEcotecnologias: true
          }
    };
    setProperties((prev) => [created, ...prev]);
    setNewPropForm((prev) => ({
      ...prev,
      title: '',
      colony: '',
      address: '',
      cadastralKey: '',
      realFolio: '',
      partida: '',
      boundaries: '',
      description: '',
      mapsUrl: '',
      status: 'EN VENTA',
      isShared: true,
      sharedCommissionPct: 2.5,
      ownerData: { ...EMPTY_OWNER_DATA },
      images: [],
      coverIndex: 0
    }));
    setShowNewPropForm(false);
  };

  const handleCaptureSubmit = (e) => {
    e.preventDefault();
    const newCap = {
      id: `CAP-0${captures.length + 1}`,
      ...captureForm,
      mapsUrl: normalizeMapsUrl(captureForm.mapsUrl, `${captureForm.colony} Tijuana Baja California`),
      receivedAt: 'Justo ahora'
    };
    setCaptures((prev) => [newCap, ...prev]);
    setCaptureSent(true);
  };

  const approveCaptureToInventory = (cap) => {
    const isLand = cap.type === 'Terreno';
    const fallbackImg =
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80';
    const newProp = {
      id: `PROP-00${properties.length + 1}`,
      title: `${cap.type} en ${cap.operation} — ${cap.colony}`,
      operation: cap.operation,
      type: cap.type,
      zone: 'Casa Blanca / Las Torres',
      colony: cap.colony,
      address: `${cap.colony}, Tijuana, B.C.`,
      cadastralKey: '',
      realFolio: '',
      partida: '',
      boundaries: cap.area || '',
      processStage: 'Disponible / Promoción',
      infonavitStage: 'Por dictaminar',
      isShared: false,
      sharedCommissionPct: 0,
      ownerData: {
        ...EMPTY_OWNER_DATA,
        fullName: cap.ownerName || '',
        phone: cap.phone || '',
        email: cap.email || '',
        address: cap.colony ? `${cap.colony}, Tijuana, B.C.` : ''
      },
      processFlags: {
        apartado: false,
        contratoPromesa: false,
        avaluo: false,
        certificadoHipotecario: false,
        certificadoFiscal: false,
        certificadoCespt: false,
        predialCorriente: cap.predialPaid.startsWith('Sí'),
        luzCorriente: false,
        infonavitActivo: isLand
      },
      visibility: {
        publicFields: [
          'title',
          'operation',
          'type',
          'zone',
          'colony',
          'price',
          'landArea',
          'description',
          'mapsUrl'
        ],
        advisorFields: ['address', 'cadastralKey', 'processStage', 'infonavitStage', 'processFlags'],
        directorOnlyFields: ['realFolio', 'partida', 'boundaries', 'advisorId']
      },
      price: Number(String(cap.expectedPrice).replace(/[^\d]/g, '')) || 1500000,
      currency: 'MXN',
      promoNote: 'Captación verificada',
      status: cap.operation === 'Renta' ? 'EN RENTA' : 'EN VENTA',
      landArea: Number(String(cap.area).replace(/[^\d]/g, '')) || 180,
      buildArea: isLand ? 0 : 120,
      bedrooms: isLand ? 0 : 3,
      bathrooms: isLand ? 0 : 2,
      hasReel: false,
      advisorId: 'DIR-01',
      advisorName: 'Lic. Adriana Arroyo',
      coords: { x: 58, y: 52 },
      mapsUrl: normalizeMapsUrl(cap.mapsUrl, `${cap.colony} Tijuana Baja California`),
      images: [fallbackImg],
      coverIndex: 0,
      image: fallbackImg,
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

  const handleCreateAccountSubmit = async (e) => {
    e.preventDefault();
    setRegError('');

    const cleanEmail = regForm.email.toLowerCase().trim();
    if (accounts.some((a) => a.email.toLowerCase().trim() === cleanEmail)) {
      setRegError('Este correo electrónico ya está registrado.');
      return;
    }

    if (
      accountTypeReg === 'Agente Profesional Inmobiliario' &&
      !regForm.license.trim()
    ) {
      setRegError(
        'Para registrarte como Agente Profesional Inmobiliario es obligatorio escribir tu número de licencia inmobiliaria.'
      );
      return;
    }

    if (!regForm.password || regForm.password.length < 8) {
      setRegError('Tu contraseña personal debe tener al menos 8 caracteres.');
      return;
    }

    const parsedColonies = regForm.coloniesText
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const passwordHash = await hashPassword(regForm.password);

    const newAcc = {
      id: `USR-${String(accounts.length + 1).padStart(2, '0')}`,
      name: regForm.name.trim(),
      accountType: accountTypeReg,
      email: regForm.email.trim(),
      phone: regForm.phone.trim(),
      address: regForm.address.trim(),
      hasExperience: regForm.hasExperience === 'Sí',
      experienceDuration:
        regForm.hasExperience === 'Sí'
          ? regForm.experienceDuration.trim() || 'Con experiencia previa'
          : 'Sin experiencia previa',
      hasCar: regForm.hasCar === 'Sí',
      driverLicense: regForm.driverLicense.trim(),
      colonies: parsedColonies,
      shareCommission: regForm.shareCommission,
      license: regForm.license.trim() || 'No aplica / En trámite',
      infonavitCert: regForm.infonavitCert.trim(),
      otherCerts: regForm.otherCerts.trim(),
      appraisalTypes: regForm.appraisalTypes,
      status: 'Pendiente de aprobación',
      tempPassword: '',
      passwordHash,
      permissions: {
        publishDirect: false,
        changeCriticalStatus: false,
        viewAllLeads: false,
        generateContracts: false
      }
    };

    setAccounts((prev) => [...prev, newAcc]);
    setRegSent(true);
  };

  const generateTempPasswordForAccount = (accId, channel = 'whatsapp') => {
    const tempPass = `VIS-${Math.random().toString(36).slice(2, 6).toUpperCase()}#${Math.floor(
      10 + Math.random() * 89
    )}`;
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === accId ? { ...a, status: 'Activo', tempPassword: tempPass } : a
      )
    );
    const target = accounts.find((a) => a.id === accId);
    if (!target) return;

    const message = `Hola ${target.name}, tu cuenta en VISIÓN Inmobiliaria Tijuana (${target.accountType}) ha sido aprobada. Tu contraseña temporal de acceso es: ${tempPass}`;
    const cleanPhone = target.phone.replace(/\D/g, '');

    if (channel === 'whatsapp' && cleanPhone) {
      window.open(
        `https://wa.me/52${cleanPhone}?text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else if (channel === 'email' && target.email) {
      window.location.href = `mailto:${encodeURIComponent(
        target.email
      )}?subject=${encodeURIComponent(
        'Acceso Aprobado y Contraseña Temporal — VISIÓN Inmobiliaria Tijuana'
      )}&body=${encodeURIComponent(message)}`;
    }
  };

  const deleteAccountById = (accId) => {
    setAccounts((prev) => prev.filter((a) => a.id !== accId));
  };

  const handleContractFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase() || 'archivo';

    try {
      let extractedText = '';
      if (['txt', 'html', 'htm', 'md'].includes(ext)) {
        extractedText = await file.text();
      } else {
        const rawText = await file.text().catch(() => '');
        const printable = rawText.replace(/[^\x20-\x7E\n\r\táéíóúÁÉÍÓÚñÑüÜ]/g, ' ').trim();
        extractedText =
          printable.length > 120
            ? printable.slice(0, 4000)
            : `CONTRATO CARGADO (${file.name.toUpperCase()}) — VISIÓN INMOBILIARIA TIJUANA
Archivo fuente: ${file.name} | Lugar: {{CIUDAD_FECHA}} | Fecha Firma: {{FECHA_FIRMA}}

VENDEDOR: {{VENDEDOR_NOMBRE}} (Tel: {{VENDEDOR_TEL}} | RFC: {{VENDEDOR_RFC}} | CURP: {{VENDEDOR_CURP}})
Estado Civil: {{VENDEDOR_ESTADO_CIVIL}} | Domicilio: {{VENDEDOR_DOMICILIO}}
COMPRADOR: {{COMPRADOR_NOMBRE}} (RFC: {{COMPRADOR_RFC}} | CURP: {{COMPRADOR_CURP}})
INMUEBLE / TERRENO: {{INMUEBLE_UBICACION}} | Clave Catastral: {{CLAVE_CATASTRAL}} | Folio Real: {{FOLIO_REAL}} | Partida: {{PARTIDA}}
Medidas y Colindancias: {{MEDIDAS_COLINDANCIAS}}
Monto de Operación: {{MONTO_OPERACION}} | Apartado: {{MONTO_APARTADO}} | Modalidad: {{MODALIDAD_PAGO}} | Cierre: {{FECHA_CIERRE}}`;
      }

      setContractTemplates((prev) => ({
        ...prev,
        [contractForm.docType]: {
          fileName: file.name,
          fileFormat: ext.toUpperCase(),
          body: extractedText
        }
      }));
      setContractUploadNotice(
        `Contrato "${file.name}" cargado y reemplazado en "${contractForm.docType}".`
      );
    } catch {
      setContractUploadNotice('No se pudo leer el archivo seleccionado.');
    }
    e.target.value = '';
  };

  const resetAllLocalData = async () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    await clearStateInIDB();
    setProperties(INITIAL_PROPERTIES);
    setAccounts(INITIAL_ACCOUNTS);
    setLeads(INITIAL_LEADS);
    setCaptures(INITIAL_CAPTURES);
    setNotaries(INITIAL_NOTARIES);
    setAppraisers(INITIAL_APPRAISERS);
    setContractTemplates(INITIAL_CONTRACT_TEMPLATES);
  };

  const baseCrmProperties = useMemo(() => {
    if (!currentUser) return [];
    if (currentUser.accountType === 'Directora') return properties;
    const isPartnerRole = [
      'Asesor',
      'Colaborador Inmobiliario',
      'Agente Profesional Inmobiliario'
    ].includes(currentUser.accountType);
    return properties.filter(
      (p) =>
        p.advisorId === currentUser.id ||
        (isPartnerRole && currentUser.shareCommission === 'SÍ' && Boolean(p.isShared))
    );
  }, [properties, currentUser]);

  const visibleCrmProperties = useMemo(() => {
    if (crmSharedFilter === 'compartidas') {
      return baseCrmProperties.filter((p) => Boolean(p.isShared));
    }
    if (crmSharedFilter === 'privadas') {
      return baseCrmProperties.filter((p) => !p.isShared);
    }
    return baseCrmProperties;
  }, [baseCrmProperties, crmSharedFilter]);

  const sharedCountInCrm = useMemo(
    () => baseCrmProperties.filter((p) => Boolean(p.isShared)).length,
    [baseCrmProperties]
  );

  const visibleCrmLeads =
    currentUser?.accountType === 'Directora'
      ? leads
      : leads.filter((l) => l.advisorId === currentUser?.id);

  // Renderizado de datos sensibles (NUNCA muestra ownerData ni comisión compartida en vista pública)
  const renderPropertySensitiveInfo = (prop) => {
    const isDirector = currentUser?.accountType === 'Directora';
    const isAdvisor = Boolean(currentUser) && !isDirector;
    const vis = prop.visibility || {
      publicFields: [],
      advisorFields: ['address', 'cadastralKey', 'processStage', 'infonavitStage', 'processFlags'],
      directorOnlyFields: ['realFolio', 'partida', 'boundaries', 'advisorId']
    };

    const canSee = (field) => {
      if (isDirector) return true;
      if (vis.publicFields.includes(field)) return true;
      if (isAdvisor && vis.advisorFields.includes(field)) return true;
      return false;
    };

    const activeFlags = Object.entries(prop.processFlags || {})
      .filter(([, v]) => Boolean(v))
      .map(([k]) => k);

    const flagLabels = {
      apartado: 'Apartado',
      contratoPromesa: 'Contrato de Promesa',
      avaluo: 'Avalúo',
      certificadoHipotecario: 'Cert. Hipotecario',
      certificadoFiscal: 'Cert. Fiscal',
      certificadoCespt: 'Cert. CESPT',
      predialCorriente: 'Predial al Corriente',
      luzCorriente: 'Luz al Corriente',
      infonavitActivo: 'Proceso INFONAVIT'
    };

    return (
      <div className="mt-3 pt-3 border-t border-[#EFE6D5] space-y-2 text-xs">
        {canSee('processStage') && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#16324F] text-[#E6C26B] font-semibold">
              Etapa: {prop.processStage || 'Disponible / Promoción'}
            </span>
            {canSee('infonavitStage') && prop.infonavitStage && (
              <span className="px-2 py-0.5 rounded bg-[#EFE6D5] text-[#16324F] font-medium">
                INFONAVIT: {prop.infonavitStage}
              </span>
            )}
          </div>
        )}

        {canSee('processFlags') && activeFlags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {activeFlags.map((fk) => (
              <span
                key={fk}
                className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-medium"
              >
                ✓ {flagLabels[fk] || fk}
              </span>
            ))}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-1.5 text-[#16324F]/85">
          {canSee('address') && (
            <p>
              <strong>Dirección:</strong> {prop.address}
            </p>
          )}
          {canSee('cadastralKey') && prop.cadastralKey && (
            <p>
              <strong>Clave Catastral:</strong> {prop.cadastralKey}
            </p>
          )}
          {canSee('realFolio') && prop.realFolio && (
            <p>
              <strong>Folio Real:</strong> {prop.realFolio}
            </p>
          )}
          {canSee('partida') && prop.partida && (
            <p>
              <strong>Partida:</strong> {prop.partida}
            </p>
          )}
        </div>

        {canSee('boundaries') && prop.boundaries && (
          <p className="text-[#16324F]/80">
            <strong>Medidas y Colindancias:</strong> {prop.boundaries}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EB] text-[#16324F]">
      {/* ENCABEZADO */}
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

          <nav className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm font-medium">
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
              onClick={() => setActiveTab('directorio')}
              className={`px-2.5 py-1.5 rounded transition ${
                activeTab === 'directorio'
                  ? 'text-[#E6C26B] border-b-2 border-[#C89D3C]'
                  : 'text-[#FCFBF8]/90 hover:text-[#E6C26B]'
              }`}
            >
              Notarías y Peritos
            </button>
            <button
              onClick={() => {
                setRegSent(false);
                setRegError('');
                setActiveTab('registro');
              }}
              className={`px-2.5 py-1.5 rounded transition ${
                activeTab === 'registro'
                  ? 'text-[#E6C26B] border-b-2 border-[#C89D3C]'
                  : 'text-[#FCFBF8]/90 hover:text-[#E6C26B]'
              }`}
            >
              CREAR CUENTA
            </button>

            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('crm')}
                  className="px-3.5 py-1.5 rounded-lg bg-[#C89D3C] text-[#16324F] font-semibold hover:bg-[#E6C26B] transition flex items-center gap-1.5"
                >
                  <Shield className="w-4 h-4" />
                  CRM ({currentUser.accountType})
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
                onClick={openLoginModal}
                className="px-3.5 py-1.5 rounded-lg border border-[#C89D3C] text-[#E6C26B] hover:bg-[#C89D3C] hover:text-[#16324F] transition flex items-center gap-1.5"
              >
                <Lock className="w-4 h-4" />
                Iniciar Sesión
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1">
        {/* VISTA 1: CATÁLOGO + MAPA */}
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

            <div className={`grid grid-cols-1 ${showMap ? 'lg:grid-cols-12' : ''} gap-6`}>
              <div className={showMap ? 'lg:col-span-7 space-y-4' : 'grid md:grid-cols-2 gap-4'}>
                {filteredProperties.map((prop) => {
                  const check = evaluatePropertyChecklist(prop);
                  const norm = normalizePropertyImages(prop);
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
                          src={norm.image}
                          alt={prop.title}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-bold tracking-wide uppercase shadow ${getStatusBadgeClass(
                            prop.status
                          )}`}
                        >
                          {prop.status}
                        </span>

                        {norm.images.length > 1 && (
                          <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/70 text-[#E6C26B] text-[10px] font-bold flex items-center gap-1">
                            <ImageIcon className="w-3 h-3" />
                            {norm.images.length} fotos
                          </span>
                        )}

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

                          {renderPropertySensitiveInfo(prop)}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => openPropertyDetail(prop)}
                            className="px-3.5 py-1.5 rounded-lg bg-[#16324F] text-[#FCFBF8] text-xs font-semibold hover:bg-[#1f446b] transition"
                          >
                            Ver Ficha Completa
                          </button>
                          <a
                            href={normalizeMapsUrl(prop.mapsUrl, `${prop.colony} Tijuana`)}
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
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setMapZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))
                          }
                          className="px-2 py-0.5 rounded border border-slate-300 font-bold hover:bg-slate-100"
                          title="Acercar"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setMapZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))
                          }
                          className="px-2 py-0.5 rounded border border-slate-300 font-bold hover:bg-slate-100"
                          title="Alejar"
                        >
                          −
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMapZoom(1);
                            setMapPan({ x: 0, y: 0 });
                          }}
                          className="px-2 py-0.5 rounded border border-slate-300 text-[11px] hover:bg-slate-100"
                          title="Centrar mapa"
                        >
                          Centrar
                        </button>
                      </div>
                    </div>

                    <div
                      onMouseDown={(e) => {
                        setIsDraggingMap(true);
                        dragStartRef.current = { x: e.clientX - mapPan.x, y: e.clientY - mapPan.y };
                      }}
                      onMouseMove={(e) => {
                        if (!isDraggingMap) return;
                        setMapPan({
                          x: Math.max(-110, Math.min(110, e.clientX - dragStartRef.current.x)),
                          y: Math.max(-110, Math.min(110, e.clientY - dragStartRef.current.y))
                        });
                      }}
                      onMouseUp={() => setIsDraggingMap(false)}
                      onMouseLeave={() => setIsDraggingMap(false)}
                      className={`relative flex-1 bg-[#F8F9FA] overflow-hidden select-none ${
                        isDraggingMap ? 'cursor-grabbing' : 'cursor-grab'
                      }`}
                    >
                      <div
                        style={{
                          transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom})`,
                          transformOrigin: 'center center'
                        }}
                        className="w-full h-full transition-transform duration-75"
                      >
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
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedPinId(prop.id);
                              }}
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
                      </div>

                      {activePinProperty && (
                        <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur rounded-xl p-3 border border-slate-200 shadow-lg flex items-center gap-3">
                          <img
                            src={normalizePropertyImages(activePinProperty).image}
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
                                onClick={() => openPropertyDetail(activePinProperty)}
                                className="text-[11px] font-semibold text-[#16324F] underline"
                              >
                                Ver ficha
                              </button>
                              <a
                                href={normalizeMapsUrl(
                                  activePinProperty.mapsUrl,
                                  `${activePinProperty.colony} Tijuana`
                                )}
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

        {/* VISTA 3: BLOG TIJUANA */}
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

        {/* VISTA 4: DIRECTORIO DE NOTARÍAS Y PERITOS */}
        {activeTab === 'directorio' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9E7621]">
                Red de Apoyo Legal y Valuación • Tijuana, B.C.
              </p>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#16324F] mt-1">
                Notarías y Peritos Valuadores
              </h1>
            </div>

            <section className="bg-[#FCFBF8] border border-[#C89D3C]/50 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#16324F] flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#C89D3C]" />
                Notarías Públicas Registradas
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {notaries.map((n) => (
                  <div
                    key={n.id}
                    className="p-4 rounded-xl bg-[#F7F3EB]/80 border border-[#EFE6D5] text-xs space-y-1"
                  >
                    <p className="font-bold text-sm text-[#16324F]">{n.name}</p>
                    <p>
                      <strong>Titular:</strong> {n.notary}
                    </p>
                    <p>
                      <strong>Tel:</strong> {n.phone} • <strong>Correo:</strong> {n.email}
                    </p>
                    <p>
                      <strong>Ubicación:</strong> {n.address}
                    </p>
                    <p className="text-[#16324F]/80">
                      <strong>Especialidad:</strong> {n.specialty}
                    </p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newNotary.name.trim()) return;
                  setNotaries((prev) => [
                    ...prev,
                    { id: `NOT-0${prev.length + 1}`, ...newNotary }
                  ]);
                  setNewNotary({
                    name: '',
                    notary: '',
                    phone: '',
                    email: '',
                    address: '',
                    specialty: ''
                  });
                }}
                className="pt-3 border-t border-[#EFE6D5] grid sm:grid-cols-3 gap-2 text-xs"
              >
                <input
                  placeholder="Nombre de Notaría *"
                  value={newNotary.name}
                  onChange={(e) => setNewNotary({ ...newNotary, name: e.target.value })}
                  className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                />
                <input
                  placeholder="Notario Titular"
                  value={newNotary.notary}
                  onChange={(e) => setNewNotary({ ...newNotary, notary: e.target.value })}
                  className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                />
                <input
                  placeholder="Teléfono"
                  value={newNotary.phone}
                  onChange={(e) => setNewNotary({ ...newNotary, phone: e.target.value })}
                  className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                />
                <input
                  placeholder="Dirección en Tijuana"
                  value={newNotary.address}
                  onChange={(e) => setNewNotary({ ...newNotary, address: e.target.value })}
                  className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                />
                <input
                  placeholder="Especialidad / Trámites"
                  value={newNotary.specialty}
                  onChange={(e) => setNewNotary({ ...newNotary, specialty: e.target.value })}
                  className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#16324F] text-[#E6C26B] font-semibold px-3 py-2"
                >
                  + Agregar Notaría
                </button>
              </form>
            </section>

            <section className="bg-[#FCFBF8] border border-[#C89D3C]/50 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#16324F] flex items-center gap-2">
                <Scale className="w-5 h-5 text-[#C89D3C]" />
                Peritos Valuadores y Tipos de Avalúo
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                {appraisers.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 rounded-xl bg-[#F7F3EB]/80 border border-[#EFE6D5] text-xs space-y-1.5"
                  >
                    <p className="font-bold text-sm text-[#16324F]">{p.name}</p>
                    <p>
                      <strong>Cédula / Padrón:</strong> {p.license}
                    </p>
                    <p>
                      <strong>Tel:</strong> {p.phone} • <strong>Correo:</strong> {p.email}
                    </p>
                    {p.colonies?.length > 0 && (
                      <p>
                        <strong>Colonias:</strong> {p.colonies.join(', ')}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {(p.appraisalTypes || []).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-[#16324F] text-[#E6C26B] text-[11px] font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newAppraiser.name.trim()) return;
                  setAppraisers((prev) => [
                    ...prev,
                    {
                      id: `PER-0${prev.length + 1}`,
                      name: newAppraiser.name,
                      license: newAppraiser.license,
                      phone: newAppraiser.phone,
                      email: newAppraiser.email,
                      colonies: newAppraiser.coloniesText
                        .split(',')
                        .map((c) => c.trim())
                        .filter(Boolean),
                      appraisalTypes: newAppraiser.appraisalTypes
                    }
                  ]);
                  setNewAppraiser({
                    name: '',
                    license: '',
                    phone: '',
                    email: '',
                    coloniesText: '',
                    appraisalTypes: []
                  });
                }}
                className="pt-3 border-t border-[#EFE6D5] space-y-3 text-xs"
              >
                <div className="grid sm:grid-cols-3 gap-2">
                  <input
                    placeholder="Nombre del Perito *"
                    value={newAppraiser.name}
                    onChange={(e) => setNewAppraiser({ ...newAppraiser, name: e.target.value })}
                    className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                  />
                  <input
                    placeholder="Cédula / Registro / Colegio"
                    value={newAppraiser.license}
                    onChange={(e) => setNewAppraiser({ ...newAppraiser, license: e.target.value })}
                    className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                  />
                  <input
                    placeholder="Teléfono / WhatsApp"
                    value={newAppraiser.phone}
                    onChange={(e) => setNewAppraiser({ ...newAppraiser, phone: e.target.value })}
                    className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                  />
                </div>
                <input
                  placeholder="Colonias que atiende en Tijuana (separadas por coma)"
                  value={newAppraiser.coloniesText}
                  onChange={(e) =>
                    setNewAppraiser({ ...newAppraiser, coloniesText: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                />
                <div className="flex flex-wrap gap-2">
                  {APPRAISAL_TYPES.map((item) => {
                    const checked = newAppraiser.appraisalTypes.includes(item.label);
                    return (
                      <label
                        key={item.id}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F7F3EB] border border-[#EFE6D5] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setNewAppraiser((prev) => ({
                              ...prev,
                              appraisalTypes: checked
                                ? prev.appraisalTypes.filter((x) => x !== item.label)
                                : [...prev.appraisalTypes, item.label]
                            }))
                          }
                        />
                        {item.label}
                      </label>
                    );
                  })}
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-[#16324F] text-[#E6C26B] font-semibold px-4 py-2"
                >
                  + Agregar Perito al Directorio
                </button>
              </form>
            </section>
          </div>
        )}

        {/* VISTA 5: CREAR CUENTA */}
        {activeTab === 'registro' && (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
            <div className="bg-[#FCFBF8] border border-[#C89D3C]/60 rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-[#9E7621] text-xs font-bold uppercase tracking-wider">
                <UserPlus className="w-4 h-4" />
                VISIÓN Inmobiliaria Tijuana
              </div>
              <h1 className="text-2xl font-serif font-bold text-[#16324F] mt-1">
                CREAR CUENTA
              </h1>
              <p className="text-sm text-[#16324F]/80 mt-1">
                Selecciona tu perfil para registrarte: Asesor de oficina, Colaborador
                Inmobiliario, Agente Profesional Inmobiliario, Perito, Asesor Infonavit,
                Tramitador, Comprador o Vendedor.
              </p>

              {regSent ? (
                <div className="mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm">
                  <strong>¡Cuenta enviada!</strong> Tu registro quedó guardado con tu contraseña
                  personal cifrada en estado <strong>Pendiente de aprobación</strong>. Una vez
                  aprobada por Dirección, podrás ingresar con tu correo y contraseña.
                  <button
                    type="button"
                    onClick={() => {
                      setRegSent(false);
                      setRegForm({
                        name: '',
                        phone: '',
                        email: '',
                        address: '',
                        hasExperience: 'No',
                        experienceDuration: '',
                        hasCar: 'Sí',
                        driverLicense: '',
                        coloniesText: '',
                        shareCommission: 'SÍ',
                        license: '',
                        infonavitCert: '',
                        otherCerts: '',
                        appraisalTypes: [],
                        password: ''
                      });
                    }}
                    className="mt-3 block px-4 py-1.5 rounded-lg bg-[#16324F] text-white text-xs font-semibold"
                  >
                    Registrar otra cuenta
                  </button>
                </div>
              ) : (
                <form
  onSubmit={handleCreateAccountSubmit}
  autoComplete="off"
  className="mt-5 space-y-4 text-sm"
>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#16324F] mb-1">
                      Tipo de Cuenta / Perfil *
                    </label>
                    <select
                      value={accountTypeReg}
                      onChange={(e) => setAccountTypeReg(e.target.value)}
                      className="w-full rounded-lg border border-[#C89D3C] bg-white px-3 py-2.5 font-semibold"
                    >
                      <option value="Asesor">Asesor (Equipo directo en oficina)</option>
                      <option value="Colaborador Inmobiliario">Colaborador Inmobiliario</option>
                      <option value="Agente Profesional Inmobiliario">
                        Agente Profesional Inmobiliario (Compartir Comisión)
                      </option>
                      <option value="Perito">Perito Valuador</option>
                      <option value="Asesor Infonavit">Asesor Infonavit</option>
                      <option value="Tramitador">Tramitador</option>
                      <option value="Comprador">Comprador</option>
                      <option value="Vendedor">Vendedor</option>
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      placeholder="Nombre completo *"
                      value={regForm.name}
                      onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                      className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                    />
                    <input
                      required
                      name="tel"
                      autoComplete="tel"
                      placeholder="Teléfono / WhatsApp *"
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                      className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                    />
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="username"
                      placeholder="Correo electrónico *"
                      value={regForm.email}
                      onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                    />
                    <input
                      required
                      name="street-address"
                      autoComplete="street-address"
                      placeholder="Dirección completa *"
                      value={regForm.address}
                      onChange={(e) => setRegForm({ ...regForm, address: e.target.value })}
                      className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                    />
                  </div>

                  {[
                    'Asesor',
                    'Colaborador Inmobiliario',
                    'Agente Profesional Inmobiliario',
                    'Perito'
                  ].includes(accountTypeReg) && (
                    <div className="p-4 rounded-xl bg-[#F7F3EB]/80 border border-[#EFE6D5] space-y-3">
                      <div className="grid sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            ¿Tiene experiencia en inmobiliarias?
                          </label>
                          <select
                            value={regForm.hasExperience}
                            onChange={(e) =>
                              setRegForm({ ...regForm, hasExperience: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-xs"
                          >
                            <option value="No">No</option>
                            <option value="Sí">Sí</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            ¿Cuánto tiempo de experiencia?
                          </label>
                          <input
                            placeholder="Ej. 3 años / 6 meses"
                            value={regForm.experienceDuration}
                            onChange={(e) =>
                              setRegForm({ ...regForm, experienceDuration: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            ¿Cuenta con automóvil propio?
                          </label>
                          <select
                            value={regForm.hasCar}
                            onChange={(e) => setRegForm({ ...regForm, hasCar: e.target.value })}
                            className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-xs"
                          >
                            <option value="Sí">Sí</option>
                            <option value="No">No</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            Licencia automotriz
                          </label>
                          <input
                            placeholder="Número o vigencia de licencia de conducir"
                            value={regForm.driverLicense}
                            onChange={(e) =>
                              setRegForm({ ...regForm, driverLicense: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {[
                    'Asesor',
                    'Colaborador Inmobiliario',
                    'Agente Profesional Inmobiliario'
                  ].includes(accountTypeReg) && (
                    <div className="p-4 rounded-xl bg-[#F7F3EB]/80 border border-[#C89D3C]/50 space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-[#16324F] mb-1">
                          ¿Deseas compartir comisión? (SÍ / NO) *
                        </label>
                        <select
                          value={regForm.shareCommission}
                          onChange={(e) =>
                            setRegForm({ ...regForm, shareCommission: e.target.value })
                          }
                          className="w-full sm:w-56 rounded-lg border border-[#C89D3C] bg-white px-3 py-2 text-xs font-bold"
                        >
                          <option value="SÍ">SÍ</option>
                          <option value="NO">NO</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Colonias que atiende (separadas por coma)
                        </label>
                        <input
                          placeholder="Ej. Casa Blanca, Las Torres, El Pípila, Zona Río"
                          value={regForm.coloniesText}
                          onChange={(e) =>
                            setRegForm({ ...regForm, coloniesText: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                  )}

                  {accountTypeReg === 'Agente Profesional Inmobiliario' && (
                    <div className="p-4 rounded-xl bg-amber-50/80 border border-[#C89D3C] space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-[#16324F] mb-1">
                          Número de Licencia Inmobiliaria (Obligatorio para avanzar) *
                        </label>
                        <input
                          required
                          placeholder="Escribe tu número de licencia inmobiliaria *"
                          value={regForm.license}
                          onChange={(e) => setRegForm({ ...regForm, license: e.target.value })}
                          className="w-full rounded-lg border border-[#C89D3C] bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            Certificación Infonavit
                          </label>
                          <input
                            placeholder="Ej. EC0903.02 / Folio de certificación"
                            value={regForm.infonavitCert}
                            onChange={(e) =>
                              setRegForm({ ...regForm, infonavitCert: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            Otras certificaciones
                          </label>
                          <input
                            placeholder="AMPI, CONOCER, diplomados, etc."
                            value={regForm.otherCerts}
                            onChange={(e) =>
                              setRegForm({ ...regForm, otherCerts: e.target.value })
                            }
                            className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {accountTypeReg === 'Perito' && (
                    <div className="p-4 rounded-xl bg-[#F7F3EB]/80 border border-[#C89D3C]/50 space-y-2.5">
                      <p className="text-xs font-bold text-[#16324F]">
                        Tipos de avalúos que realiza:
                      </p>
                      {APPRAISAL_TYPES.map((appItem) => {
                        const checked = regForm.appraisalTypes.includes(appItem.label);
                        return (
                          <label
                            key={appItem.id}
                            className="flex items-start gap-2.5 p-2 rounded-lg bg-white border border-[#EFE6D5] text-xs cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setRegForm((prev) => ({
                                  ...prev,
                                  appraisalTypes: checked
                                    ? prev.appraisalTypes.filter((x) => x !== appItem.label)
                                    : [...prev.appraisalTypes, appItem.label]
                                }))
                              }
                              className="mt-0.5"
                            />
                            <span>
                              <strong>{appItem.label}:</strong> {appItem.desc}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="reg-password"
                      className="block text-xs font-semibold mb-1"
                    >
                      Crea tu contraseña personal (mínimo 8 caracteres) *
                    </label>
                    <PasswordField
                      id="reg-password"
                      name="new-password"
                      autoComplete="new-password"
                      required
                      minLength={8}
                      value={regForm.password}
                      onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                      placeholder="Escribe tu contraseña personal"
                    />
                  </div>

                  {regError && <p className="text-xs font-semibold text-rose-700">{regError}</p>}

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#16324F] text-[#FCFBF8] font-semibold text-sm hover:bg-[#1e4268] transition"
                  >
                    Completar Registro de Cuenta
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* VISTA 6: CRM INTEGRAL */}
        {activeTab === 'crm' && currentUser && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="bg-[#16324F] text-[#FCFBF8] rounded-2xl p-5 mb-6 flex flex-wrap items-center justify-between gap-4 border border-[#C89D3C]">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#E6C26B]">
                  Panel Operativo CRM • Control de Acceso RBAC
                </p>
                <h1 className="text-xl sm:text-2xl font-serif font-bold mt-0.5">
                  Bienvenida, {currentUser.name} ({currentUser.accountType})
                </h1>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  { id: 'inventario', label: 'Inventario & Proceso Venta' },
                  { id: 'precalificador', label: 'Pre-Calificador MUO 2026' },
                  { id: 'leads', label: `Leads Omnicanal (${visibleCrmLeads.length})` },
                  ...(currentUser.accountType === 'Directora'
                    ? [{ id: 'captaciones', label: `Captaciones Web (${captures.length})` }]
                    : []),
                  { id: 'sofi', label: 'SOFI (IA Marketing & SEO)' },
                  { id: 'contratos', label: 'Contratos & Vista Previa Editable' },
                  ...(currentUser.accountType === 'Directora'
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

            {/* SUBMÓDULO CRM 1: INVENTARIO + FILTRO COMPARTIDAS + COMISIÓN PRIVADA + EXPEDIENTE PROPIETARIO */}
            {crmTab === 'inventario' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-[#16324F]">
                      Inventario, Expediente del Propietario y Comisión Compartida
                    </h2>
                    <p className="text-xs text-[#16324F]/75">
                      {currentUser.accountType === 'Directora'
                        ? 'Vista global: los datos del propietario son visibles únicamente para Dirección y el asesor asignado.'
                        : 'Mostrando propiedades de tu cartera y compartidas (los datos personales del propietario solo aparecen en tus asignadas).'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-white border border-[#C89D3C]/60 rounded-xl px-2.5 py-1.5 text-xs">
                      <Filter className="w-3.5 h-3.5 text-[#9E7621]" />
                      <select
                        value={crmSharedFilter}
                        onChange={(e) => setCrmSharedFilter(e.target.value)}
                        aria-label="Filtrar propiedades compartidas"
                        className="bg-transparent font-semibold text-[#16324F] focus:outline-none"
                      >
                        <option value="todas">Todas ({baseCrmProperties.length})</option>
                        <option value="compartidas">
                          Solo compartidas ({sharedCountInCrm})
                        </option>
                        <option value="privadas">
                          Solo privadas ({baseCrmProperties.length - sharedCountInCrm})
                        </option>
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowNewPropForm((v) => !v)}
                      className="px-4 py-2 rounded-xl bg-[#16324F] text-[#E6C26B] text-xs font-bold flex items-center gap-1.5 hover:bg-[#1e4268]"
                    >
                      <Plus className="w-4 h-4" />
                      {showNewPropForm ? 'Cerrar formulario' : 'Agregar Nueva Propiedad'}
                    </button>
                  </div>
                </div>

                {showNewPropForm && (
                  <form
                    onSubmit={handleCreateProperty}
                    className="bg-[#FCFBF8] border-2 border-[#C89D3C] rounded-2xl p-6 space-y-4 text-xs shadow-sm"
                  >
                    <h3 className="font-bold text-base text-[#16324F]">
                      Alta Completa de Propiedad / Terreno en Tijuana
                    </h3>

                    <div className="grid sm:grid-cols-3 gap-3">
                      <input
                        required
                        placeholder="Título de la propiedad *"
                        value={newPropForm.title}
                        onChange={(e) => setNewPropForm({ ...newPropForm, title: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                      />
                      <select
                        value={newPropForm.operation}
                        onChange={(e) =>
                          setNewPropForm({ ...newPropForm, operation: e.target.value })
                        }
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                      >
                        <option>Venta</option>
                        <option>Renta</option>
                      </select>
                      <select
                        value={newPropForm.type}
                        onChange={(e) => setNewPropForm({ ...newPropForm, type: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                      >
                        <option>Terreno</option>
                        <option>Casa</option>
                        <option>Departamento</option>
                        <option>Oficina</option>
                        <option>Local comercial</option>
                      </select>
                      <input
                        required
                        placeholder="Colonia / Fraccionamiento *"
                        value={newPropForm.colony}
                        onChange={(e) => setNewPropForm({ ...newPropForm, colony: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                      />
                      <input
                        placeholder="Dirección completa"
                        value={newPropForm.address}
                        onChange={(e) => setNewPropForm({ ...newPropForm, address: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                      />
                      <input
                        type="number"
                        required
                        placeholder="Precio (MXN) *"
                        value={newPropForm.price}
                        onChange={(e) => setNewPropForm({ ...newPropForm, price: e.target.value })}
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                      />
                    </div>

                    {/* Datos Privados del Propietario en Alta */}
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-[#16324F]/30 space-y-2.5">
                      <p className="font-bold text-[#16324F] flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-[#C89D3C]" />
                        Datos Privados del Propietario (Solo Directora y asesor asignado)
                      </p>
                      <div className="grid sm:grid-cols-3 gap-2">
                        <input
                          placeholder="Nombre completo del propietario"
                          value={newPropForm.ownerData.fullName}
                          onChange={(e) =>
                            setNewPropForm((prev) => ({
                              ...prev,
                              ownerData: { ...prev.ownerData, fullName: e.target.value }
                            }))
                          }
                          className="rounded-lg border border-[#C89D3C]/40 bg-white px-2.5 py-1.5"
                        />
                        <input
                          placeholder="Teléfono / WhatsApp"
                          value={newPropForm.ownerData.phone}
                          onChange={(e) =>
                            setNewPropForm((prev) => ({
                              ...prev,
                              ownerData: { ...prev.ownerData, phone: e.target.value }
                            }))
                          }
                          className="rounded-lg border border-[#C89D3C]/40 bg-white px-2.5 py-1.5"
                        />
                        <input
                          placeholder="Correo electrónico"
                          value={newPropForm.ownerData.email}
                          onChange={(e) =>
                            setNewPropForm((prev) => ({
                              ...prev,
                              ownerData: { ...prev.ownerData, email: e.target.value }
                            }))
                          }
                          className="rounded-lg border border-[#C89D3C]/40 bg-white px-2.5 py-1.5"
                        />
                        <input
                          placeholder="RFC (con homoclave)"
                          value={newPropForm.ownerData.rfc}
                          onChange={(e) =>
                            setNewPropForm((prev) => ({
                              ...prev,
                              ownerData: { ...prev.ownerData, rfc: e.target.value.toUpperCase() }
                            }))
                          }
                          className="rounded-lg border border-[#C89D3C]/40 bg-white px-2.5 py-1.5"
                        />
                        <input
                          placeholder="CURP"
                          value={newPropForm.ownerData.curp}
                          onChange={(e) =>
                            setNewPropForm((prev) => ({
                              ...prev,
                              ownerData: { ...prev.ownerData, curp: e.target.value.toUpperCase() }
                            }))
                          }
                          className="rounded-lg border border-[#C89D3C]/40 bg-white px-2.5 py-1.5"
                        />
                        <select
                          value={newPropForm.ownerData.maritalStatus}
                          onChange={(e) =>
                            setNewPropForm((prev) => ({
                              ...prev,
                              ownerData: { ...prev.ownerData, maritalStatus: e.target.value }
                            }))
                          }
                          className="rounded-lg border border-[#C89D3C]/40 bg-white px-2.5 py-1.5"
                        >
                          <option>Soltero/a</option>
                          <option>Casado/a (Sociedad Conyugal)</option>
                          <option>Casado/a (Separación de Bienes)</option>
                          <option>Divorciado/a</option>
                          <option>Viudo/a</option>
                          <option>Unión Libre</option>
                        </select>
                        <input
                          placeholder="Domicilio actual del propietario"
                          value={newPropForm.ownerData.address}
                          onChange={(e) =>
                            setNewPropForm((prev) => ({
                              ...prev,
                              ownerData: { ...prev.ownerData, address: e.target.value }
                            }))
                          }
                          className="sm:col-span-2 rounded-lg border border-[#C89D3C]/40 bg-white px-2.5 py-1.5"
                        />
                        <input
                          placeholder="No. de Escritura / Notaría"
                          value={newPropForm.ownerData.deedNumber}
                          onChange={(e) =>
                            setNewPropForm((prev) => ({
                              ...prev,
                              ownerData: { ...prev.ownerData, deedNumber: e.target.value }
                            }))
                          }
                          className="rounded-lg border border-[#C89D3C]/40 bg-white px-2.5 py-1.5"
                        />
                      </div>
                    </div>

                    {/* Bloque de Comisión Compartida (PRIVADO CRM) */}
                    <div className="p-3.5 rounded-xl bg-amber-50/80 border border-[#C89D3C] flex flex-wrap items-center justify-between gap-4">
                      <label className="flex items-center gap-2 font-bold text-[#16324F] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(newPropForm.isShared)}
                          onChange={(e) =>
                            setNewPropForm({ ...newPropForm, isShared: e.target.checked })
                          }
                        />
                        Propiedad compartida con agentes/colaboradores
                      </label>

                      {newPropForm.isShared && (
                        <div className="flex flex-wrap items-center gap-3">
                          <label className="flex items-center gap-1.5 font-semibold text-[#16324F]">
                            <Percent className="w-3.5 h-3.5 text-[#9E7621]" />
                            % comisión compartida:
                            <input
                              type="number"
                              step="0.1"
                              min="0"
                              max="100"
                              value={newPropForm.sharedCommissionPct}
                              onChange={(e) =>
                                setNewPropForm({
                                  ...newPropForm,
                                  sharedCommissionPct: e.target.value
                                })
                              }
                              className="w-20 rounded-lg border border-[#C89D3C] bg-white px-2.5 py-1 text-right font-bold"
                            />
                          </label>
                          <span className="px-2.5 py-1 rounded-lg bg-[#16324F] text-[#E6C26B] font-bold">
                            Total estimado:{' '}
                            {formatMoney(
                              calcSharedCommissionAmount(
                                newPropForm.price,
                                newPropForm.sharedCommissionPct
                              )
                            )}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">
                          Enlace de Google Maps de esta propiedad
                        </label>
                        <input
                          type="url"
                          placeholder="https://maps.app.goo.gl/... o https://www.google.com/maps/..."
                          value={newPropForm.mapsUrl}
                          onChange={(e) =>
                            setNewPropForm({ ...newPropForm, mapsUrl: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">Estatus inicial</label>
                        <select
                          value={newPropForm.status}
                          onChange={(e) =>
                            setNewPropForm({ ...newPropForm, status: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2 font-semibold"
                        >
                          {PROPERTY_STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <PropertyImageManager
                      images={newPropForm.images}
                      coverIndex={newPropForm.coverIndex}
                      maxImages={MAX_PROPERTY_IMAGES}
                      title="Imágenes de la nueva propiedad (sube o pega enlaces, máx. 20)"
                      onChange={({ images, coverIndex }) =>
                        setNewPropForm((prev) => ({ ...prev, images, coverIndex }))
                      }
                    />

                    <div className="grid sm:grid-cols-3 gap-3">
                      <input
                        placeholder="Clave catastral"
                        value={newPropForm.cadastralKey}
                        onChange={(e) =>
                          setNewPropForm({ ...newPropForm, cadastralKey: e.target.value })
                        }
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                      />
                      <input
                        placeholder="Folio real"
                        value={newPropForm.realFolio}
                        onChange={(e) =>
                          setNewPropForm({ ...newPropForm, realFolio: e.target.value })
                        }
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                      />
                      <input
                        placeholder="Partida"
                        value={newPropForm.partida}
                        onChange={(e) =>
                          setNewPropForm({ ...newPropForm, partida: e.target.value })
                        }
                        className="rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                      />
                    </div>

                    <input
                      placeholder="Medidas y colindancias (Norte, Sur, Oriente, Poniente, superficie m²)"
                      value={newPropForm.boundaries}
                      onChange={(e) =>
                        setNewPropForm({ ...newPropForm, boundaries: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                    />

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1">
                          Estatus del proceso de venta
                        </label>
                        <select
                          value={newPropForm.processStage}
                          onChange={(e) =>
                            setNewPropForm({ ...newPropForm, processStage: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                        >
                          {SALE_PROCESS_STAGES.map((st) => (
                            <option key={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-semibold mb-1">
                          Etapa del proceso INFONAVIT (si aplica)
                        </label>
                        <input
                          placeholder="Ej. Avalúo, Visto bueno, Dictamen técnico, Firma notaría"
                          value={newPropForm.infonavitStage}
                          onChange={(e) =>
                            setNewPropForm({ ...newPropForm, infonavitStage: e.target.value })
                          }
                          className="w-full rounded-lg border border-[#C89D3C]/40 bg-white px-3 py-2"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {[
                        ['apartado', 'Apartado'],
                        ['contratoPromesa', 'Contrato de Promesa'],
                        ['avaluo', 'Avalúo'],
                        ['certificadoHipotecario', 'Certificado Hipotecario'],
                        ['certificadoFiscal', 'Certificado Fiscal'],
                        ['certificadoCespt', 'Certificado CESPT'],
                        ['predialCorriente', 'Predial al Corriente'],
                        ['luzCorriente', 'Luz al Corriente'],
                        ['infonavitActivo', 'Trámite INFONAVIT']
                      ].map(([key, lbl]) => (
                        <label key={key} className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(newPropForm.processFlags[key])}
                            onChange={() =>
                              setNewPropForm((prev) => ({
                                ...prev,
                                processFlags: {
                                  ...prev.processFlags,
                                  [key]: !prev.processFlags[key]
                                }
                              }))
                            }
                          />
                          {lbl}
                        </label>
                      ))}
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#16324F] text-[#E6C26B] font-bold"
                    >
                      Guardar Propiedad en Inventario
                    </button>
                  </form>
                )}

                {visibleCrmProperties.length === 0 && (
                  <div className="bg-[#FCFBF8] border border-[#EFE6D5] rounded-xl p-6 text-center text-sm text-[#16324F]/75">
                    No hay propiedades que coincidan con el filtro seleccionado.
                  </div>
                )}

                {visibleCrmProperties.map((prop) => {
                  const check = evaluatePropertyChecklist(prop);
                  const norm = normalizePropertyImages(prop);
                  const canEdit = canEditProperty(prop);
                  const canSeeOwner = canViewOwnerData(prop);
                  const canSeeShared = canViewSharedCommission(prop);
                  const sharedAmount = calcSharedCommissionAmount(
                    prop.price,
                    prop.sharedCommissionPct
                  );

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

                  const vis = prop.visibility || {
                    publicFields: [],
                    advisorFields: [],
                    directorOnlyFields: []
                  };

                  return (
                    <div
                      key={prop.id}
                      className="bg-[#FCFBF8] border border-[#C89D3C]/50 rounded-xl p-5 shadow-sm space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#EFE6D5]">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#EFE6D5]">
                              {prop.id} • {prop.checklistType}
                            </span>
                            <span
                              className={`text-xs font-bold px-2.5 py-0.5 rounded ${getStatusBadgeClass(
                                prop.status
                              )}`}
                            >
                              {prop.status}
                            </span>
                            {prop.isShared && (
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-[#C89D3C]/50">
                                Compartida
                              </span>
                            )}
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
                          <p className="text-xs font-semibold text-[#16324F]/80">
                            Valor de venta: {formatMoney(prop.price, prop.currency)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            disabled={!canEdit}
                            value={prop.processStage || 'Disponible / Promoción'}
                            onChange={(e) =>
                              setProperties((prev) =>
                                prev.map((item) =>
                                  item.id === prop.id
                                    ? { ...item, processStage: e.target.value }
                                    : item
                                )
                              )
                            }
                            className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5 text-xs font-semibold"
                          >
                            {SALE_PROCESS_STAGES.map((st) => (
                              <option key={st}>{st}</option>
                            ))}
                          </select>

                          <select
                            disabled={!canEdit}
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
                            {PROPERTY_STATUS_OPTIONS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Comisión Compartida (SOLO visible en CRM para autorizados) */}
                      {canSeeShared && (
                        <div className="p-3.5 rounded-xl bg-amber-50/80 border border-[#C89D3C]/70 flex flex-wrap items-center justify-between gap-3 text-xs">
                          <div className="flex flex-wrap items-center gap-3">
                            <label className="flex items-center gap-1.5 font-bold text-[#16324F] cursor-pointer">
                              <input
                                type="checkbox"
                                disabled={!canEdit}
                                checked={Boolean(prop.isShared)}
                                onChange={(e) =>
                                  setProperties((prev) =>
                                    prev.map((item) =>
                                      item.id === prop.id
                                        ? {
                                            ...item,
                                            isShared: e.target.checked,
                                            sharedCommissionPct: e.target.checked
                                              ? item.sharedCommissionPct || 0
                                              : 0
                                          }
                                        : item
                                    )
                                  )
                                }
                              />
                              Compartir comisión (solo equipo CRM)
                            </label>

                            {prop.isShared && (
                              <label className="flex items-center gap-1.5 font-semibold text-[#16324F]">
                                <Percent className="w-3.5 h-3.5 text-[#9E7621]" />
                                % comisión compartida:
                                <input
                                  type="number"
                                  step="0.1"
                                  min="0"
                                  max="100"
                                  disabled={!canEdit}
                                  value={prop.sharedCommissionPct ?? 0}
                                  onChange={(e) =>
                                    setProperties((prev) =>
                                      prev.map((item) =>
                                        item.id === prop.id
                                          ? {
                                              ...item,
                                              sharedCommissionPct: Math.max(
                                                0,
                                                Number(e.target.value) || 0
                                              )
                                            }
                                          : item
                                      )
                                    )
                                  }
                                  className="w-20 rounded-lg border border-[#C89D3C] bg-white px-2 py-1 text-right font-bold"
                                />
                              </label>
                            )}
                          </div>

                          {prop.isShared && (
                            <span className="px-3 py-1 rounded-lg bg-[#16324F] text-[#E6C26B] font-bold">
                              Comisión compartida estimada: {formatMoney(sharedAmount, prop.currency)}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Enlace de Google Maps individual de la propiedad */}
                      <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#C89D3C]/40 flex flex-wrap items-center gap-2 text-xs">
                        <label className="font-bold text-[#16324F] flex items-center gap-1.5 shrink-0">
                          <MapPin className="w-4 h-4 text-[#C89D3C]" />
                          Link Google Maps:
                        </label>
                        <input
                          type="url"
                          disabled={!canEdit}
                          value={prop.mapsUrl || ''}
                          onChange={(e) =>
                            setProperties((prev) =>
                              prev.map((item) =>
                                item.id === prop.id ? { ...item, mapsUrl: e.target.value } : item
                              )
                            )
                          }
                          onBlur={(e) =>
                            setProperties((prev) =>
                              prev.map((item) =>
                                item.id === prop.id
                                  ? {
                                      ...item,
                                      mapsUrl: normalizeMapsUrl(
                                        e.target.value,
                                        `${item.colony} Tijuana Baja California`
                                      )
                                    }
                                  : item
                              )
                            )
                          }
                          placeholder="https://maps.app.goo.gl/..."
                          className="flex-1 min-w-[220px] rounded-lg border border-[#C89D3C]/50 bg-white px-3 py-1.5 text-xs"
                        />
                        <a
                          href={normalizeMapsUrl(prop.mapsUrl, `${prop.colony} Tijuana`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-[#16324F] text-[#E6C26B] font-semibold flex items-center gap-1 shrink-0"
                        >
                          Probar link
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {/* Editor de Galería de Imágenes */}
                      {canEdit ? (
                        <PropertyImageManager
                          images={norm.images}
                          coverIndex={norm.coverIndex}
                          maxImages={MAX_PROPERTY_IMAGES}
                          title={`Imágenes de ${prop.id} (Portada, borrar o agregar, máx. 20)`}
                          onChange={(nextGallery) =>
                            handleUpdatePropertyGallery(prop.id, nextGallery)
                          }
                        />
                      ) : (
                        <div className="p-3 rounded-lg bg-[#F7F3EB] border border-[#EFE6D5] text-xs text-[#16324F]/75">
                          Galería: {norm.images.length} foto(s) • Solo la Directora o el asesor
                          asignado ({prop.advisorName}) pueden editar imágenes.
                        </div>
                      )}

                      {/* Expediente Privado del Propietario (SOLO Directora y Asesor Asignado) */}
                      {canSeeOwner && (
                        <div className="p-3.5 rounded-xl bg-slate-50 border border-[#16324F]/30 space-y-2.5 text-xs">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-bold text-[#16324F] flex items-center gap-1.5">
                              <Lock className="w-3.5 h-3.5 text-[#C89D3C]" />
                              Expediente Privado del Propietario (Solo Directora y asesor asignado)
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setContractForm((prev) => ({
                                  ...prev,
                                  docType: 'Contrato Preparatorio de Promesa de Compraventa',
                                  propertyId: prop.id
                                }));
                                setCrmTab('contratos');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-[#16324F] text-[#E6C26B] text-[11px] font-semibold"
                            >
                              Usar en Contrato de Promesa
                            </button>
                          </div>

                          <div className="grid sm:grid-cols-3 gap-2">
                            <input
                              placeholder="Nombre completo del propietario"
                              value={prop.ownerData?.fullName || ''}
                              onChange={(e) => updateOwnerField(prop.id, 'fullName', e.target.value)}
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                            <input
                              placeholder="Teléfono / WhatsApp"
                              value={prop.ownerData?.phone || ''}
                              onChange={(e) => updateOwnerField(prop.id, 'phone', e.target.value)}
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                            <input
                              placeholder="Correo electrónico"
                              value={prop.ownerData?.email || ''}
                              onChange={(e) => updateOwnerField(prop.id, 'email', e.target.value)}
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                            <input
                              placeholder="RFC (con homoclave)"
                              value={prop.ownerData?.rfc || ''}
                              onChange={(e) =>
                                updateOwnerField(prop.id, 'rfc', e.target.value.toUpperCase())
                              }
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                            <input
                              placeholder="CURP"
                              value={prop.ownerData?.curp || ''}
                              onChange={(e) =>
                                updateOwnerField(prop.id, 'curp', e.target.value.toUpperCase())
                              }
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                            <select
                              value={prop.ownerData?.maritalStatus || 'Soltero/a'}
                              onChange={(e) =>
                                updateOwnerField(prop.id, 'maritalStatus', e.target.value)
                              }
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            >
                              <option>Soltero/a</option>
                              <option>Casado/a (Sociedad Conyugal)</option>
                              <option>Casado/a (Separación de Bienes)</option>
                              <option>Divorciado/a</option>
                              <option>Viudo/a</option>
                              <option>Unión Libre</option>
                            </select>
                            <input
                              placeholder="Dirección completa del propietario"
                              value={prop.ownerData?.address || ''}
                              onChange={(e) => updateOwnerField(prop.id, 'address', e.target.value)}
                              className="sm:col-span-2 rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                            <input
                              placeholder="Nacionalidad"
                              value={prop.ownerData?.nationality || 'Mexicana'}
                              onChange={(e) =>
                                updateOwnerField(prop.id, 'nationality', e.target.value)
                              }
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                            <input
                              placeholder="Identificación (ej. INE clave elector)"
                              value={prop.ownerData?.idNumber || ''}
                              onChange={(e) => updateOwnerField(prop.id, 'idNumber', e.target.value)}
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                            <input
                              placeholder="No. de Escritura"
                              value={prop.ownerData?.deedNumber || ''}
                              onChange={(e) =>
                                updateOwnerField(prop.id, 'deedNumber', e.target.value)
                              }
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                            <input
                              placeholder="Notaría / Ciudad (ej. Notaría 12 Tijuana)"
                              value={prop.ownerData?.notaryInfo || ''}
                              onChange={(e) =>
                                updateOwnerField(prop.id, 'notaryInfo', e.target.value)
                              }
                              className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                            />
                          </div>

                          {prop.ownerData?.maritalStatus === 'Casado/a (Sociedad Conyugal)' && (
                            <div className="grid sm:grid-cols-3 gap-2 pt-2 border-t border-slate-200">
                              <input
                                placeholder="Nombre del cónyuge"
                                value={prop.ownerData?.spouseName || ''}
                                onChange={(e) =>
                                  updateOwnerField(prop.id, 'spouseName', e.target.value)
                                }
                                className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                              />
                              <input
                                placeholder="RFC del cónyuge"
                                value={prop.ownerData?.spouseRfc || ''}
                                onChange={(e) =>
                                  updateOwnerField(
                                    prop.id,
                                    'spouseRfc',
                                    e.target.value.toUpperCase()
                                  )
                                }
                                className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                              />
                              <input
                                placeholder="CURP del cónyuge"
                                value={prop.ownerData?.spouseCurp || ''}
                                onChange={(e) =>
                                  updateOwnerField(
                                    prop.id,
                                    'spouseCurp',
                                    e.target.value.toUpperCase()
                                  )
                                }
                                className="rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {/* Datos registrales */}
                      <div className="grid sm:grid-cols-4 gap-2 text-xs">
                        <div>
                          <label className="block font-semibold mb-0.5">Clave Catastral</label>
                          <input
                            value={prop.cadastralKey || ''}
                            onChange={(e) =>
                              setProperties((prev) =>
                                prev.map((item) =>
                                  item.id === prop.id
                                    ? { ...item, cadastralKey: e.target.value }
                                    : item
                                )
                              )
                            }
                            className="w-full rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold mb-0.5">Folio Real</label>
                          <input
                            value={prop.realFolio || ''}
                            onChange={(e) =>
                              setProperties((prev) =>
                                prev.map((item) =>
                                  item.id === prop.id
                                    ? { ...item, realFolio: e.target.value }
                                    : item
                                )
                              )
                            }
                            className="w-full rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold mb-0.5">Partida</label>
                          <input
                            value={prop.partida || ''}
                            onChange={(e) =>
                              setProperties((prev) =>
                                prev.map((item) =>
                                  item.id === prop.id
                                    ? { ...item, partida: e.target.value }
                                    : item
                                )
                              )
                            }
                            className="w-full rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                          />
                        </div>
                        <div>
                          <label className="block font-semibold mb-0.5">Avance INFONAVIT</label>
                          <input
                            value={prop.infonavitStage || ''}
                            onChange={(e) =>
                              setProperties((prev) =>
                                prev.map((item) =>
                                  item.id === prop.id
                                    ? { ...item, infonavitStage: e.target.value }
                                    : item
                                )
                              )
                            }
                            className="w-full rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                          />
                        </div>
                      </div>

                      <div className="text-xs">
                        <label className="block font-semibold mb-0.5">Medidas y Colindancias</label>
                        <input
                          value={prop.boundaries || ''}
                          onChange={(e) =>
                            setProperties((prev) =>
                              prev.map((item) =>
                                item.id === prop.id
                                  ? { ...item, boundaries: e.target.value }
                                  : item
                              )
                            )
                          }
                          className="w-full rounded border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                        />
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs">
                        {[
                          ['apartado', 'Apartado'],
                          ['contratoPromesa', 'Contrato de Promesa'],
                          ['avaluo', 'Avalúo'],
                          ['certificadoHipotecario', 'Cert. Hipotecario'],
                          ['certificadoFiscal', 'Cert. Fiscal'],
                          ['certificadoCespt', 'Cert. CESPT'],
                          ['predialCorriente', 'Predial al Corriente'],
                          ['luzCorriente', 'Luz al Corriente'],
                          ['infonavitActivo', 'Proceso INFONAVIT']
                        ].map(([fk, fl]) => (
                          <label
                            key={fk}
                            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F7F3EB] border border-[#EFE6D5] cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={Boolean((prop.processFlags || {})[fk])}
                              onChange={() => toggleProcessFlag(prop.id, fk)}
                            />
                            {fl}
                          </label>
                        ))}
                      </div>

                      {currentUser.accountType === 'Directora' && (
                        <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#C89D3C]/40 text-xs">
                          <p className="font-bold text-[#16324F] mb-2 flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-[#C89D3C]" />
                            Visibilidad de datos sensibles (Público / Asesor / Solo Directora):
                          </p>
                          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                            {[
                              ['address', 'Dirección exacta'],
                              ['cadastralKey', 'Clave catastral'],
                              ['realFolio', 'Folio real'],
                              ['partida', 'Partida'],
                              ['boundaries', 'Medidas y colindancias'],
                              ['processStage', 'Estatus proceso / INFONAVIT']
                            ].map(([fieldKey, fieldTitle]) => {
                              const currentAud = vis.publicFields.includes(fieldKey)
                                ? 'public'
                                : vis.advisorFields.includes(fieldKey)
                                ? 'advisor'
                                : 'director';
                              return (
                                <div
                                  key={fieldKey}
                                  className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded border border-[#EFE6D5]"
                                >
                                  <span className="truncate">{fieldTitle}</span>
                                  <select
                                    value={currentAud}
                                    onChange={(e) =>
                                      toggleFieldVisibility(prop.id, fieldKey, e.target.value)
                                    }
                                    className="rounded border border-[#C89D3C]/50 px-1.5 py-0.5 text-[11px] font-semibold"
                                  >
                                    <option value="public">Público</option>
                                    <option value="advisor">Asesor</option>
                                    <option value="director">Solo Directora</option>
                                  </select>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="grid sm:grid-cols-2 gap-2">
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

            {/* SUBMÓDULO CRM 2: PRE-CALIFICADOR MUO */}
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

            {/* SUBMÓDULO CRM 3: LEADS */}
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

            {/* SUBMÓDULO CRM 4: CAPTACIONES */}
            {crmTab === 'captaciones' && currentUser.accountType === 'Directora' && (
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

            {/* SUBMÓDULO CRM 5: SOFI */}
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

            {/* SUBMÓDULO CRM 6: CONTRATOS */}
            {crmTab === 'contratos' && (
              <div className="grid lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 bg-[#FCFBF8] border border-[#C89D3C]/50 rounded-xl p-5 space-y-3 text-xs">
                  <h2 className="text-base font-bold text-[#16324F] flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#C89D3C]" />
                    Plantilla, Carga/Reemplazo y Datos Editables
                  </h2>

                  <div>
                    <label className="block font-semibold mb-1">Tipo de Contrato / Formato</label>
                    <select
                      value={contractForm.docType}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, docType: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                    >
                      {Object.keys(contractTemplates).map((docKey) => (
                        <option key={docKey}>{docKey}</option>
                      ))}
                    </select>
                    <p className="text-[11px] text-[#16324F]/65 mt-1">
                      Archivo activo:{' '}
                      <strong>{contractTemplates[contractForm.docType]?.fileName}</strong> (
                      {contractTemplates[contractForm.docType]?.fileFormat})
                    </p>
                  </div>

                  <label className="flex items-center justify-center gap-2 p-2.5 rounded-lg border border-dashed border-[#C89D3C] bg-[#F7F3EB] cursor-pointer font-semibold text-[#16324F] hover:bg-[#EFE6D5]">
                    <Upload className="w-4 h-4 text-[#9E7621]" />
                    Cargar y reemplazar contrato (.docx, .pdf, .html, .txt)
                    <input
                      type="file"
                      accept=".docx,.pdf,.html,.htm,.txt"
                      onChange={handleContractFileUpload}
                      className="hidden"
                    />
                  </label>
                  {contractUploadNotice && (
                    <p className="text-[11px] font-semibold text-emerald-800">
                      {contractUploadNotice}
                    </p>
                  )}

                  <div>
                    <label className="block font-semibold mb-1">
                      Autocompletar desde propiedad del inventario
                    </label>
                    <select
                      value={contractForm.propertyId}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, propertyId: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#EFE6D5] bg-white px-3 py-2"
                    >
                      {baseCrmProperties.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="Nombre Comprador"
                      value={contractForm.compradorNombre}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, compradorNombre: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                    <input
                      placeholder="Nombre Vendedor"
                      value={contractForm.vendedorNombre}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, vendedorNombre: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                    <input
                      placeholder="RFC Comprador"
                      value={contractForm.compradorRfc}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, compradorRfc: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                    <input
                      placeholder="CURP Comprador"
                      value={contractForm.compradorCurp}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, compradorCurp: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                    <input
                      placeholder="RFC Vendedor"
                      value={contractForm.vendedorRfc}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, vendedorRfc: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                    <input
                      placeholder="CURP Vendedor"
                      value={contractForm.vendedorCurp}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, vendedorCurp: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                  </div>

                  <input
                    placeholder="Ubicación del inmueble / terreno"
                    value={contractForm.inmuebleUbicacion}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, inmuebleUbicacion: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                  />

                  <div className="grid grid-cols-3 gap-2">
                    <input
                      placeholder="Clave Catastral"
                      value={contractForm.claveCatastral}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, claveCatastral: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                    <input
                      placeholder="Folio Real"
                      value={contractForm.folioReal}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, folioReal: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                    <input
                      placeholder="Partida"
                      value={contractForm.partida}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, partida: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                  </div>

                  <input
                    placeholder="Medidas y colindancias del terreno / lote"
                    value={contractForm.medidasColindancias}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, medidasColindancias: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      placeholder="Monto de operación"
                      value={contractForm.montoOperacion}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, montoOperacion: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                    <input
                      placeholder="Monto apartado / anticipo"
                      value={contractForm.montoApartado}
                      onChange={(e) =>
                        setContractForm({ ...contractForm, montoApartado: e.target.value })
                      }
                      className="rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                    />
                    <div>
                      <label className="block text-[11px] font-semibold mb-0.5">
                        Fecha de firma
                      </label>
                      <input
                        type="date"
                        value={contractForm.fechaFirma}
                        onChange={(e) =>
                          setContractForm({ ...contractForm, fechaFirma: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold mb-0.5">
                        Fecha de cierre / escritura
                      </label>
                      <input
                        type="date"
                        value={contractForm.fechaCierre}
                        onChange={(e) =>
                          setContractForm({ ...contractForm, fechaCierre: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#EFE6D5] bg-white px-2.5 py-1.5"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-white border border-[#C89D3C]/60 rounded-xl p-6 text-xs leading-relaxed text-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="border-b border-slate-200 pb-3 mb-3 flex flex-wrap justify-between items-center gap-2">
                      <strong className="text-sm text-[#16324F]">
                        Vista Previa Editable — {contractForm.docType}
                      </strong>
                      <button
                        type="button"
                        onClick={() => handleCopy('contrato', renderedContractText)}
                        className="px-3 py-1 rounded-lg bg-[#16324F] text-[#E6C26B] text-[11px] font-semibold flex items-center gap-1"
                      >
                        {copiedKey === 'contrato' ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copiar Contrato
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs text-slate-800 leading-relaxed">
                      {renderedContractText}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* SUBMÓDULO CRM 7: EQUIPO */}
            {crmTab === 'equipo' && currentUser.accountType === 'Directora' && (
              <div className="bg-[#FCFBF8] border border-[#C89D3C]/60 rounded-xl p-6 space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-[#16324F]">
                    Gestión de Cuentas, Contraseñas Temporales (WhatsApp / Correo) y Eliminación
                  </h2>
                  <p className="text-xs text-[#16324F]/75 mt-1">
                    Al aprobar o generar clave temporal, puedes enviársela directamente por
                    WhatsApp o correo electrónico, verla/ocultarla con el ojito o eliminar el
                    registro para que el asesor se registre de nuevo.
                  </p>
                </div>

                <div className="space-y-3">
                  {accounts.map((acc) => (
                    <AccountManagementRow
                      key={acc.id}
                      acc={acc}
                      onSendTemp={(channel) => generateTempPasswordForAccount(acc.id, channel)}
                      onToggleStatus={() =>
                        setAccounts((prev) =>
                          prev.map((a) =>
                            a.id === acc.id
                              ? {
                                  ...a,
                                  status: a.status === 'Activo' ? 'Suspendido' : 'Activo'
                                }
                              : a
                          )
                        )
                      }
                      onDelete={() => deleteAccountById(acc.id)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* MODAL DE FICHA COMPLETA PÚBLICA (SIN OWNERDATA NI COMISIÓN COMPARTIDA) */}
      {detailProperty && (() => {
        const norm = normalizePropertyImages(detailProperty);
        const gallery = norm.images.length > 0 ? norm.images : [detailProperty.image];
        const currentIdx = Math.min(detailPhotoIdx, gallery.length - 1);
        const activePhoto = gallery[currentIdx];

        return (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-[#FCFBF8] border-2 border-[#C89D3C] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase text-[#9E7621]">
                    {detailProperty.status} • {detailProperty.type} en{' '}
                    {detailProperty.operation}
                  </span>
                  <h2 className="text-xl font-serif font-bold text-[#16324F] mt-1">
                    {detailProperty.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedPropertyDetail(null)}
                  className="p-1.5 rounded-lg hover:bg-[#EFE6D5]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative mt-4 rounded-xl overflow-hidden bg-black/5">
                <img
                  src={activePhoto}
                  alt={`${detailProperty.title} — foto ${currentIdx + 1}`}
                  className="w-full h-64 sm:h-72 object-cover"
                />
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setDetailPhotoIdx((i) => (i - 1 + gallery.length) % gallery.length)
                      }
                      aria-label="Foto anterior"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDetailPhotoIdx((i) => (i + 1) % gallery.length)}
                      aria-label="Foto siguiente"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/70 text-[#E6C26B] text-xs font-bold">
                      {currentIdx + 1} / {gallery.length}
                    </span>
                  </>
                )}
              </div>

              {gallery.length > 1 && (
                <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
                  {gallery.map((photoUrl, idx) => (
                    <button
                      key={`${idx}-${photoUrl.slice(0, 20)}`}
                      type="button"
                      onClick={() => setDetailPhotoIdx(idx)}
                      className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 ${
                        idx === currentIdx ? 'border-[#C89D3C]' : 'border-transparent opacity-70'
                      }`}
                    >
                      <img
                        src={photoUrl}
                        alt={`Miniatura ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {idx === norm.coverIndex && (
                        <span className="absolute top-0.5 left-0.5 px-1 rounded bg-[#16324F] text-[#E6C26B] text-[9px] font-bold">
                          Portada
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <p className="text-2xl font-bold text-[#16324F]">
                  {formatMoney(detailProperty.price, detailProperty.currency)}
                </p>
                <a
                  href={normalizeMapsUrl(detailProperty.mapsUrl, `${detailProperty.colony} Tijuana`)}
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
                {detailProperty.description}
              </p>

              {renderPropertySensitiveInfo(detailProperty)}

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
                    `Hola Lic. Adriana Arroyo, me interesa la propiedad: ${detailProperty.title}`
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
        );
      })()}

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
              Ingresa con tu correo y la contraseña que creaste. Tu navegador puede guardar y
              autocompletar tus datos para ingresar rápidamente.
            </p>
            <form onSubmit={handleLoginSubmit} autoComplete="on" className="mt-4 space-y-3">
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Correo electrónico"
                className="w-full rounded-lg border border-[#C89D3C]/50 bg-white px-3 py-2 text-sm"
              />
              <PasswordField
                id="login-password"
                name="password"
                autoComplete="current-password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Contraseña"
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

      {/* MODAL MARCO LEGAL */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-[#FCFBF8] border-2 border-[#C89D3C] rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-3 text-xs leading-relaxed">
            <div className="flex items-center justify-between border-b border-[#EFE6D5] pb-2">
              <h2 className="text-base font-serif font-bold text-[#16324F]">
                {legalModal === 'nom247' &&
                  'Carta de Derechos del Consumidor (NOM-247-SE-2021)'}
                {legalModal === 'etica' && 'Código de Ética Profesional Inmobiliario'}
                {legalModal === 'privacidad' && 'Aviso de Privacidad Integral (LFPDPPP)'}
              </h2>
              <button onClick={() => setLegalModal(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {legalModal === 'nom247' && (
              <p>
                En cumplimiento con la <strong>NOM-247-SE-2021</strong>, VISIÓN Inmobiliaria
                Tijuana (Lic. Adriana Arroyo, Licencia Estatal Folio TIJ20260041) informa con
                veracidad precio, ubicación, características y estatus documental de cada inmueble o
                terreno en Tijuana antes de recibir cualquier apartado o anticipo, garantizando el
                derecho a elegir notaría y recibir información clara.
              </p>
            )}
            {legalModal === 'etica' && (
              <p>
                Actuamos con transparencia, lealtad y diligencia profesional ante compradores,
                vendedores, colaboradores, agentes, peritos valuadores e instituciones como
                Infonavit y notarias públicas en Tijuana, Baja California.
              </p>
            )}
            {legalModal === 'privacidad' && (
              <p>
                Conforme a la Ley Federal de Protección de Datos Personales en Posesión de los
                Particulares (LFPDPPP), los datos recabados en formularios, pre-calificación y
                contratos se utilizan exclusivamente para intermediación inmobiliaria y trámites
                conducentes. Para derechos ARCO escribe a{' '}
                <strong>lic.adrianainmobiliaria@gmail.com</strong> o al <strong>664 797 6755</strong>.
              </p>
            )}

            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="px-4 py-2 rounded-lg bg-[#16324F] text-[#E6C26B] font-semibold"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* AGENTE VIRTUAL FLOTANTE VIVI 24/7 */}
      <div className="fixed bottom-5 right-5 z-40">
        {viviOpen ? (
          <div className="w-80 sm:w-96 bg-[#FCFBF8] border-2 border-[#C89D3C] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[500px]">
            <div className="bg-[#16324F] text-[#FCFBF8] p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#C89D3C] text-[#16324F] flex items-center justify-center font-bold text-xs">
                  VIVI
                </div>
                <div>
                  <p className="text-sm font-bold text-[#E6C26B]">VIVI • Asistente 24/7</p>
                  <p className="text-[10px] text-[#EFE6D5]/90">VISIÓN Inmobiliaria Tijuana</p>
                </div>
              </div>
              <button onClick={() => setViviOpen(false)} className="text-[#EFE6D5]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 text-xs bg-[#F7F3EB]/60">
              {viviMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-xl leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#16324F] text-white'
                        : 'bg-white border border-[#EFE6D5] text-[#16324F]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {viviStep === 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Comprar casa', 'Comprar terreno', 'Rentar', 'Vender mi propiedad'].map(
                    (opt) => (
                      <button
                        key={opt}
                        onClick={() => handleViviQuickReply(opt)}
                        className="px-2.5 py-1 rounded-full bg-white border border-[#C89D3C] text-[#16324F] font-semibold hover:bg-[#EFE6D5]"
                      >
                        {opt}
                      </button>
                    )
                  )}
                </div>
              )}

              {viviStep === 2 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    'Infonavit Individual',
                    'Unamos Créditos',
                    'Crediterreno',
                    'Crédito Bancario',
                    'Contado'
                  ].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleViviQuickReply(opt)}
                      className="px-2.5 py-1 rounded-full bg-white border border-[#C89D3C] text-[#16324F] font-semibold hover:bg-[#EFE6D5]"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={handleViviSendText}
              className="p-2.5 bg-white border-t border-[#EFE6D5] flex gap-2"
            >
              <input
                value={viviInput}
                onChange={(e) => setViviInput(e.target.value)}
                placeholder="Escribe tu respuesta aquí..."
                className="flex-1 text-xs rounded-lg border border-[#EFE6D5] px-3 py-2 focus:border-[#C89D3C] focus:outline-none"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-[#16324F] text-[#E6C26B] hover:bg-[#1e4268]"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setViviOpen(true)}
            className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#16324F] text-[#E6C26B] border-2 border-[#C89D3C] shadow-xl hover:scale-105 transition"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-xs font-bold">Chatear con VIVI (24/7)</span>
          </button>
        )}
      </div>

      {/* PIE DE PÁGINA */}
      <footer className="bg-[#16324F] text-[#EFE6D5] border-t-2 border-[#C89D3C] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid md:grid-cols-3 gap-6 text-xs">
          <div className="flex items-start gap-3">
            <VisionLogo className="w-11 h-11 shrink-0" />
            <div>
              <p className="font-serif font-bold text-base text-[#E6C26B]">
                VISIÓN Inmobiliaria Tijuana
              </p>
              <p className="mt-1">
                Dirección Comercial: <strong>Lic. Adriana Arroyo</strong>
              </p>
              <p>Agente Profesional Inmobiliario Certificada</p>
              <p className="text-[#E6C26B] font-semibold">Licencia Estatal Folio: TIJ20260041</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="font-bold text-[#E6C26B] uppercase tracking-wider">Contacto Directo</p>
            <p>Ubicación: Tijuana, Baja California, México</p>
            <p>
              Teléfono / WhatsApp:{' '}
              <a href="tel:6647976755" className="underline text-[#FCFBF8]">
                664 797 6755
              </a>
            </p>
            <p>
              Correo:{' '}
              <a href="mailto:lic.adrianainmobiliaria@gmail.com" className="underline text-[#FCFBF8]">
                lic.adrianainmobiliaria@gmail.com
              </a>
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="font-bold text-[#E6C26B] uppercase tracking-wider">
              Marco Legal y Cumplimiento
            </p>
            <button
              type="button"
              onClick={() => setLegalModal('nom247')}
              className="block underline text-[#FCFBF8] hover:text-[#E6C26B] text-left"
            >
              Carta de Derechos del Consumidor (NOM-247-SE-2021)
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('etica')}
              className="block underline text-[#FCFBF8] hover:text-[#E6C26B] text-left"
            >
              Código de Ética Profesional Inmobiliario
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('privacidad')}
              className="block underline text-[#FCFBF8] hover:text-[#E6C26B] text-left"
            >
              Aviso de Privacidad Integral (LFPDPPP)
            </button>
            <button
              type="button"
              onClick={resetAllLocalData}
              className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#EFE6D5]/70 hover:text-[#E6C26B] underline"
            >
              <RotateCcw className="w-3 h-3" />
              Restaurar datos demo locales
            </button>
            <p className="text-[11px] text-[#EFE6D5]/65 pt-1">
              © 2026 VISIÓN Inmobiliaria Tijuana. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// SUBCOMPONENTE PARA GESTIÓN DE CUENTAS (CON OJITO PARA CLAVE TEMPORAL)
// ============================================================================
function AccountManagementRow({ acc, onSendTemp, onToggleStatus, onDelete }) {
  const [showTemp, setShowTemp] = useState(false);

  return (
    <div className="p-4 rounded-xl bg-[#F7F3EB] border border-[#EFE6D5] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-sm text-[#16324F]">{acc.name}</span>
          <span className="px-2 py-0.5 rounded bg-[#16324F] text-[#E6C26B] font-semibold">
            {acc.accountType}
          </span>
          <span
            className={`px-2 py-0.5 rounded font-semibold ${
              acc.status === 'Activo'
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-amber-100 text-amber-900'
            }`}
          >
            {acc.status}
          </span>
          {acc.shareCommission && (
            <span className="px-2 py-0.5 rounded bg-[#EFE6D5] text-[#16324F] font-medium">
              Comparte comisión: {acc.shareCommission}
            </span>
          )}
        </div>
        <p className="text-[#16324F]/80">
          {acc.email} • Tel: {acc.phone} • Lic: {acc.license}
        </p>
        {acc.colonies?.length > 0 && (
          <p className="text-[#16324F]/75">
            <strong>Colonias:</strong> {acc.colonies.join(', ')}
          </p>
        )}
        {acc.tempPassword && (
          <p className="text-emerald-900 font-semibold flex items-center gap-1.5">
            <KeyRound className="w-3.5 h-3.5" />
            Clave temporal asignada:{' '}
            <code className="px-1.5 py-0.5 rounded bg-emerald-100">
              {showTemp ? acc.tempPassword : '••••••••••'}
            </code>
            <button
              type="button"
              onClick={() => setShowTemp((v) => !v)}
              aria-label={showTemp ? 'Ocultar clave temporal' : 'Mostrar clave temporal'}
              className="text-emerald-900 hover:text-[#16324F]"
            >
              {showTemp ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        {acc.accountType !== 'Directora' && (
          <>
            <button
              type="button"
              onClick={() => onSendTemp('whatsapp')}
              className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-semibold flex items-center gap-1 hover:bg-emerald-800"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Aprobar y Enviar Clave WA
            </button>
            <button
              type="button"
              onClick={() => onSendTemp('email')}
              className="px-3 py-1.5 rounded-lg bg-[#16324F] text-[#E6C26B] font-semibold flex items-center gap-1 hover:bg-[#1e4268]"
            >
              <Mail className="w-3.5 h-3.5" />
              Enviar Clave Correo
            </button>
            <button
              type="button"
              onClick={onToggleStatus}
              className="px-3 py-1.5 rounded-lg border border-[#C89D3C] bg-white font-semibold text-[#16324F]"
            >
              {acc.status === 'Activo' ? 'Suspender' : 'Activar'}
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="px-3 py-1.5 rounded-lg bg-rose-700 text-white font-semibold flex items-center gap-1 hover:bg-rose-800"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Eliminar
            </button>
          </>
        )}
      </div>
    </div>
  );
}
