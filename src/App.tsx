import React, { useState, useEffect } from 'react';
import { 
  Palette, 
  Heart, 
  BookOpen, 
  Clock, 
  Activity, 
  Home, 
  ShieldAlert, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Trash2, 
  Calendar, 
  AlertCircle, 
  Sparkle, 
  Wind, 
  CloudRain, 
  Flame, 
  Gauge, 
  HeartHandshake, 
  Frown, 
  Lock, 
  BatteryLow, 
  HelpCircle, 
  Smile, 
  Sparkles,
  RefreshCw,
  Users,
  Info,
  ChevronRight,
  Bookmark,
  Smartphone,
  Download,
  X,
  Search,
  Plus
} from 'lucide-react';
import { EMOTIONS, EXERCISES, SOS_ACTIVITIES, FAMILY_ACTIVITIES } from './data';
import { EmotionItem, CreativeExercise, JournalEntry, SOSActivity, FamilyActivity } from './types';
import DrawingCanvas from './components/DrawingCanvas';

// Recommended therapeutic color palettes for each emotion to strengthen art workshops look feel
const EMOTION_PALETTES: Record<string, { colors: string[]; text: string; names: string[] }> = {
  ansiedad: { 
    colors: ['#0d9488', '#2dd4bf', '#ccfbf1', '#f5f2eb'], 
    names: ['Turquesa', 'Menta', 'Aguamarina', 'Trigo'],
    text: 'Sintonía del aliento'
  },
  tristeza: { 
    colors: ['#1d4ed8', '#60a5fa', '#93c5fd', '#eff6ff'], 
    names: ['Cobalto', 'Cielo', 'Niebla Marina', 'Rocío'],
    text: 'Fluidez y expresión'
  },
  enojo: { 
    colors: ['#be123c', '#fb7185', '#fda4af', '#fff1f2'], 
    names: ['Carmesí', 'Coral', 'Rubor', 'Ceniza fría'],
    text: 'Canalización física'
  },
  miedo: { 
    colors: ['#6d28d9', '#a78bfa', '#c084fc', '#f5f3ff'], 
    names: ['Amatista', 'Lavanda', 'Malva', 'Velo suave'],
    text: 'Arraigo seguro'
  },
  estres: { 
    colors: ['#b45309', '#fbbf24', '#fde68a', '#fffbeb'], 
    names: ['Ocre cálido', 'Oro', 'Trigo', 'Luz solar'],
    text: 'Descompresión corporal'
  },
  culpa: { 
    colors: ['#4338ca', '#818cf8', '#a5b4fc', '#f5f7ff'], 
    names: ['Índigo', 'Ultramar', 'Perla marina', 'Lirio blanco'],
    text: 'Compasión gentil'
  },
  frustracion: { 
    colors: ['#c2410c', '#fb923c', '#ffdec9', '#fffaf0'], 
    names: ['Teja', 'Durazno', 'Albaricoque', 'Crema lino'],
    text: 'Entrega creativa'
  },
  bloqueo_emocional: { 
    colors: ['#334155', '#64748b', '#cbd5e1', '#f8fafc'], 
    names: ['Pizarra', 'Gris mineral', 'Nube', 'Piedra pómez'],
    text: 'Liberación pausada'
  },
  cansancio_mental: { 
    colors: ['#047857', '#34d399', '#a7f3d0', '#f0fdf4'], 
    names: ['Esmeralda', 'Menta fresca', 'Albahaca', 'Salvia'],
    text: 'Reconexión vital'
  },
  confusion_emocional: { 
    colors: ['#7c3aed', '#c084fc', '#ebd5ff', '#faf5ff'], 
    names: ['Púrpura', 'Lila', 'Bruma mágica', 'Alba'],
    text: 'Claridad intuitiva'
  }
};

// A collection of warm closure quotes
const CLOSURE_QUOTES = [
  "Lo importante no fue cómo quedó, sino lo que pudiste expresar.",
  "Hoy diste un paso valeroso para escuchar y abrazar lo que llevas dentro.",
  "Tu emoción no necesitaba verse perfecta bajo un criterio estético; solo necesitaba salir y respirar.",
  "El arte es el puente que permite a tu alma hablar cuando las palabras no alcanzan.",
  "Cada trazo es un suspiro del alma que encuentra su lugar seguro en el papel.",
  "Permitirse sentir tristeza, ira o confusión es el primer paso para transformarlas en sabiduría.",
  "Tu creatividad es una fuente inagotable de sanación y restauración interna.",
  "No creamos para decorar el mundo, sino para habitar pacíficamente nuestro propio territorio interior."
];

export interface SOSEmocionalExercise {
  id: string;
  nombre: string;
  cuandoUsarlo: string;
  materialesMinimos: string;
  pasosRapidos: string[];
  fraseCierre: string;
  duracion: string;
  type: 'colorear' | 'enojo' | 'calma' | 'descarga';
  bgColorClass: string;
  textColorClass: string;
  borderColorClass: string;
  hoverColorClass: string;
}

export const SOS_EMOCIONAL_EXERCISES: SOSEmocionalExercise[] = [
  {
    id: 'soseme_ansiedad',
    nombre: 'La Burbuja de Aire',
    cuandoUsarlo: 'Cuando sientes inquietud, opresión en el pecho, corazón acelerado o pensamientos que no se detienen.',
    materialesMinimos: 'Ninguno (solo tu respiración y tu cuerpo de forma natural).',
    pasosRapidos: [
      'Siéntate de forma cómoda, con la espalda derecha y relaja completamente los hombros.',
      'Sincroniza tu respiración con la burbuja animada: inhala suavemente mientras ésta se expande.',
      'Mantén el aire de forma breve mientras la burbuja interactiva permanece dilatada.',
      'Exhala de forma pausada por la boca mientras la burbuja se contrae para soltar el aire acumulado.',
      'Si lo deseas, realiza trazos fluidos en el lienzo de dibujo simultáneo para acompañar tu respiración.'
    ],
    fraseCierre: '“Este aire que entra me ancla al presente; aquí y ahora estoy a salvo.”',
    duracion: '3 min',
    type: 'colorear',
    bgColorClass: 'bg-emerald-50/70 border-emerald-200 hover:bg-emerald-100/50',
    textColorClass: 'text-emerald-800',
    borderColorClass: 'border-emerald-200',
    hoverColorClass: 'hover:border-emerald-300'
  },
  {
    id: 'soseme_enojo',
    nombre: 'El Garabato de Presión (Volcán Digital)',
    cuandoUsarlo: 'Cuando sientes mucho enojo, calor corporal interno de molestia, mandíbula rígida o impulsividad encendida.',
    materialesMinimos: 'Teclado y pantalla en este dispositivo (puedes acompañar con papel físico).',
    pasosRapidos: [
      'Toma aire hondo reteniendo unos instantes el aire en tus pulmones para calibrar tu musculatura.',
      'Escribe en el cuadro de texto interactivo de la derecha todas tus molestias, palabras impulsivas o rabias sin censura.',
      'Siente la descarga directa en tus dedos y no te preocupes por la estructura de tus pensamientos.',
      'Oprime el botón grande de detonación para que tu enojo se transforme simbólicamente en polvo de desierto.',
      'Al terminar el ritual de enfriamiento, sople suavemente y sacuda las palmas de tus manos al aire.'
    ],
    fraseCierre: '“Suelto la agitación de mis músculos; recupero mi propia paz interior.”',
    duracion: '4 min',
    type: 'enojo',
    bgColorClass: 'bg-rose-50/70 border-rose-200 hover:bg-rose-100/50',
    textColorClass: 'text-rose-800',
    borderColorClass: 'border-rose-200',
    hoverColorClass: 'hover:border-rose-300'
  },
  {
    id: 'soseme_estres',
    nombre: 'Escáner del Nudo Corporal',
    cuandoUsarlo: 'Cuando sientes una alta tensión laboral, contracturas físicas, apuro constante o dolor en las sienes.',
    materialesMinimos: 'Ninguno (actividad física de contracción consciente inmediata).',
    pasosRapidos: [
      'Cierra los ojos un momento y enfoca toda tu atención en ubicar físicamente el nudo tenso en tu cuerpo.',
      'Inhala hondo y realiza una contracción forzada y tensa de esos músculos tensos por 3 segundos.',
      'Disfruta de la rigidez intencionada y de la posterior liberación inmediata corporal.',
      'Exhala de golpe por la boca bajando los hombros y permitiendo que la gravedad afloje tus músculos.',
      'Visualiza que el cansancio drena hacia la tierra cada vez que sostienes ciclos de calma con la burbuja interactiva.'
    ],
    fraseCierre: '“No necesito solucionarlo todo en este instante; me doy permiso de pausar.”',
    duracion: '3 min',
    type: 'colorear',
    bgColorClass: 'bg-amber-50/70 border-amber-200 hover:bg-amber-100/50',
    textColorClass: 'text-amber-800',
    borderColorClass: 'border-amber-200',
    hoverColorClass: 'hover:border-rose-300'
  },
  {
    id: 'soseme_bloqueo',
    nombre: 'La Huella del Trazo Libre',
    cuandoUsarlo: 'Cuando sientes anestesia, desconexión de tus sentimientos, desgane sordo o imposibilidad de expresarte.',
    materialesMinimos: 'Tu dispositivo electrónico de dibujo interactivo o lápices analógicos.',
    pasosRapidos: [
      'Toma tres respiraciones profundas manteniendo tus hombros relajados y ojos sutilmente pausados.',
      'Escribe en el cuadro interactivo de la derecha lo que no te atreves a decir en voz alta, sin orden lógico.',
      'Pulsa el botón de disolución con compasión para transmutar tu tensión en un estado reconciliado.',
      'Acaricia el centro de tu pecho con la palma de tu mano en círculos tibios y lentos.',
      'Deja que tu cuerpo se ablande despacio sin exigirle reaccionar de ninguna manera prefabricada.'
    ],
    fraseCierre: '“Paso a paso, mi corazón vuelve a ablandarse y a conectar con la vida.”',
    duracion: '5 min',
    type: 'descarga',
    bgColorClass: 'bg-purple-50/70 border-purple-200 hover:bg-purple-100/50',
    textColorClass: 'text-purple-800',
    borderColorClass: 'border-purple-200',
    hoverColorClass: 'hover:border-purple-300'
  },
  {
    id: 'soseme_cansancio',
    nombre: 'Círculo de Concentración Unificada',
    cuandoUsarlo: 'Cuando sufres de saturación de decisiones, desgano neurológico profundo o niebla de concentración intelectual.',
    materialesMinimos: 'Ninguno (uso del lienzo con trazo infinito).',
    pasosRapidos: [
      'Enfoca tu mirada fija en cualquier objeto inerte o color a tu alrededor por unos segundos.',
      'Usa el lienzo táctil de la derecha para trazar un espiral continuo que avance de la periferia al centro.',
      'Sostén el movimiento a velocidad muy baja, sin despegar el dedo y rítmicamente estable.',
      'Si tu mente se distrae con pensamientos de urgencia, regresa suavemente tu atención a la punta del trazo.',
      'Termina cerrando tus párpados por un minuto completo disfrutando de la recuperación sensorial silenciosa.'
    ],
    fraseCierre: '“Silencio el ruido del mundo; recargo mi mente con un instante de pura atención.”',
    duracion: '5 min',
    type: 'calma',
    bgColorClass: 'bg-sky-50/70 border-sky-200 hover:bg-sky-100/50',
    textColorClass: 'text-sky-850',
    borderColorClass: 'border-sky-200',
    hoverColorClass: 'hover:border-sky-300'
  }
];

export default function App() {
  // State variables for routing, history, and install banner
  const [activeTab, setActiveTab] = useState<'welcome' | 'explore' | 'sos' | 'diary' | 'family'>('welcome');
  const [journalHistory, setJournalHistory] = useState<JournalEntry[]>([]);
  const [showInstallGuide, setShowInstallGuide] = useState<boolean>(true);
  const [selectedDevice, setSelectedDevice] = useState<'none' | 'ios' | 'android'>('none');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt as any);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt as any);
    };
  }, []);

  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
        setDeferredPrompt(null);
      });
    } else {
      // If native PWA browser prompt is not supported on this client (e.g. mobile Safari/iOS),
      // we auto-detect OS and present user instructions.
      if (selectedDevice === 'none') {
        const ua = navigator.userAgent.toLowerCase();
        if (/iphone|ipad|ipod/.test(ua)) {
          setSelectedDevice('ios');
        } else {
          setSelectedDevice('android');
        }
      } else {
        setSelectedDevice('none');
      }
    }
  };
  
  // State for active exercise flow
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionItem | null>(null);
  const [activeExercise, setActiveExercise] = useState<CreativeExercise | null>(null);
  const [stepIndex, setStepIndex] = useState<number>(0);
  
  // Inputs during exercise
  const [drawingData, setDrawingData] = useState<string>('');
  const [intensityBefore, setIntensityBefore] = useState<number>(5);
  const [intensityAfter, setIntensityAfter] = useState<number>(5);
  const [personalNote, setPersonalNote] = useState<string>('');
  
  // SOS Interactions state
  const [activeSOSTask, setActiveSOSTask] = useState<SOSActivity | null>(null);
  const [activeSOSEmocional, setActiveSOSEmocional] = useState<SOSEmocionalExercise | null>(null);
  const [angerInput, setAngerInput] = useState<string>('');
  const [volcanoExploded, setVolcanoExploded] = useState<boolean>(false);
  const [breathingText, setBreathingText] = useState<string>('Inhala...');
  const [breathingCounter, setBreathingCounter] = useState<number>(0);

  // Completion splash state
  const [showCompletionSplash, setShowCompletionSplash] = useState<boolean>(false);
  const [activeQuote, setActiveQuote] = useState<string>('');
  const [justCompletedEntry, setJustCompletedEntry] = useState<JournalEntry | null>(null);

  // New filters and interactive guides
  const [energyFilter, setEnergyFilter] = useState<string>('all');
  const [durationFilter, setDurationFilter] = useState<string>('all');

  // Search and filter for the emotional diary
  const [diarySearchQuery, setDiarySearchQuery] = useState<string>('');
  const [diaryEmotionFilter, setDiaryEmotionFilter] = useState<string>('all');

  // Interactive inline popups for deleting (replaces unsafe window.confirm inside iframes)
  const [entryToDelete, setEntryToDelete] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<boolean>(false);
  const [showClearHistoryConfirm, setShowClearHistoryConfirm] = useState<boolean>(false);

  // SOS state transitions (avoids window.alert inside iframes)
  const [dischargeNotes, setDischargeNotes] = useState<string>('');
  const [showSOSDischargeBanner, setShowSOSDischargeBanner] = useState<boolean>(false);

  // Local storage synchronization
  useEffect(() => {
    const cached = localStorage.getItem('arte_terapia_journal');
    if (cached) {
      try {
        setJournalHistory(JSON.parse(cached));
      } catch (e) {
        console.error("Error parsing local journal storage", e);
      }
    }
  }, []);

  const saveJournalEntry = (entry: JournalEntry) => {
    const updated = [entry, ...journalHistory];
    setJournalHistory(updated);
    localStorage.setItem('arte_terapia_journal', JSON.stringify(updated));
  };

  // Manual entry form state
  const [showManualForm, setShowManualForm] = useState<boolean>(false);
  const [manualDate, setManualDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [manualEmotionId, setManualEmotionId] = useState<string>('ansiedad');
  const [manualExerciseName, setManualExerciseName] = useState<string>('');
  const [manualIntensityBefore, setManualIntensityBefore] = useState<number>(5);
  const [manualIntensityAfter, setManualIntensityAfter] = useState<number>(5);
  const [manualPersonalNote, setManualPersonalNote] = useState<string>('');
  const [manualFormError, setManualFormError] = useState<string>('');

  const handleSaveManualEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualExerciseName.trim()) {
      setManualFormError('Por favor, indica el nombre del ejercicio o actividad realizada.');
      return;
    }
    setManualFormError('');

    const selectedEmoItem = EMOTIONS.find(emo => emo.id === manualEmotionId);
    const emotionName = selectedEmoItem ? selectedEmoItem.name : 'Ansiedad';

    const newEntry: JournalEntry = {
      id: `entry_manual_${Date.now()}`,
      emotionId: manualEmotionId,
      emotionName,
      exerciseName: manualExerciseName,
      intensityBefore: manualIntensityBefore,
      intensityAfter: manualIntensityAfter,
      note: manualPersonalNote || 'Sin notas adicionales.',
      date: new Date(manualDate + 'T12:00:00').toISOString()
    };

    saveJournalEntry(newEntry);

    // Reset fields & collapse
    setManualExerciseName('');
    setManualPersonalNote('');
    setManualIntensityBefore(5);
    setManualIntensityAfter(5);
    setShowManualForm(false);
  };

  const promptDeleteEntry = (id: string) => {
    setEntryToDelete(id);
    setShowDeleteConfirm(true);
  };

  const executeDeleteEntry = () => {
    if (entryToDelete) {
      const updated = journalHistory.filter(item => item.id !== entryToDelete);
      setJournalHistory(updated);
      localStorage.setItem('arte_terapia_journal', JSON.stringify(updated));
      setEntryToDelete(null);
      setShowDeleteConfirm(false);
    }
  };

  const executeClearHistory = () => {
    setJournalHistory([]);
    localStorage.removeItem('arte_terapia_journal');
    setShowClearHistoryConfirm(false);
  };

  // Helper to fetch matching icon component
  const getEmotionIcon = (iconName: string, className: string = "w-5 h-5") => {
    switch (iconName) {
      case 'Wind': return <Wind className={className} />;
      case 'CloudRain': return <CloudRain className={className} />;
      case 'Flame': return <Flame className={className} />;
      case 'ShieldAlert': return <ShieldAlert className={className} />;
      case 'Gauge': return <Gauge className={className} />;
      case 'HeartHandshake': return <HeartHandshake className={className} />;
      case 'Frown': return <Frown className={className} />;
      case 'Lock': return <Lock className={className} />;
      case 'BatteryLow': return <BatteryLow className={className} />;
      case 'HelpCircle': return <HelpCircle className={className} />;
      default: return <Smile className={className} />;
    }
  };

  // Guided breathing state logic (SOS)
  useEffect(() => {
    if ((activeSOSTask && activeSOSTask.type === 'colorear') || (activeSOSEmocional && activeSOSEmocional.type === 'colorear')) {
      const interval = setInterval(() => {
        setBreathingCounter((prev) => {
          const next = (prev + 1) % 8;
          if (next === 0) setBreathingText('Inhala calma...');
          else if (next === 4) setBreathingText('Exhala tensión...');
          return next;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [activeSOSTask, activeSOSEmocional]);

  // Initiation of an exercise
  const startExercise = (exercise: CreativeExercise) => {
    setActiveExercise(exercise);
    setStepIndex(0);
    setDrawingData('');
    setIntensityBefore(5);
    setIntensityAfter(3);
    setPersonalNote('');
  };

  // Handle completion of steps
  const handleFinishExercise = () => {
    if (!activeExercise || !selectedEmotion) return;

    const newEntry: JournalEntry = {
      id: `entry_${Date.now()}`,
      emotionId: selectedEmotion.id,
      emotionName: selectedEmotion.name,
      exerciseName: activeExercise.name,
      intensityBefore,
      intensityAfter,
      note: personalNote || 'Completado sin notas adicionales.',
      drawingDataUrl: drawingData || undefined,
      date: new Date().toISOString()
    };

    saveJournalEntry(newEntry);
    setJustCompletedEntry(newEntry);
    
    // Select a random closure quote
    const randomIndex = Math.floor(Math.random() * CLOSURE_QUOTES.length);
    setActiveQuote(CLOSURE_QUOTES[randomIndex]);
    
    // Trigger celebration splash
    setShowCompletionSplash(true);
    
    // Clear exercise state
    setActiveExercise(null);
    setStepIndex(0);
  };

  const handleBackToEmotions = () => {
    setActiveExercise(null);
    setSelectedEmotion(null);
    setStepIndex(0);
  };

  const handleDetonateVolcano = () => {
    if (!angerInput.trim()) return;
    setVolcanoExploded(true);
    setTimeout(() => {
      setAngerInput('');
      setVolcanoExploded(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#fcfbfa] text-stone-800 flex flex-col justify-between font-sans antialiased pb-20 md:pb-6 selection:bg-amber-100 selection:text-amber-900">
      
      {/* Top Professional Disclaimer Banner */}
      <div className="bg-stone-100 border-b border-stone-200 py-2.5 px-4 text-center text-xs text-stone-600 font-sans tracking-wide">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 bg-[#efece6] px-1.5 py-0.5 rounded text-[10px] font-bold text-stone-700 uppercase tracking-wider">Apoyo y Autocuidado</span>
          <span>Esta herramienta digital es un recurso complementario de bienestar emocional y expresión artística. <strong>No reemplaza la atención psicológica profesional.</strong></span>
        </div>
      </div>

      {/* PWA Phone Install Guide Banner */}
      {showInstallGuide && (
        <div className="bg-gradient-to-r from-teal-50 via-amber-50/50 to-teal-50 border-b border-stone-200/80 px-4 py-4 md:py-5 relative text-center shadow-xs">
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-3">
            <button 
              onClick={() => { setShowInstallGuide(false); setSelectedDevice('none'); }}
              className="absolute top-2 right-2 md:top-3 md:right-3 p-1.5 hover:bg-stone-200/50 rounded-lg text-stone-400 hover:text-stone-700 transition cursor-pointer"
              title="Ocultar banner"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center gap-1.5 text-center px-4">
              <img
                src="/src/assets/images/gratitude_heart_icon_1780622333790.png"
                alt="Arte Terapia Icono de Descarga"
                referrerPolicy="no-referrer"
                className="w-16 h-16 object-cover rounded-2xl border border-stone-200/90 shadow-md mb-1 hover:scale-105 transition duration-300"
              />
              <span className="text-[10px] font-bold text-amber-700 tracking-widest uppercase bg-amber-50 border border-amber-200 px-20 py-0.5 rounded-full mt-1.5 leading-none">
                App Oficial para PC y Celulares
              </span>
              <h4 className="text-base md:text-lg font-bold text-stone-900 font-serif leading-tight mt-1">
                ¡Arte Terapia desde tu celular con App directa!
              </h4>
              <p className="text-xs text-stone-600 font-sans max-w-xl leading-normal">
                Instala este portal interactivo de autocuidado directamente en tu teléfono o tableta. Accede al instante con mayor comodidad y disfruta de un espacio de expresión creativo a pantalla completa.
              </p>
            </div>
            
            {/* Call to action "📱INSTALAR APP" Button and manual guide shortcuts */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md justify-center px-4 mt-2">
              <button 
                id="btn-main-pwa-install"
                onClick={handleInstallClick}
                className="w-full sm:w-auto px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white font-sans font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <span>📱INSTALAR APP</span>
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button 
                  id="btn-install-ios"
                  onClick={() => setSelectedDevice(selectedDevice === 'ios' ? 'none' : 'ios')}
                  className={`flex-1 text-center px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1 cursor-pointer ${
                    selectedDevice === 'ios' 
                      ? 'bg-amber-100 text-amber-950 border border-amber-300 shadow-3xs' 
                      : 'bg-white hover:bg-stone-50 text-stone-600 border border-stone-200'
                  }`}
                >
                  <span>Manual iPhone</span>
                </button>
                
                <button 
                  id="btn-install-android"
                  onClick={() => setSelectedDevice(selectedDevice === 'android' ? 'none' : 'android')}
                  className={`flex-1 text-center px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1 cursor-pointer ${
                    selectedDevice === 'android' 
                      ? 'bg-amber-100 text-amber-950 border border-amber-300 shadow-3xs' 
                      : 'bg-white hover:bg-stone-50 text-stone-600 border border-stone-200'
                  }`}
                >
                  <span>Manual Android</span>
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible Device instructions */}
          {selectedDevice !== 'none' && (
            <div className="max-w-xl mx-auto mt-4 p-4 bg-white rounded-2xl border border-stone-250/60 text-xs text-stone-700 text-left space-y-3 shadow-md animate-fade-in relative z-20">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                <span className="font-bold font-serif text-stone-900 flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5 text-teal-700 font-semibold" />
                  Instalar en {selectedDevice === 'ios' ? 'iPhone / Apple iPad (Safari)' : 'Celular Android / Tabletas (Chrome)'}
                </span>
                <button onClick={() => setSelectedDevice('none')} className="text-stone-400 hover:text-stone-600 cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {selectedDevice === 'ios' ? (
                <ol className="list-decimal pl-5 space-y-2 leading-relaxed font-sans text-stone-600">
                  <li>Abre esta página web en el navegador <strong>Safari</strong> de tu iPhone.</li>
                  <li>Pulsa el botón de <strong>Compartir</strong> (el icono de la caja con una flecha hacia arriba <span className="inline-block bg-stone-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-stone-700">↑</span>) en el menú de Safari.</li>
                  <li>Desplázate hacia abajo y pulsa en <strong>“Añadir a pantalla de inicio”</strong>.</li>
                  <li>Asígnale un título elegante como <strong>“Arte Terapia”</strong> y pulsa <strong>Añadir</strong>. ¡Listo!</li>
                </ol>
              ) : (
                <ol className="list-decimal pl-5 space-y-2 leading-relaxed font-sans text-stone-600">
                  <li>Abre este portal en tu navegador de Android (preferentemente <strong>Google Chrome</strong>).</li>
                  <li>Pulsa los **tres puntos de opciones** (<span className="inline-block bg-stone-100 px-1.5 py-0.5 rounded text-[10px] font-bold text-stone-700">⋮</span>) en tu esquina superior derecha.</li>
                  <li>Selecciona la opción <strong>“Instalar aplicación”</strong> o <strong>“Añadir a pantalla de inicio”</strong>.</li>
                  <li>Acepta la confirmación en pantalla y se agregará inmediatamente a tu teléfono.</li>
                </ol>
              )}
              <div className="bg-teal-50/70 border border-teal-100 p-3 rounded-xl text-[11px] text-teal-900 leading-normal font-sans">
                💡 <strong>Ventaja inmersiva:</strong> Una vez instalada, la app se ejecuta de forma independiente, libre de barras de búsqueda y controles de pestañas, brindándote un espacio sagrado de calma libre de distractores.
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Header / Navigation */}
      <header className="bg-white border-b border-stone-100 shadow-xs sticky top-0 z-40 transition-all">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* App Logo and Companion Badge */}
          <div className="flex flex-col items-center sm:items-start cursor-pointer group" onClick={() => { setActiveTab('welcome'); handleBackToEmotions(); }}>
            <div className="flex items-center gap-2.5">
              <img
                src="/src/assets/images/gratitude_heart_icon_1780622333790.png"
                alt="Logo Arte Terapia Emocional"
                referrerPolicy="no-referrer"
                className="w-9 h-9 object-cover rounded-full border border-stone-250 shadow-xs group-hover:scale-105 transition duration-300"
              />
              <h1 className="text-xl font-bold font-serif tracking-tight text-stone-900 group-hover:text-teal-800 transition duration-300">Arte Terapia Emocional</h1>
            </div>
            <p className="text-[10px] text-stone-500 font-medium tracking-wider uppercase mt-1">
              Guía Digital de Autocuidado · <span className="text-amber-600 font-semibold">150 Técnicas</span>
            </p>
          </div>

          {/* Nav Links for Larger Screens */}
          <nav className="flex items-center gap-1 bg-stone-50 p-1 rounded-xl border border-stone-200/60 text-sm">
            <button 
              id="nav-tab-explore"
              onClick={() => { setActiveTab('explore'); handleBackToEmotions(); }}
              className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 font-medium transition cursor-pointer ${
                activeTab === 'explore' || activeTab === 'welcome' && selectedEmotion === null
                  ? 'bg-white text-stone-900 shadow-xs font-semibold border-stone-100' 
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/50'
              }`}
            >
              <Palette className="w-4 h-4" />
              <span>Ejercicios</span>
            </button>
            
            <button 
              id="nav-tab-sos"
              onClick={() => { setActiveTab('sos'); setActiveSOSTask(null); setActiveSOSEmocional(null); }}
              className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 font-medium transition cursor-pointer ${
                activeTab === 'sos'
                  ? 'bg-rose-500 text-white shadow-xs font-semibold' 
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/50'
              }`}
            >
              <Activity className="w-4 h-4 text-rose-500 group-hover:text-stone-950" />
              <span>SOS Emocional</span>
            </button>

            <button 
              id="nav-tab-diary"
              onClick={() => setActiveTab('diary')}
              className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 font-medium transition cursor-pointer ${
                activeTab === 'diary'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold' 
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/50'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Mi registro emocional</span>
              {journalHistory.length > 0 && (
                <span className="ml-1 bg-stone-200 text-stone-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                  {journalHistory.length}
                </span>
              )}
            </button>

            <button 
              id="nav-tab-family"
              onClick={() => setActiveTab('family')}
              className={`px-3.5 py-1.5 rounded-lg flex items-center gap-2 font-medium transition cursor-pointer ${
                activeTab === 'family'
                  ? 'bg-white text-stone-900 shadow-xs font-semibold' 
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/50'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Familia & Aula</span>
            </button>
          </nav>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-4 md:px-6 py-6 md:py-10">

        {/* 1. SCREEN: WELCOME / LANDING */}
        {activeTab === 'welcome' && !selectedEmotion && (
          <div className="flex flex-col items-center justify-center text-center space-y-8 py-4 max-w-3xl mx-auto my-4 transition">
            
            {/* Animated splash symbol */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <div className="absolute inset-0 bg-teal-100 rounded-full blur-xl opacity-60 animate-pulse" />
              <div className="absolute inset-2 bg-amber-100 rounded-full blur-md opacity-75" />
              <img
                src="/src/assets/images/gratitude_heart_icon_1780622333790.png"
                alt="Arte Terapia"
                referrerPolicy="no-referrer"
                className="relative w-18 h-18 rounded-3xl bg-white shadow-lg border border-stone-200/80 object-cover hover:scale-105 transition duration-300"
              />
              <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-amber-500 animate-bounce" />
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-stone-900 leading-[1.15]">
                Cuando las palabras no alcanzan, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-stone-850 to-amber-700 font-serif italic">
                  el arte puede ayudarte
                </span> a expresar lo que llevas dentro.
              </h2>
              <p className="text-base md:text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
                Elige cómo te sientes hoy y recibe una actividad creativa guiada. Te acompañamos paso a paso a liberar cargas y reconectar con tu paz.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 w-full sm:w-auto">
              <button
                id="btn-start-main"
                onClick={() => setActiveTab('explore')}
                className="w-full sm:w-auto px-8 py-4 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-md font-semibold tracking-wide shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>Comenzar mi ejercicio</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </button>

              <div className="flex flex-col space-y-1">
                <p className="text-xs text-stone-500 max-w-md mx-auto italic">
                  “No necesitas saber dibujar. Esto no se trata de hacer arte bonito, sino de expresar libremente lo que sientes.”
                </p>
              </div>
            </div>

            {/* Quick stats / Features overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-stone-200/60 w-full mt-8 text-left">
              <div className="flex items-start gap-3 p-4 bg-stone-50 rounded-2xl border border-stone-100">
                <Heart className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-stone-900">Autocuidado sin Presión</h4>
                  <p className="text-xs text-stone-500 mt-1">Ejercicios enfocados en el bienestar emocional interior, no en la estética del resultado final.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-stone-50 rounded-2xl border border-stone-100">
                <Activity className="w-5 h-5 text-rose-500 shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <h4 className="text-sm font-semibold text-stone-900">SOS Respiro Inmediato</h4>
                  <p className="text-xs text-stone-500 mt-1">Dinámicas interactivas rápidas de 3 a 5 minutos para calmar crisis, enojos o bloqueos.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-stone-50 rounded-2xl border border-stone-100">
                <BookOpen className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-stone-900">Pedagogía Sensible</h4>
                  <p className="text-xs text-stone-500 mt-1">Guías sencillas sin tecnicismos complejos para el hogar, la escuela y la consulta.</p>
                </div>
              </div>
            </div>

            {/* Book companion info */}
            <div className="mt-6 flex items-center justify-center gap-3 bg-[#f5f2eb]/70 border border-amber-100/70 p-4 rounded-xl text-stone-600 text-xs text-center max-w-lg mx-auto shadow-2xs">
              <Bookmark className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Este portal es un recurso oficial interactivo para lectores del manual <strong>“150 Técnicas de Arte Terapia”</strong>.</span>
            </div>

          </div>
        )}

        {/* 2. SCREEN: EMOTION SELECTOR */}
        {activeTab === 'explore' && !selectedEmotion && (
          <div className="space-y-8 transition animate-fade-in">
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <span className="text-xs font-bold text-teal-850 tracking-wider bg-teal-50 px-3 py-1.5 rounded-full uppercase">Sintonizar tu interior</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 leading-tight">¿Qué emoción late en ti hoy?</h2>
              <p className="text-xs md:text-sm text-stone-500 leading-relaxed font-sans">
                Tómate un par de segundos de calma. Cierra tus ojos, respira hondo y busca la palabra o sensación física que mejor describa lo que estás cargando hoy. El arte te ayudará a expresarlo.
              </p>
            </div>
 
            {/* Grid of Emotions (Visual Card plates with customized Recommended Palettes) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EMOTIONS.map((emotion) => {
                const palette = EMOTION_PALETTES[emotion.id];
                return (
                  <button
                    key={emotion.id}
                    id={`emotion-btn-${emotion.id}`}
                    onClick={() => setSelectedEmotion(emotion)}
                    className={`w-full text-left p-6 rounded-2.5xl border transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg active:translate-y-0 cursor-pointer flex flex-col justify-between ${emotion.colorClass} ${emotion.hoverClass} shadow-3xs border-stone-200/85 group`}
                  >
                    <div className="flex gap-4 items-start w-full">
                      {/* Emotion Icon inside stylized container */}
                      <div className="shrink-0 w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-stone-850 shadow-3xs border border-stone-150 group-hover:scale-105 group-hover:rotate-1 transition-all duration-300">
                        {getEmotionIcon(emotion.iconName, "w-6 h-6 text-stone-700 stroke-[1.75]")}
                      </div>
                      
                      <div className="space-y-1.5 flex-grow">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-bold text-stone-900 font-serif tracking-tight group-hover:text-teal-900">{emotion.name}</h3>
                          <div className="w-7 h-7 rounded-full bg-white/75 flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                            <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-all duration-300" />
                          </div>
                        </div>
                        <p className="text-xs text-stone-600 leading-relaxed font-sans font-normal">{emotion.description}</p>
                      </div>
                    </div>

                    {/* Highly Professional Artistic Palette rings & Guiding theme badge */}
                    {palette && (
                      <div className="w-full pt-4 border-t border-stone-200/50 mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 font-sans">
                            Paleta sugerida:
                          </span>
                          <div className="flex items-center gap-1 ml-1">
                            {palette.colors.map((colorHex, cIdx) => (
                              <span 
                                key={cIdx} 
                                className="w-4 h-4 rounded-full border border-stone-300/40 shadow-4xs inline-block transform transition group-hover:scale-110 duration-300" 
                                style={{ backgroundColor: colorHex }} 
                                title={palette.names[cIdx]}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-[10px] font-semibold text-teal-800 tracking-wide font-sans bg-white/60 px-2 py-0.5 rounded-md border border-stone-150">
                          🎯 {palette.text}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quick navigation alternative to SOS */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#fdf5f5] border border-rose-100 rounded-2xl p-5 mt-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-600 shrink-0">
                  <AlertCircle className="w-5 h-5 text-rose-500" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-semibold text-rose-950">¿Sientes agobio extremo o ansiedad ahora mismo?</h4>
                  <p className="text-xs text-rose-700">En vez de un ejercicio estructurado largo, te recomendamos probar nuestro Botiquín SOS.</p>
                </div>
              </div>
              <button
                id="btn-goto-sos-from-selector"
                onClick={() => { setActiveTab('sos'); setActiveSOSTask(null); setActiveSOSEmocional(null); }}
                className="w-full sm:w-auto px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xs rounded-xl shadow-sm hover:shadow-md transition cursor-pointer"
              >
                Abrir SOS Emocional
              </button>
            </div>
          </div>
        )}

        {/* 3. SCREEN: EXERCISE RECOMENDER (AFTER EMOTION SELECTED, BEFORE EXERCISE ACTIVE) */}
        {activeTab === 'explore' && selectedEmotion && !activeExercise && (
          <div className="space-y-8 transition animate-fade-in">
            
            {/* Header with quick back to emotions */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-200 pb-5">
              <div className="flex items-center gap-2">
                <button
                  id="btn-back-to-emotions"
                  onClick={handleBackToEmotions}
                  className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-500 hover:text-stone-800 transition cursor-pointer"
                  title="Volver"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Plan de apoyo</span>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-stone-900 block">Ejercicios para: </h2>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-sm font-bold rounded-full bg-stone-100 border border-stone-200 text-stone-800">
                      {getEmotionIcon(selectedEmotion.iconName, "w-4 h-4")}
                      <span>{selectedEmotion.name}</span>
                    </span>
                  </div>
                </div>
              </div>
              
              <p className="text-xs text-stone-500 max-w-sm text-left sm:text-right">
                A continuación encontrarás 3 técnicas diferentes de arte terapia. Elige la que mejor se adapte a tu energía y materiales actuales.
              </p>
            </div>

            {/* Interactive Filtering controls */}
            <div className="bg-[#fbfcfa] border border-stone-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-left shadow-3xs">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block sm:inline">Filtrar por Energía:</span>
                <div className="flex gap-1.5 flex-wrap">
                  {[
                    { value: 'all', label: 'Cualquiera' },
                    { value: 'suave', label: 'Suave 🟢' },
                    { value: 'medio', label: 'Medio 🟡' },
                    { value: 'profundo', label: 'Profundo 🔴' }
                  ].map((btn) => (
                    <button
                      key={btn.value}
                      onClick={() => setEnergyFilter(btn.value)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        energyFilter === btn.value
                          ? 'bg-teal-700 text-white border-teal-700 shadow-3xs'
                          : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-100 cursor-pointer'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block sm:inline">Duración:</span>
                <div className="flex gap-1.5 flex-wrap">
                  {[
                    { value: 'all', label: 'Cualquier tiempo' },
                    { value: 'short', label: 'Cortos (≤15 min)' },
                    { value: 'long', label: 'Largos (>15 min)' }
                  ].map((btn) => (
                    <button
                      key={btn.value}
                      onClick={() => setDurationFilter(btn.value)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                        durationFilter === btn.value
                          ? 'bg-teal-700 text-white border-teal-700 shadow-3xs'
                          : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-100 cursor-pointer'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Exercises Grid */}
            {EXERCISES.filter(ex => {
              if (ex.emotionId !== selectedEmotion.id) return false;
              if (energyFilter !== 'all' && ex.intensity !== energyFilter) return false;
              if (durationFilter === 'short' && ex.estimatedTime > 15) return false;
              if (durationFilter === 'long' && ex.estimatedTime <= 15) return false;
              return true;
            }).length === 0 ? (
              <div className="bg-white border border-stone-200/65 rounded-2.5xl p-10 text-center max-w-md mx-auto space-y-4 shadow-3xs text-left">
                <div className="w-12 h-12 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center mx-auto text-stone-400">
                  <Info className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-center">
                  <h3 className="text-sm font-bold text-stone-850 font-serif">Sin resultados con este filtro</h3>
                  <p className="text-xs text-stone-500 leading-normal">Prueba ampliando tu nivel de energía o quitando los límites de duración.</p>
                </div>
                <div className="text-center pt-1.5">
                  <button 
                    onClick={() => { setEnergyFilter('all'); setDurationFilter('all'); }}
                    className="px-4 py-2 bg-stone-900 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                  >
                    Restaurar filtros
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {EXERCISES.filter(ex => {
                  if (ex.emotionId !== selectedEmotion.id) return false;
                  if (energyFilter !== 'all' && ex.intensity !== energyFilter) return false;
                  if (durationFilter === 'short' && ex.estimatedTime > 15) return false;
                  if (durationFilter === 'long' && ex.estimatedTime <= 15) return false;
                  return true;
                }).map((exercise) => (
                <div 
                  key={exercise.id}
                  className="bg-white border border-stone-200 rounded-2.5xl p-6 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition duration-300"
                >
                  <div className="space-y-4 text-left">
                    {/* Badge and Title */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        exercise.intensity === 'suave' ? 'bg-emerald-50 border border-emerald-200 text-emerald-800' :
                        exercise.intensity === 'medio' ? 'bg-amber-50 border border-amber-200 text-amber-800' :
                        'bg-purple-50 border border-purple-200 text-purple-800'
                      }`}>
                        Intensidad: {exercise.intensity}
                      </span>
                      
                      <div className="flex items-center gap-1 text-stone-500 text-xs font-semibold">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{exercise.estimatedTime} min</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-stone-900 font-serif leading-snug">{exercise.name}</h3>
                    
                    <p className="text-xs text-stone-600 leading-relaxed min-h-[50px]">{exercise.objective}</p>
                    
                    {/* Suggested Materials block */}
                    <div className="bg-stone-50/70 rounded-xl p-3 border border-stone-100 space-y-1.5">
                      <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Materiales Sugeridos:</span>
                      <ul className="flex flex-wrap gap-1 text-[11px] text-stone-600">
                        {exercise.materials.map((m, idx) => (
                          <li key={idx} className="bg-white px-2 py-0.5 rounded-md border border-stone-200/50">
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    id={`btn-start-exercise-${exercise.id}`}
                    onClick={() => startExercise(exercise)}
                    className="w-full py-3 bg-stone-900 hover:bg-teal-800 text-white hover:text-white rounded-xl text-xs font-bold transition shadow-3xs cursor-pointer flex items-center justify-center gap-1.5 group"
                  >
                    <span>Iniciar ejercicio guiado</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
                  </button>
                </div>
              ))}
            </div>
          )}

            {/* Dynamic reminder card */}
            <div className="bg-[#f0f4f8] rounded-2xl p-5 border border-blue-100/70 text-left flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-blue-950">¿Y si no poseo los materiales exactos?</h4>
                <p className="text-xs text-blue-700 leading-relaxed">
                  ¡No te detengas! En la pantalla de actividad incluimos un <strong>Lienzo Digital Interactivo</strong> de dibujo. Puedes usar tus dedos para garabatear y pintar en la pantalla con hermosos colores líquidos de relajación, o simplemente usar cualquier hoja de descarte que tengas en casa.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* 4. SCREEN: GUIDED STEP-BY-STEP EXERCISE */}
        {activeTab === 'explore' && selectedEmotion && activeExercise && (
          <div className="bg-white border border-stone-200 rounded-3xl p-4 md:p-8 space-y-8 shadow-xs text-left transition duration-300">
            
            {/* Exercise Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-100 pb-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="bg-stone-50 border border-stone-200 px-2 py-0.5 rounded-full text-xs font-semibold text-stone-600 flex items-center gap-1">
                    {getEmotionIcon(selectedEmotion.iconName, "w-3.5 h-3.5")}
                    <span>{selectedEmotion.name}</span>
                  </span>
                  <span className="text-stone-300">·</span>
                  <span className="text-xs font-medium text-stone-500">Intensidad: <strong className="text-stone-700 capitalize">{activeExercise.intensity}</strong></span>
                  <span className="text-stone-300">·</span>
                  <span className="text-xs font-medium text-stone-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{activeExercise.estimatedTime} min</span>
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-bold font-serif text-stone-900">{activeExercise.name}</h2>
              </div>
              
              <button
                id="btn-quit-exercise-gui"
                onClick={handleBackToEmotions}
                className="text-xs font-medium text-stone-400 hover:text-stone-600 px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 transition cursor-pointer"
              >
                Salir del ejercicio
              </button>
            </div>

            {/* Structural Horizontal Step indicators */}
            <div className="grid grid-cols-5 gap-2 relative">
              {['Preparación', 'Conexión', 'Actividad', 'Reflexión', 'Cierre'].map((label, idx) => {
                const isActive = idx === stepIndex;
                const isCompleted = idx < stepIndex;
                return (
                  <div key={idx} className="flex flex-col space-y-2">
                    <div className="relative w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                      <div 
                        className={`absolute inset-y-0 left-0 transition-all duration-300 rounded-full ${
                          isActive ? 'w-full bg-teal-600 animate-pulse' :
                          isCompleted ? 'w-full bg-teal-700' : 'w-0'
                        }`} 
                      />
                    </div>
                    <span className={`text-[10px] md:text-xs font-medium transition text-center truncate ${
                      isActive ? 'text-teal-700 font-bold' : isCompleted ? 'text-stone-500' : 'text-stone-300'
                    }`}>
                      {idx + 1}. {label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Steps Contents container */}
            <div className="bg-[#faf9f6] rounded-2xl p-5 md:p-8 border border-stone-200/50 min-h-[300px] flex flex-col justify-between">
              
              <div>
                <div className="flex items-center gap-2 text-teal-800 font-bold text-xs uppercase tracking-wide mb-4">
                  <Sparkle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Paso {stepIndex + 1}: {['Preparación del espacio', 'Sintonizar la emoción', 'Expresión y acción creativa', 'Reflexión sensible', 'Cierre e integración emocional'][stepIndex]}</span>
                </div>

                {/* Individual Steps Components */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold font-serif text-stone-900">
                    {activeExercise.steps[stepIndex]?.title}
                  </h3>
                  
                  <p className="text-sm md:text-base text-stone-700 leading-relaxed whitespace-pre-line">
                    {activeExercise.steps[stepIndex]?.description}
                  </p>

                  {/* Step specific Interactive Elements */}
                  
                  {/* STEP 3: CREATIVE CANVAS AND INTERACTIVITY */}
                  {stepIndex === 2 && (
                    <div className="space-y-6 pt-4 border-t border-stone-200/60 mt-4">
                      
                      <div className="bg-[#f0f9ff]/50 border border-blue-100 rounded-xl p-4 flex gap-3 text-left">
                        <Palette className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                        <div>
                          <h4 className="text-xs font-bold text-blue-950">¿Trabajando en físico o en digital?</h4>
                          <p className="text-[11px] text-blue-700 leading-relaxed">
                            Si tienes papeles y colores cerca, úsalos con total libertad. Si prefieres trabajar de forma digital o improvisar ahora, te proporcionamos este <strong>lienzo artístico interactivo</strong> para pintar con tus dedos.
                          </p>
                        </div>
                      </div>

                      {/* Canvas Component */}
                      <DrawingCanvas 
                        onChange={(dataUrl) => setDrawingData(dataUrl)} 
                        placeholderText="Dibuja tus emociones, colorea líneas, ralla o haz formas suaves aquí..."
                      />
                    </div>
                  )}

                  {/* STEP 4: REFLECTION CONTROLS */}
                  {stepIndex === 3 && (
                    <div className="space-y-6 pt-4 border-t border-stone-200/60 mt-4 max-w-2xl">
                      
                      <p className="text-xs text-stone-500 font-sans italic">
                        Por favor, calibra tu nivel de peso emocional antes y después de interactuar con el lienzo de arte. Esto nos ayudará a documentar tu autotransformación.
                      </p>

                      {/* Intensity Sliders */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Level Before */}
                        <div className="space-y-3 bg-white p-5 rounded-2xl border border-stone-200/60 text-left shadow-2xs transition-all duration-300">
                          <label className="text-xs font-bold text-stone-700 flex justify-between items-center">
                            <span>Saturación INICIAL (antes)</span>
                            <span className="text-sm bg-rose-50 text-rose-700 font-bold px-2.5 py-1 rounded-full">
                              {intensityBefore} / 10
                            </span>
                          </label>
                          <input 
                            type="range" 
                            min="1" 
                            max="10" 
                            value={intensityBefore}
                            onChange={(e) => setIntensityBefore(parseInt(e.target.value))}
                            className="w-full accent-rose-500 cursor-pointer h-2 bg-stone-100 rounded-lg appearance-none"
                            id="slider-intensity-before"
                          />
                          <div className="flex items-center gap-2 bg-rose-50/50 p-2 rounded-xl border border-rose-100/30">
                            <span className="text-2xl animate-pulse">
                              {intensityBefore <= 3 ? "😌" : intensityBefore <= 6 ? "😐" : intensityBefore <= 8 ? "😰" : "🌋"}
                            </span>
                            <span className="text-[11px] font-semibold text-rose-800">
                              {intensityBefore <= 3 ? "Tensión leve / Calma" : intensityBefore <= 6 ? "Traba / Peso moderado" : intensityBefore <= 8 ? "Presión alta / Alerta" : "Abrumo severo / Nudo físico"}
                            </span>
                          </div>
                          <p className="text-[9px] text-stone-400 font-medium">1: Nada abrumado · 10: Tensión extrema</p>
                        </div>

                        {/* Level After */}
                        <div className="space-y-3 bg-white p-5 rounded-2xl border border-stone-200/60 text-left shadow-2xs transition-all duration-300">
                          <label className="text-xs font-bold text-stone-700 flex justify-between items-center">
                            <span>Saturación ACTUAL (después)</span>
                            <span className="text-sm bg-teal-50 text-teal-700 font-bold px-2.5 py-1 rounded-full">
                              {intensityAfter} / 10
                            </span>
                          </label>
                          <input 
                            type="range" 
                            min="1" 
                            max="10" 
                            value={intensityAfter}
                            onChange={(e) => setIntensityAfter(parseInt(e.target.value))}
                            className="w-full accent-teal-600 cursor-pointer h-2 bg-stone-100 rounded-lg appearance-none"
                            id="slider-intensity-after"
                          />
                          <div className="flex items-center gap-2 bg-teal-50/50 p-2 rounded-xl border border-teal-100/30">
                            <span className="text-2xl">
                              {intensityAfter <= 3 ? "😌" : intensityAfter <= 6 ? "😐" : intensityAfter <= 8 ? "😰" : "🌋"}
                            </span>
                            <span className="text-[11px] font-semibold text-teal-800">
                              {intensityAfter <= 3 ? "Alivio y fluidez lograda" : intensityAfter <= 6 ? "Emoción tibia / En proceso" : intensityAfter <= 8 ? "Cierta contención" : "Sigue pesado / Falta descompresión"}
                            </span>
                          </div>
                          <p className="text-[9px] text-stone-400 font-medium">1: Alivio absoluto · 10: Se mantiene igual</p>
                        </div>
                      </div>

                      {/* Reflection Questions Prompts (User Request) */}
                      {activeExercise.reflectionQuestions && activeExercise.reflectionQuestions.length > 0 && (
                        <div className="bg-[#fcfbf9] p-4 rounded-xl border border-stone-200/60 space-y-2 text-left">
                          <span className="text-[10px] font-bold text-teal-800 uppercase tracking-wider block">
                            Preguntas sugeridas de reflexión:
                          </span>
                          <ul className="list-disc pl-5 space-y-1.5 text-xs text-stone-700 font-serif leading-relaxed">
                            {activeExercise.reflectionQuestions.map((q, idx) => (
                              <li key={idx} className="italic text-stone-600">“{q}”</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Reflection Notes Box */}
                      <div className="space-y-2 text-left">
                        <label className="text-xs font-bold text-stone-700 block">
                          Toma notas de tu experiencia (Diario personal):
                        </label>
                        <textarea
                          id="input-personal-reflection-note"
                          placeholder="Escribe lo que setiste al comenzar, qué cambió mientras hacías el ejercicio, qué formas o colores viste, o qué necesitas darte hoy para sentirte un poco mejor..."
                          value={personalNote}
                          onChange={(e) => setPersonalNote(e.target.value)}
                          rows={4}
                          className="w-full bg-white border border-stone-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-teal-700/20 focus:border-teal-700 outline-none transition placeholder-stone-400"
                        />
                      </div>

                    </div>
                  )}

                  {/* Suggestions Tip card */}
                  {activeExercise.steps[stepIndex]?.tip && (
                    <div className="bg-[#faf5eb] border-l-4 border-amber-500 rounded-r-xl p-3.5 mt-4 text-xs text-amber-900 leading-relaxed">
                      <strong>💡 Consejo terapéutico: </strong> {activeExercise.steps[stepIndex]?.tip}
                    </div>
                  )}

                  {/* Closing Message Specific (User Request) */}
                  {stepIndex === 4 && activeExercise.closingMessage && (
                    <div className="bg-teal-50/70 border border-teal-150 p-5 rounded-r-xl border-l-4 border-teal-600 rounded-l-md mt-4 text-xs text-teal-950 leading-relaxed font-serif italic text-left">
                      <span className="text-[10px] uppercase font-bold text-teal-800 tracking-wider font-sans not-italic block mb-1.5">
                        Mensaje final de cierre:
                      </span>
                      “{activeExercise.closingMessage}”
                    </div>
                  )}

                </div>
              </div>

              {/* Navigation buttons inside step contents */}
              <div className="flex items-center justify-between border-t border-stone-200/60 pt-6 mt-8">
                <button
                  id="btn-prev-step"
                  disabled={stepIndex === 0}
                  onClick={() => setStepIndex(stepIndex - 1)}
                  className={`px-4 py-2 text-xs font-bold rounded-lg border transition cursor-pointer flex items-center gap-1.5 ${
                    stepIndex === 0 
                      ? 'border-transparent text-stone-300 pointer-events-none' 
                      : 'border-stone-200 hover:bg-stone-100 text-stone-600'
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Atrás</span>
                </button>

                {stepIndex < 4 ? (
                  <button
                    id="btn-next-step"
                    onClick={() => setStepIndex(stepIndex + 1)}
                    className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-lg transition tracking-wide cursor-pointer flex items-center gap-1"
                  >
                    <span>Siguiente</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    id="btn-finish-exercise-action"
                    onClick={handleFinishExercise}
                    className="px-6 py-3 bg-teal-700 hover:bg-teal-850 text-white font-bold text-xs rounded-xl tracking-wider uppercase shadow-md transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>Guardar y Cerrar Ejercicio</span>
                  </button>
                )}
              </div>

            </div>

          </div>
        )}

        {/* 5. SCREEN: MY DIARY & JOURNAL HISTORY */}
        {activeTab === 'diary' && (
          <div className="space-y-8 animate-fade-in text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-5">
              <div className="space-y-1">
                <h2 className="text-2xl font-serif font-bold text-stone-900">Mi registro emocional</h2>
                <p className="text-sm text-stone-500">
                  Registros de intensidad emocional y notas personales de cada dinámica. Toda la información se almacena localmente de forma privada en tu dispositivo.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  id="btn-open-manual-log"
                  onClick={() => { setShowManualForm(!showManualForm); setManualFormError(''); }}
                  className="px-3 py-1.5 bg-teal-50 text-teal-800 hover:bg-teal-100/90 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border border-teal-200 shadow-3xs"
                >
                  <Plus className="w-3.5 h-3.5 text-teal-700" />
                  <span>{showManualForm ? "Cerrar registro" : "Añadir registro"}</span>
                </button>

                {journalHistory.length > 0 && (
                  <button
                    id="btn-clear-diary-history"
                    onClick={() => setShowClearHistoryConfirm(true)}
                    className="px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100/80 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border border-rose-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Vaciar historial</span>
                  </button>
                )}
              </div>
            </div>

            {/* Formulario de registro emocional manual */}
            {showManualForm && (
              <form onSubmit={handleSaveManualEntry} className="bg-white border border-stone-200/80 rounded-2.5xl p-6 md:p-8 space-y-6 shadow-sm max-w-2xl mx-auto anim-expand text-left">
                <div className="flex justify-between items-center border-b border-stone-150 pb-4">
                  <div>
                    <h3 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
                      <Heart className="w-4.5 h-4.5 text-teal-600" />
                      <span>Nuevo registro de estado corporal/mental</span>
                    </h3>
                    <p className="text-xs text-stone-500">Completa la siguiente plantilla para registrar tu emoción antes y después de cualquier momento de relajación.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setShowManualForm(false); setManualFormError(''); }}
                    className="p-1 px-2.5 text-xs font-semibold text-stone-400 hover:text-stone-700 bg-stone-50 border border-stone-200 rounded-lg cursor-pointer transition flex items-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Ocultar</span>
                  </button>
                </div>

                {manualFormError && (
                  <div className="bg-rose-50 border border-rose-150 p-3.5 rounded-xl text-xs text-rose-800 font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{manualFormError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Fecha */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-stone-400" />
                      <span>Fecha de registro:</span>
                    </label>
                    <input
                      type="date"
                      value={manualDate}
                      onChange={(e) => setManualDate(e.target.value)}
                      className="w-full bg-white border border-stone-250 rounded-xl p-3 text-xs focus:ring-2 focus:ring-teal-700/10 focus:border-teal-700 outline-none transition text-stone-850"
                      required
                    />
                  </div>

                  {/* Emoción elegida */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-stone-400" />
                      <span>Emoción predominante:</span>
                    </label>
                    <select
                      value={manualEmotionId}
                      onChange={(e) => setManualEmotionId(e.target.value)}
                      className="w-full bg-white border border-stone-250 rounded-xl p-3 text-xs focus:ring-2 focus:ring-teal-700/10 focus:border-teal-700 outline-none transition text-stone-850 cursor-pointer font-semibold"
                    >
                      {EMOTIONS.map(emo => (
                        <option key={emo.id} value={emo.id}>
                          {emo.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Nombre del ejercicio */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-stone-400" />
                    <span>Nombre de la técnica, ejercicio o pausa:</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Respiración de calma, Práctica de trazo, Pausa de té o Ejercicio manual de dibujo"
                    value={manualExerciseName}
                    onChange={(e) => setManualExerciseName(e.target.value)}
                    className="w-full bg-white border border-stone-250 rounded-xl p-3 text-xs focus:ring-2 focus:ring-teal-700/10 focus:border-teal-700 outline-none transition text-stone-850"
                    maxLength={100}
                  />
                </div>

                {/* Niveles de intensidad */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                  {/* Intensidad Antes */}
                  <div className="space-y-3 bg-stone-50/50 p-4 rounded-xl border border-stone-200 text-left">
                    <label className="text-xs font-bold text-stone-700 flex justify-between items-center">
                      <span>Intensidad EMOCIONAL antes (1 al 10):</span>
                      <span className="text-xs bg-rose-50 text-rose-750 font-bold px-2 py-0.5 rounded-md">
                        {manualIntensityBefore} / 10
                      </span>
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={manualIntensityBefore}
                      onChange={(e) => setManualIntensityBefore(parseInt(e.target.value))}
                      className="w-full accent-rose-500 cursor-pointer h-1.5 bg-stone-200 rounded-lg appearance-none"
                    />
                    <p className="text-[10px] text-stone-450 italic leading-none">1: Muy tranquilo · 10: Tensión/abrumo extremo</p>
                  </div>

                  {/* Intensidad Después */}
                  <div className="space-y-3 bg-stone-50/50 p-4 rounded-xl border border-stone-200 text-left">
                    <label className="text-xs font-bold text-stone-700 flex justify-between items-center">
                      <span>Intensidad EMOCIONAL después (1 al 10):</span>
                      <span className="text-xs bg-teal-50 text-teal-850 font-bold px-2 py-0.5 rounded-md">
                        {manualIntensityAfter} / 10
                      </span>
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={manualIntensityAfter}
                      onChange={(e) => setManualIntensityAfter(parseInt(e.target.value))}
                      className="w-full accent-teal-600 cursor-pointer h-1.5 bg-stone-200 rounded-lg appearance-none"
                    />
                    <p className="text-[10px] text-stone-450 italic leading-none">1: Alivio/calma total · 10: Se mantiene sin cambios</p>
                  </div>
                </div>

                {/* Nota personal */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-stone-400" />
                    <span>Nota personal o reflexiones:</span>
                  </label>
                  <textarea
                    placeholder="Escribe brevemente cómo te sentiste, qué descubriste o qué reflexiones te dejó esta actividad..."
                    value={manualPersonalNote}
                    onChange={(e) => setManualPersonalNote(e.target.value)}
                    rows={4}
                    className="w-full bg-white border border-stone-250 rounded-xl p-3 text-xs focus:ring-2 focus:ring-teal-700/10 focus:border-teal-700 outline-none transition placeholder-stone-400 text-stone-850"
                  />
                </div>

                {/* Confirm buttons */}
                <div className="flex gap-3 justify-end pt-2 border-t border-stone-150">
                  <button
                    type="button"
                    onClick={() => { setShowManualForm(false); setManualFormError(''); }}
                    className="px-4 py-2.5 bg-stone-100 hover:bg-stone-150 text-stone-700 text-xs font-bold rounded-xl transition cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-3xs"
                  >
                    Guardar registro local
                  </button>
                </div>
              </form>
            )}

            {journalHistory.length === 0 ? (
              <div className="bg-white border border-stone-200 rounded-2.5xl p-10 text-center max-w-sm mx-auto space-y-4 shadow-3xs py-14">
                <div className="w-16 h-16 rounded-full bg-stone-50 border border-stone-100 flex items-center justify-center mx-auto text-stone-300">
                  <Bookmark className="w-7 h-7" />
                </div>
                <div className="space-y-1 text-center">
                  <h3 className="text-base font-bold text-stone-850 font-serif">Aún no hay registros</h3>
                  <p className="text-xs text-stone-500 leading-normal">
                    Los ejercicios que completes paso a paso o los estados emocionales que decidas registrar manualmente se guardarán aquí de manera privada para tu acompañamiento.
                  </p>
                </div>
                <div className="text-center pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                  <button 
                    onClick={() => { setActiveTab('explore'); handleBackToEmotions(); }}
                    className="px-5 py-2.5 bg-stone-900 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition shadow-sm cursor-pointer hover:shadow-md inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Explorar ejercicios</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => { setShowManualForm(true); setManualFormError(''); }}
                    className="px-5 py-2.5 bg-teal-50 text-teal-850 border border-teal-200 hover:bg-teal-100/90 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer hover:shadow-md inline-flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5 text-teal-700" />
                    <span>Añadir manualmente</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-8 w-full">
                
                {/* Statistics Panel */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-[#fbfcfa] border border-stone-200/60 rounded-2xl p-4 text-left shadow-3xs flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                      <Bookmark className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-stone-450 uppercase font-bold block leading-none mb-1">Sesiones</span>
                      <span className="text-lg font-bold text-stone-900 font-serif">{journalHistory.length}</span>
                    </div>
                  </div>

                  <div className="bg-[#fbfcfa] border border-stone-200/60 rounded-2xl p-4 text-left shadow-3xs flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-700">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-stone-450 uppercase font-bold block leading-none mb-1">Alivio Total</span>
                      <span className="text-lg font-bold text-stone-900 font-serif">
                        +{journalHistory.reduce((acc, entry) => acc + Math.max(0, entry.intensityBefore - entry.intensityAfter), 0)} pts
                      </span>
                    </div>
                  </div>

                  <div className="bg-[#fbfcfa] border border-stone-200/60 rounded-2xl p-4 text-left shadow-3xs flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-700">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-stone-450 uppercase font-bold block leading-none mb-1">Foco Común</span>
                      <span className="text-normal font-bold text-stone-950 font-sans truncate block max-w-[150px]">
                        {(() => {
                          const counts: { [key: string]: number } = {};
                          journalHistory.forEach(e => counts[e.emotionName] = (counts[e.emotionName] || 0) + 1);
                          let topName = "Equilibrada";
                          let topCount = 0;
                          for (const k in counts) {
                            if (counts[k] > topCount) {
                              topCount = counts[k];
                              topName = k;
                            }
                          }
                          return topName;
                        })()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Filter and Search Bar */}
                <div className="bg-[#fbfcfa] border border-stone-200/65 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 text-left">
                  {/* Search Input Box */}
                  <div className="relative w-full md:w-80">
                    <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      type="text"
                      placeholder="Buscar palabras en mis notas o dinámicas..."
                      value={diarySearchQuery}
                      onChange={(e) => setDiarySearchQuery(e.target.value)}
                      className="w-full bg-white border border-stone-250 py-2.5 pl-10 pr-4 text-xs font-medium rounded-xl focus:ring-2 focus:ring-teal-700/15 focus:border-teal-700 outline-none transition placeholder-stone-400"
                    />
                  </div>

                  {/* Emotion Filter select */}
                  <div className="flex items-center gap-2 w-full md:w-auto justify-start md:justify-end">
                    <span className="text-[10px] font-bold text-stone-500 uppercase">Filtrar emoción:</span>
                    <select
                      value={diaryEmotionFilter}
                      onChange={(e) => setDiaryEmotionFilter(e.target.value)}
                      className="bg-white border border-stone-250 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 focus:outline-none focus:ring-2 focus:ring-teal-700/15 cursor-pointer"
                    >
                      <option value="all">Ver todas</option>
                      {Array.from(new Set(journalHistory.map(h => h.emotionName))).map(emName => (
                        <option key={emName} value={emName}>{emName}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Entries List filtered */}
                {(() => {
                  const filtered = journalHistory.filter((entry) => {
                    // Search query matches note or exerciseName
                    if (diarySearchQuery) {
                      const q = diarySearchQuery.toLowerCase();
                      const matchNote = entry.note.toLowerCase().includes(q);
                      const matchEx = entry.exerciseName.toLowerCase().includes(q);
                      const matchEm = entry.emotionName.toLowerCase().includes(q);
                      if (!matchNote && !matchEx && !matchEm) return false;
                    }

                    // Emotion filter
                    if (diaryEmotionFilter !== 'all' && entry.emotionName !== diaryEmotionFilter) {
                      return false;
                    }

                    return true;
                  });

                  if (filtered.length === 0) {
                    return (
                      <div className="bg-white border border-stone-200 rounded-2.5xl p-10 text-center max-w-sm mx-auto space-y-2 col-span-full shadow-3xs">
                        <Bookmark className="w-8 h-8 text-stone-300 mx-auto opacity-70" />
                        <h4 className="text-sm font-bold text-stone-800 font-serif">Sin resultados para esta búsqueda</h4>
                        <p className="text-xs text-stone-550 leading-relaxed">Prueba limpiando los filtros o escribiendo otra frase clave.</p>
                        <div className="pt-2">
                          <button
                            onClick={() => { setDiarySearchQuery(''); setDiaryEmotionFilter('all'); }}
                            className="bg-stone-900 text-white text-xs px-3.5 py-1.5 rounded-lg font-bold"
                          >
                            Limpiar filtros
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                      {filtered.map((entry) => (
                        <div 
                          key={entry.id}
                          className="bg-white border border-stone-250 rounded-2xl overflow-hidden flex flex-col justify-between shadow-3xs hover:border-stone-300 transition duration-240"
                        >
                          {/* Entry Header */}
                          <div className="p-5 space-y-4">
                            
                            <div className="flex items-start justify-between gap-3">
                              <div className="space-y-1.5 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="bg-stone-100 border border-stone-200 px-2 py-0.5 rounded-full text-[10px] font-bold text-stone-700 uppercase">
                                    {entry.emotionName}
                                  </span>
                                  <span className="text-stone-300">·</span>
                                  <span className="text-[10px] text-stone-400 flex items-center gap-1 font-mono">
                                    <Calendar className="w-3 h-3" />
                                    <span>{new Date(entry.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                  </span>
                                </div>
                                
                                <h3 className="text-md font-bold text-stone-900 font-serif leading-snug">{entry.exerciseName}</h3>
                              </div>

                              <button
                                onClick={() => promptDeleteEntry(entry.id)}
                                className="p-1.5 rounded-md hover:bg-rose-50 text-stone-400 hover:text-rose-600 transition cursor-pointer"
                                title="Eliminar este registro"
                                id={`delete-entry-${entry.id}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Therapeutic Intensity shift representation */}
                            <div className="bg-stone-50 rounded-xl p-3 border border-stone-100 flex items-center justify-between text-xs font-sans">
                              <div className="text-center">
                                <span className="text-[10px] font-bold text-stone-400 uppercase block leading-none mb-1">Inicial</span>
                                <span className="bg-rose-50 text-rose-700 font-bold px-2 py-0.5 rounded-full text-xs">{entry.intensityBefore} / 10</span>
                              </div>
                              
                              <div className="flex-grow mx-4 relative h-0.5 bg-stone-200">
                                <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-rose-400 to-teal-500 rounded-full" style={{ width: '100%' }} />
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-stone-100 rounded-full border border-stone-300 text-[9px] px-1 font-bold text-stone-500">
                                  -{Math.max(0, entry.intensityBefore - entry.intensityAfter)} pt.
                                </div>
                              </div>

                              <div className="text-center">
                                <span className="text-[10px] font-bold text-stone-400 uppercase block leading-none mb-1">Final</span>
                                <span className="bg-teal-50 text-teal-850 font-bold px-2 py-0.5 rounded-full text-xs">{entry.intensityAfter} / 10</span>
                              </div>
                            </div>

                            {/* Reflection text notes */}
                            <div className="space-y-1.5 text-xs text-stone-600 leading-relaxed font-serif bg-stone-50/40 p-3 rounded-xl border border-stone-100/50">
                              <strong className="text-stone-700 block font-sans text-[10px] uppercase font-bold tracking-wider">Reflexión escrita:</strong>
                              <p className="whitespace-pre-line italic">“{entry.note}”</p>
                            </div>

                          </div>

                          {/* Miniature thumbnail preview of digital drawing if present */}
                          {entry.drawingDataUrl && (
                            <div className="border-t border-stone-100 bg-stone-50/25 p-4 flex flex-col items-center justify-center">
                              <span className="text-[9px] font-sans font-bold text-stone-400 uppercase tracking-widest mb-2 block">Trazo digital guardatodo</span>
                              <div className="w-full max-w-[280px] h-[130px] rounded-lg border border-stone-200/60 overflow-hidden shadow-2xs relative bg-stone-100">
                                <img 
                                  src={entry.drawingDataUrl} 
                                  alt="Mi expresión en arte digital" 
                                  className="w-full h-full object-contain"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            </div>
                          )}

                        </div>
                      ))}
                    </div>
                  );
                })()}

              </div>
            )}

          </div>
        )}

        {/* 6. SCREEN: SOS EMERGENCY RELIEF PANELS */}
        {activeTab === 'sos' && activeSOSEmocional === null && (
          <div className="space-y-8 animate-fade-in text-left">
            
            {/* Header */}
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <span className="text-xs font-semibold text-rose-800 tracking-wider bg-rose-50 px-3.5 py-1.5 rounded-full uppercase flex items-center gap-1.5 w-max mx-auto shadow-2xs">
                <AlertCircle className="w-4 h-4 text-rose-600 animate-pulse" />
                <span>Atención Inmediata</span>
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 tracking-tight">SOS Emocional</h2>
              <p className="text-sm md:text-base text-stone-600 leading-relaxed max-w-lg mx-auto font-sans font-medium">
                ¿Te sientes muy cargado emocionalmente? Elige un ejercicio rápido de <strong className="text-stone-850 font-extrabold">3 a 5 minutos</strong> diseñado para regular tu estado corporal y mental de forma sencilla.
              </p>
            </div>

            {/* Disclaimer always visible in catalog menu */}
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-center max-w-2xl mx-auto flex items-start gap-4 shadow-3xs">
              <Info className="w-5 h-5 text-rose-650 shrink-0 mt-0.5" />
              <p className="text-xs text-rose-950 leading-relaxed font-semibold">
                <strong>Aviso de apoyo:</strong> “Haz este ejercicio con calma. Si sientes que necesitas más apoyo, busca ayuda de una persona de confianza o de un profesional.”
              </p>
            </div>

            {/* Grid of 5 large cards with simple, beautiful buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {SOS_EMOCIONAL_EXERCISES.map((exercise) => {
                return (
                  <button
                    key={exercise.id}
                    id={`btn-sos-exercise-${exercise.id}`}
                    onClick={() => {
                      setActiveSOSEmocional(exercise);
                      setAngerInput('');
                      setVolcanoExploded(false);
                    }}
                    className={`flex flex-col text-left p-6 md:p-8 rounded-3xl border ${exercise.borderColorClass} ${exercise.bgColorClass} transition-all duration-300 transform hover:-translate-y-1 cursor-pointer shadow-xs focus:ring-2 focus:ring-stone-250 w-full justify-between h-full group`}
                  >
                    <div className="space-y-4 w-full">
                      {/* Badge for Emotion */}
                      <div className="flex items-center justify-between w-full">
                        <span className="bg-white/85 border border-stone-200/50 text-[10px] md:text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-stone-500">
                          {exercise.id.split('_')[1].replace('estres', 'estrés').toUpperCase()}
                        </span>
                        <span className="bg-stone-900/10 text-stone-800 text-[10px] md:text-xs font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{exercise.duracion}</span>
                        </span>
                      </div>

                      {/* Title and Short Description */}
                      <div className="space-y-1.5 font-sans">
                        <h3 className="text-base md:text-lg font-extrabold text-stone-900 leading-snug group-hover:text-stone-950 transition-colors">
                          {exercise.nombre}
                        </h3>
                        <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                          <strong>Cuándo usar:</strong> {exercise.cuandoUsarlo}
                        </p>
                      </div>
                    </div>

                    {/* Action Bar inside Button */}
                    <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900 uppercase tracking-wider pt-5 mt-4 border-t border-stone-200/50 w-full group-hover:gap-2.5 transition-all">
                      <span>Iniciar Ejercicio Rápido</span>
                      <ArrowRight className="w-4 h-4 text-stone-800 animate-pulse" />
                    </div>
                  </button>
                );
              })}
            </div>

          </div>
        )}

        {activeTab === 'sos' && activeSOSEmocional !== null && (
              /* ACTIVE SOS ROUTINE PANEL */
              <div className="bg-white border border-stone-205 rounded-3xl p-5 md:p-8 space-y-8 shadow-xs">
                
                {/* Active SOS Task Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-100 pb-5">
                  <div className="flex items-center gap-3">
                    <button
                      id="btn-back-to-sos-menu"
                      onClick={() => setActiveSOSEmocional(null)}
                      className="p-1 px-2 text-xs font-semibold text-stone-400 hover:text-stone-700 bg-stone-50 border border-stone-200 rounded-lg cursor-pointer transition flex items-center gap-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Cambiar ejercicio</span>
                    </button>
                    <h3 className="text-lg font-serif font-bold text-stone-900">{activeSOSEmocional.nombre}</h3>
                  </div>

                  <span className="bg-rose-500 text-white font-mono text-xs px-2.5 py-0.5 rounded-full font-bold">
                    Modo Respiro SOS · {activeSOSEmocional.duracion}
                  </span>
                </div>

                {/* Main Interactive SOS Widgets based on action type */}
                {/* Main Interactive SOS Widgets based on action type */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Left Column: Instructions and tips */}
                  <div className="lg:col-span-5 space-y-6">
                    
                    {/* Conditions card */}
                    <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-5 space-y-3.5 shadow-3xs">
                      <div>
                        <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1.5 mb-1 font-sans">
                          <span className="w-1.5 h-1.5 rounded-full bg-stone-400"></span>
                          <span>Cuándo usarlo:</span>
                        </h4>
                        <p className="text-xs text-stone-750 leading-relaxed font-semibold font-sans">
                          {activeSOSEmocional.cuandoUsarlo}
                        </p>
                      </div>

                      <div className="border-t border-stone-200/60 pt-3">
                        <h4 className="text-xs font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1.5 mb-1 font-sans">
                          <span className="w-1.5 h-1.5 rounded-full bg-stone-400"></span>
                          <span>Materiales mínimos:</span>
                        </h4>
                        <p className="text-xs text-stone-750 leading-relaxed font-extrabold font-sans">
                          {activeSOSEmocional.materialesMinimos}
                        </p>
                      </div>
                    </div>

                    {/* Steps Card */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-extrabold text-stone-900 uppercase tracking-widest flex items-center gap-2 pl-1 font-sans">
                        <Activity className="w-4 h-4 text-rose-500 animate-pulse" />
                        <span>Pasos Rápidos:</span>
                      </h4>
                      
                      <div className="space-y-3">
                        {activeSOSEmocional.pasosRapidos.map((paso: string, idx: number) => {
                          return (
                            <div 
                              key={idx} 
                              className="bg-white border border-stone-200 rounded-2xl p-4 flex gap-3.5 shadow-3xs relative overflow-hidden"
                            >
                              <div className="shrink-0 w-7 h-7 rounded-full bg-stone-950 text-white flex items-center justify-center font-mono font-bold text-xs select-none">
                                {idx + 1}
                              </div>
                              <p className="text-xs md:text-sm text-stone-650 leading-relaxed font-sans pt-0.5">
                                {paso}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Closing phrase box */}
                    <div className="bg-[#fcfbf9]/90 border border-stone-200 rounded-2xl p-5 text-center relative overflow-hidden shadow-2xs">
                      <span className="text-[28px] text-stone-300 font-serif absolute -top-1 -left-1 select-none">“</span>
                      <p className="text-xs md:text-sm font-serif font-bold text-stone-850 italic relative z-10 leading-relaxed">
                        {activeSOSEmocional.fraseCierre}
                      </p>
                      <span className="text-[28px] text-stone-300 font-serif absolute -bottom-5 -right-1 select-none">”</span>
                    </div>

                  </div>

                  {/* Right Column: Embedded Interactive Simulation Sandbox */}
                  <div className="lg:col-span-7 bg-[#faf9f6] rounded-3xl p-6 border border-stone-200/50 flex flex-col items-center justify-center min-h-[440px] text-center relative overflow-hidden shadow-3xs">
                    
                    {/* TYPE 1: RESPIRAR Y COLOREAR LÍNEAS SUAVES */}
                    {activeSOSEmocional.type === 'colorear' && (
                      <div className="w-full flex flex-col items-center space-y-8 py-2 animate-fade-in font-sans">
                        
                        {/* Visual breathing balloon */}
                        <div className="relative w-36 h-36 flex items-center justify-center">
                          <div className="breathe-ball w-24 h-24 rounded-full bg-teal-500/20 flex items-center justify-center relative border border-teal-500 shadow-sm animate-[pulse_4s_infinite]">
                            <Wind className="w-8 h-8 text-teal-600" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-base font-extrabold text-teal-800 tracking-wide block">
                            {breathingText}
                          </span>
                          <p className="text-xs text-stone-500 leading-normal max-w-sm">
                            Intenta sincronizar el compás de respiración de tus pulmones con este círculo interactivo.
                          </p>
                        </div>

                        {/* Drawing area for parallel focus */}
                        <div className="w-full text-left pt-2">
                          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block mb-2">
                            Lienzo de Trazos Calmantes:
                          </span>
                          <DrawingCanvas 
                            onChange={() => {}} 
                            placeholderText="Acompaña tu respiración haciendo líneas paralelas y suaves aquí..." 
                          />
                        </div>

                      </div>
                    )}

                    {/* TYPE 2: VOLCÁN DE ENOJO */}
                    {activeSOSEmocional.type === 'enojo' && (
                      <div className="w-full space-y-6 animate-fade-in font-sans">
                        
                        {!volcanoExploded ? (
                          <div className="space-y-4">
                            <textarea
                              id="input-volcano-text-field"
                              placeholder="Escribe todo lo que te enoja, quema o frustra. Grita con letras de forma totalmente libre, sin juzgar..."
                              value={angerInput}
                              onChange={(e) => setAngerInput(e.target.value)}
                              rows={6}
                              className="w-full bg-white border border-stone-200 rounded-2xl p-4 text-xs md:text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-455 outline-none transition placeholder-stone-400 text-stone-800 shadow-inner"
                            />
                            
                            <button
                              id="btn-volcano-detonate-action"
                              onClick={handleDetonateVolcano}
                              disabled={!angerInput.trim()}
                              className={`w-full py-4 rounded-xl font-bold text-xs md:text-sm tracking-wider uppercase transition transform active:scale-95 cursor-pointer flex items-center justify-center gap-2 ${
                                angerInput.trim() 
                                  ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md' 
                                  : 'bg-stone-200 text-stone-400 pointer-events-none'
                              }`}
                            >
                              <Flame className="w-5 h-5 animate-bounce" />
                              <span>¡Detonar volcán y liberar!</span>
                            </button>
                          </div>
                        ) : (
                          /* DETONATED EXPLODED STATE */
                          <div className="space-y-4 py-8 animate-pulse text-center">
                            <div className="w-16 h-16 rounded-full bg-orange-100 mx-auto flex items-center justify-center text-orange-600 border border-orange-200 animate-ping">
                              <Sparkles className="w-6 h-6 text-orange-500" />
                            </div>
                            <h4 className="text-lg font-bold font-serif text-orange-950">¡Volcán Detonado con Éxito!</h4>
                            <p className="text-sm text-stone-600 leading-relaxed max-w-sm mx-auto font-sans">
                              Tus palabras de ira se han esfumado de forma definitiva al universo. Siente la descarga inmediata de tu pecho. Suelta tus hombros y descansa.
                            </p>
                            <span className="text-xs text-stone-400 italic block pt-3">Volviendo al estado neutral...</span>
                          </div>
                        )}

                        <span className="text-[10px] text-stone-400 block font-sans leading-normal">
                          Nota de privacidad: Este vaciado es efímero. Ningún carácter se procesará en redes ni se grabará en el dispositivo. 100% de confianza.
                        </span>

                      </div>
                    )}

                    {/* TYPE 3: ESPIRAL DE CALMA */}
                    {activeSOSEmocional.type === 'calma' && (
                      <div className="w-full space-y-6 text-center animate-fade-in font-sans">
                        <p className="text-xs md:text-sm text-stone-650 leading-relaxed max-w-md mx-auto font-medium">
                          Usa el cursor o tu dedo para trazar un espiral lento que viaje desde el exterior hacia el puro centro, enfocando exclusivamente tu mirada en la continuidad de tu trazo.
                        </p>

                        <DrawingCanvas 
                          onChange={() => {}} 
                          placeholderText="Comienza a trazar un espiral despacio hacia el centro y respira..." 
                        />
                      </div>
                    )}

                    {/* TYPE 4: DESCARGA COMPASIVA */}
                    {activeSOSEmocional.type === 'descarga' && (
                      <div className="w-full space-y-5 animate-fade-in font-sans">
                        <p className="text-xs md:text-sm text-stone-650 leading-relaxed max-w-md mx-auto">
                          Escribe y deposita tus nudos o palabras de parálisis aquí. Una vez vaciado tu sentir, oprime el botón para transformarlo con compasión.
                        </p>
                        
                        <textarea
                          id="input-discharge-note"
                          placeholder="Escribe sin reglas lo que ocurre bajo tu anestesia emocional en este momento..."
                          rows={4}
                          className="w-full bg-white border border-stone-200 rounded-2xl p-4 text-xs md:text-sm focus:ring-2 focus:ring-purple-200 focus:border-purple-400 text-stone-800 outline-none shadow-inner"
                        />

                        <button
                          id="btn-confirm-discharge-neutral"
                          onClick={() => {
                            alert('¡Tu valentía es hermosa! Has disuelto el nudo mental con amor y aceptación.');
                            setActiveSOSEmocional(null);
                          }}
                          className="w-full py-4 bg-[#6b21a8] hover:bg-purple-900 text-white font-bold text-xs md:text-sm rounded-xl transition cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                        >
                          <Heart className="w-4 h-4 text-white" />
                          <span>Disolver con compasión</span>
                        </button>
                      </div>
                    )}

                  </div>

                </div>

                {/* General SOS bottom button */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-100 pt-5">
                  <p className="text-[10px] text-stone-400 italic">
                    Modo Respiro SOS Activo • Toma el tiempo que consideres necesario.
                  </p>
                  <button
                    id="btn-back-to-sos-grid-bottom"
                    onClick={() => setActiveSOSEmocional(null)}
                    className="text-xs font-bold text-stone-550 hover:text-stone-800 transition py-2 px-4 rounded-xl border border-stone-200/80 hover:bg-stone-50 shrink-0 shadow-3xs"
                  >
                    Volver al panel SOS
                  </button>
                </div>

              </div>
            )}

        {/* 7. SCREEN: FAMILY & CLASSROOM SECTION */}
        {activeTab === 'family' && (
          <div className="space-y-8 animate-fade-in text-left">
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <span className="text-xs font-semibold text-amber-800 tracking-wider bg-amber-50 px-3 py-1 rounded-full uppercase">Didáctica lúdica</span>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900">Sección para Familias y Docentes</h2>
              <p className="text-sm text-stone-500 leading-relaxed">
                Dinámicas creativas simples creadas especialmente para que padres, madres, tutores y docentes acompañen el desarrollo emocional infantil sin usar lenguaje clínico invasivo.
              </p>
            </div>

            {/* Activities cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {FAMILY_ACTIVITIES.map((activity) => (
                <div 
                  key={activity.id}
                  className="bg-white border border-stone-200 rounded-2.5xl p-6 flex flex-col justify-between space-y-6 shadow-xs focus:ring-1 hover:shadow-md transition duration-300 text-left"
                >
                  <div className="space-y-4">
                    {/* Context badge and audience */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        activity.context === 'casa' ? 'bg-[#fef3c7] text-[#92400e] border border-[#fde68a]' :
                        activity.context === 'aula' ? 'bg-[#d1fae5] text-[#065f46] border border-[#a7f3d0]' :
                        'bg-[#e0e7ff] text-[#3730a3] border border-[#c7d2fe]'
                      }`}>
                        Entorno: {activity.context}
                      </span>
                      
                      <span className="text-[10px] text-stone-400 font-medium">Compañero Digital</span>
                    </div>

                    <h3 className="text-md font-bold text-stone-900 font-serif leading-snug">{activity.title}</h3>
                    
                    <div className="space-y-2 text-xs">
                      <p className="text-stone-500"><strong>Público:</strong> {activity.audience}</p>
                      <p className="text-stone-500"><strong>Objetivo:</strong> {activity.target}</p>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed bg-stone-50 p-3 rounded-lg font-sans border border-stone-100">
                      {activity.description}
                    </p>

                    {/* Step-by-step collapsible summary */}
                    <div className="space-y-1.5 text-xs">
                      <strong className="text-stone-700 block text-[10px] uppercase font-bold tracking-wider">Pasos de la dinámica:</strong>
                      <ul className="space-y-1.5 font-sans">
                        {activity.steps.map((st, sIdx) => (
                          <li key={sIdx} className="flex gap-2">
                            <span className="text-stone-400 shrink-0 select-none">•</span>
                            <span className="text-stone-600 leading-tight">{st}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  <div className="bg-[#f0fdf4] border border-[#bbf7d0] rounded-xl p-3 text-[11px] text-[#166534] leading-relaxed">
                    <strong>💡 Consejo para el acompañante adulto: </strong>
                    <p className="inline font-sans">{activity.tipForAdults}</p>
                  </div>

                </div>
              ))}
            </div>

            {/* Back home indicator */}
            <div className="text-center pt-8">
              <button
                id="btn-back-to-home-from-family"
                onClick={() => { setActiveTab('explore'); handleBackToEmotions(); }}
                className="px-6 py-3 bg-stone-900 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition shadow-sm cursor-pointer hover:shadow-md inline-flex items-center gap-1.5"
              >
                <span>Volver a mis ejercicios personales</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </main>

      {/* 8. SCREEN: INTEGRATED CELEBRATION DISMISSAL SPLASH / OVERLAY */}
      {showCompletionSplash && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/40 backdrop-blur-xs text-left animate-fade-in">
          
          <div className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 space-y-6 shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto">
            
            <div className="text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-600 mx-auto animate-bounce">
                <Check className="w-7 h-7 text-teal-600 stroke-[2.25]" />
              </div>
              <h3 className="text-xl font-bold font-serif text-stone-900">¡Ejercicio Completado!</h3>
              <p className="text-xs text-stone-500">
                Has dado un paso generoso para escuchar, acariciar y transmutar tu emoción mediante el arte.
              </p>
            </div>

            {/* Session Emotional Summary (User Request #6) */}
            {justCompletedEntry && (
              <div className="bg-stone-50 border border-stone-200/60 rounded-2xl p-4 space-y-3.5 text-xs text-stone-700">
                <div className="flex justify-between items-center border-b border-stone-200 pb-2">
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block leading-tight">Dinámica</span>
                    <h4 className="font-bold text-stone-900 leading-snug">{justCompletedEntry.exerciseName}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-teal-50 border border-teal-100 font-bold text-teal-800 text-[10px]">
                    {justCompletedEntry.emotionName}
                  </span>
                </div>

                <div className="flex gap-4 items-center justify-around bg-white p-2.5 rounded-xl border border-stone-100">
                  <div className="text-center">
                    <span className="text-[10px] text-stone-400 block">Antes</span>
                    <span className="text-sm font-bold text-rose-600">{justCompletedEntry.intensityBefore}/10</span>
                  </div>
                  <div className="text-xs text-stone-400 font-bold">→</div>
                  <div className="text-center">
                    <span className="text-[10px] text-stone-400 block">Después</span>
                    <span className="text-sm font-bold text-teal-600">{justCompletedEntry.intensityAfter}/10</span>
                  </div>
                  <div className="border-l border-stone-100 pl-4 text-left">
                    <span className="text-[10px] text-stone-400 block">Alivio</span>
                    <span className="text-xs font-bold text-teal-700">
                      {justCompletedEntry.intensityBefore - justCompletedEntry.intensityAfter > 0 
                        ? `Liberación de +${justCompletedEntry.intensityBefore - justCompletedEntry.intensityAfter} pts`
                        : "Atención Consciente"
                      }
                    </span>
                  </div>
                </div>

                {justCompletedEntry.drawingDataUrl && (
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Tu Trazo Creativo:</span>
                    <div className="w-full h-24 bg-stone-100 rounded-xl overflow-hidden border border-stone-200 relative">
                      <img 
                        src={justCompletedEntry.drawingDataUrl} 
                        alt="Dibujo de arte terapia" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                )}

                {justCompletedEntry.note && justCompletedEntry.note !== 'Completado sin notas adicionales.' && (
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Tus reflexiones:</span>
                    <p className="font-sans text-stone-600 italic bg-white p-2 rounded-lg border border-stone-100 leading-normal max-h-20 overflow-y-auto">
                      “{justCompletedEntry.note}”
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Generated quote card banner */}
            <div className="bg-stone-50 border border-stone-100 rounded-2xl p-5 text-center shadow-3xs relative overflow-hidden">
              <span className="text-[10px] uppercase font-bold text-teal-700 tracking-wider block mb-2.5">Mensaje de integración:</span>
              <p className="text-sm font-serif italic text-stone-700 leading-relaxed">
                “{activeQuote}”
              </p>
              <div className="absolute -bottom-8 -right-8 w-16 h-16 rounded-full bg-gradient-to-tr from-amber-200 to-teal-100 opacity-20 blur-lg" />
            </div>

            {/* Confirm button */}
            <button
               id="btn-dismiss-completion-splash"
               onClick={() => {
                 setShowCompletionSplash(false);
                 setJustCompletedEntry(null);
                 setActiveTab('diary'); // Route them directly to diary to view their completed entries!
               }}
               className="w-full py-4 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl uppercase tracking-wider shadow-md hover:shadow-lg transition cursor-pointer text-center block"
            >
              Comenzar a escribir en mi diario
            </button>

          </div>

        </div>
      )}

      {/* 9. OVERLAY: CUSTOM IN-APP DELETE ENTRY DIALOG */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/40 backdrop-blur-xs text-left animate-fade-in" id="modal-delete-entry-confirm">
          <div className="bg-white rounded-2.5xl max-w-sm w-full p-6 space-y-4 shadow-xl border border-stone-200">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-rose-600" />
              </div>
              <h3 className="text-base font-bold font-serif text-stone-900">¿Eliminar registro?</h3>
            </div>
            
            <p className="text-xs text-stone-500 leading-relaxed font-sans">
              Esta acción es permanente y eliminará este registro de tu diario de arte terapia local. No podrás recuperarlo.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                id="btn-confirm-delete-no"
                onClick={() => { setShowDeleteConfirm(false); setEntryToDelete(null); }}
                className="flex-1 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold rounded-xl transition cursor-pointer text-center"
              >
                No, conservar
              </button>
              <button
                id="btn-confirm-delete-yes"
                onClick={executeDeleteEntry}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition cursor-pointer text-center shadow-xs"
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 10. OVERLAY: CUSTOM IN-APP CLEAR DIARY DIALOG */}
      {showClearHistoryConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0c0a09]/45 backdrop-blur-xs text-left animate-fade-in" id="modal-clear-history-confirm">
          <div className="bg-white rounded-2.5xl max-w-sm w-full p-6 space-y-4 shadow-xl border border-stone-200">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5 text-rose-600" />
              </div>
              <h3 className="text-base font-bold font-serif text-stone-900">¿Vaciar toda tu historia?</h3>
            </div>
            
            <p className="text-xs text-stone-500 leading-relaxed font-sans">
              Estás a punto de borrar de forma permanente **todos** los registros, notas y trazos digitales guardados en tu diario local. Esta acción es absolutamente irreversible.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                id="btn-confirm-clear-no"
                onClick={() => setShowClearHistoryConfirm(false)}
                className="flex-1 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold rounded-xl transition cursor-pointer text-center"
              >
                No, cancelar
              </button>
              <button
                id="btn-confirm-clear-yes"
                onClick={executeClearHistory}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition cursor-pointer text-center shadow-xs"
              >
                Sí, vaciar todo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Styled Footer */}
      <footer className="border-t border-stone-200 bg-white py-10 mt-12 text-stone-500 text-xs text-center font-sans">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-1.5 font-bold font-serif text-stone-850">
            <Palette className="w-4 h-4 text-teal-600" />
            <span>Arte Terapia Emocional</span>
          </div>
          <p className="max-w-md mx-auto leading-relaxed">
            Un portal interactivo de autocuidado, educación y sanación lúdica de emociones. Todos tus datos se guardan estrictamente en la memoria local de tu navegador.
          </p>
          <div className="text-[11px] text-stone-400">
            <span>© {new Date().getFullYear()} Arte Terapia Emocional Applet · Complemento Digital Autorizado</span>
          </div>
        </div>
      </footer>

      {/* Styled Bottom Tab Bar Navigation purely for Touch devices inside Mobile screen size */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-stone-200/80 px-2 py-2 flex items-center justify-around z-35 md:hidden shadow-lg">
        
        <button
          onClick={() => { setActiveTab('explore'); handleBackToEmotions(); }}
          className={`flex flex-col items-center space-y-1 py-1 px-3 rounded-lg text-stone-500 focus:outline-hidden ${
            activeTab === 'explore' || activeTab === 'welcome' ? 'text-teal-700 font-bold' : ''
          }`}
          id="btn-mobile-nav-explore"
        >
          <Palette className="w-5 h-5 mx-auto" />
          <span className="text-[9px] font-medium leading-none">Ejercicios</span>
        </button>

        <button
          onClick={() => { setActiveTab('sos'); setActiveSOSTask(null); setActiveSOSEmocional(null); }}
          className={`flex flex-col items-center space-y-1 py-1 px-3 rounded-lg text-stone-500 focus:outline-hidden ${
            activeTab === 'sos' ? 'text-rose-600 font-bold' : ''
          }`}
          id="btn-mobile-nav-sos"
        >
          <Activity className="w-5 h-5 mx-auto" />
          <span className="text-[9px] font-medium leading-none">SOS Emocional</span>
        </button>

        <button
          onClick={() => setActiveTab('diary')}
          className={`flex flex-col items-center space-y-1 py-1 px-3 rounded-lg text-stone-500 focus:outline-hidden ${
            activeTab === 'diary' ? 'text-stone-900 font-bold' : ''
          }`}
          id="btn-mobile-nav-diary"
        >
          <Bookmark className="w-5 h-5 mx-auto" />
          <span className="text-[9px] font-medium leading-none">Registro</span>
        </button>

        <button
          onClick={() => setActiveTab('family')}
          className={`flex flex-col items-center space-y-1 py-1 px-3 rounded-lg text-stone-500 focus:outline-hidden ${
            activeTab === 'family' ? 'text-stone-900 font-bold' : ''
          }`}
          id="btn-mobile-nav-family"
        >
          <Users className="w-5 h-5 mx-auto" />
          <span className="text-[9px] font-medium leading-none">Familia</span>
        </button>

      </div>

    </div>
  );
}
