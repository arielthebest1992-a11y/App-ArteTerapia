import React, { useEffect, useRef, useState } from 'react';
import { Trash2, Undo, Palette, Minimize2, Circle, Check } from 'lucide-react';

interface DrawingCanvasProps {
  onChange: (dataUrl: string) => void;
  placeholderText?: string;
}

const COLORS = [
  { name: 'Rojo Fuego', value: '#ef4444' },
  { name: 'Azul Calma', value: '#3b82f6' },
  { name: 'Verde Bosque', value: '#10b981' },
  { name: 'Amarillo Luz', value: '#f59e0b' },
  { name: 'Morado Alivio', value: '#8b5cf6' },
  { name: 'Rosa Abrazo', value: '#ec4899' },
  { name: 'Tierra Suave', value: '#78350f' },
  { name: 'Negro Profundo', value: '#1e293b' },
  { name: 'Gris Ceniza', value: '#64748b' },
];

const BRUSH_SIZES = [3, 6, 12, 20];

export default function DrawingCanvas({ onChange, placeholderText = 'Usa tu dedo o mouse para expresarte aquí...' }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const isDrawing = useRef(false);
  const [color, setColor] = useState('#3b82f6'); // default blue
  const [brushSize, setBrushSize] = useState(6);
  const [isEmpty, setIsEmpty] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Handle high DPI screens
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const context = canvas.getContext('2d');
    if (!context) return;
    context.scale(2, 2);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = color;
    context.lineWidth = brushSize;
    contextRef.current = context;

    // Set warm/cozy background color
    context.fillStyle = '#fafaf9'; // stone-50
    context.fillRect(0, 0, rect.width, rect.height);

    // Resize observer logic
    const handleResize = () => {
      if (!canvas) return;
      const currentRect = canvas.getBoundingClientRect();
      
      // Save current image content
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext('2d');
      if (tempCtx) {
        tempCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = currentRect.width * 2;
      canvas.height = currentRect.height * 2;
      canvas.style.width = `${currentRect.width}px`;
      canvas.style.height = `${currentRect.height}px`;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(2, 2);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.drawImage(tempCanvas, 0, 0, canvas.width / 2, canvas.height / 2);
        contextRef.current = ctx;
      }
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // Update stroke setting when variables change
  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = color;
    }
  }, [color]);

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.lineWidth = brushSize;
    }
  }, [brushSize]);

  const getCoordinates = (e: MouseEvent | TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      if (e.touches.length === 0) return null;
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.stopPropagation();
    
    // Prevent default touch behavior (scrolling)
    if (e.cancelable) {
      e.preventDefault();
    }

    const coords = getCoordinates(e.nativeEvent);
    if (!coords || !contextRef.current) return;

    contextRef.current.beginPath();
    contextRef.current.moveTo(coords.x, coords.y);
    // Draw a single dot on click
    contextRef.current.lineTo(coords.x, coords.y);
    contextRef.current.stroke();
    isDrawing.current = true;
    setIsEmpty(false);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current || !contextRef.current) return;
    e.stopPropagation();
    
    if (e.cancelable) {
      e.preventDefault();
    }

    const coords = getCoordinates(e.nativeEvent);
    if (!coords) return;

    contextRef.current.lineTo(coords.x, coords.y);
    contextRef.current.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing.current) return;
    isDrawing.current = false;
    if (contextRef.current) {
      contextRef.current.closePath();
    }
    emitChange();
  };

  const emitChange = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL();
    onChange(dataUrl);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = contextRef.current;
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    ctx.fillStyle = '#fafaf9'; // stone-50
    ctx.fillRect(0, 0, rect.width, rect.height);
    setIsEmpty(true);
    onChange('');
  };

  return (
    <div className="w-full flex flex-col space-y-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
      {/* Palette and controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-3">
        {/* Colors selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          {COLORS.map((c) => (
            <button
              key={c.value}
              onClick={() => setColor(c.value)}
              className="relative w-7 h-7 rounded-full cursor-pointer transition transform hover:scale-110 active:scale-95 focus:outline-none"
              style={{ backgroundColor: c.value }}
              title={c.name}
              id={`color-btn-${c.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {color === c.value && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <Check className={`w-4 h-4 ${c.value === '#fafaf9' ? 'text-stone-800' : 'text-white'}`} style={{ filter: 'drop-shadow(1px 1px 1px rgba(0,0,0,0.3))' }} />
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Brush sizes and controls */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 border-r border-stone-100 pr-3">
            {BRUSH_SIZES.map((size) => (
              <button
                key={size}
                id={`brush-size-${size}`}
                onClick={() => setBrushSize(size)}
                className={`flex items-center justify-center w-8 h-8 rounded-lg border transition ${
                  brushSize === size
                    ? 'border-stone-800 bg-stone-50 text-stone-900'
                    : 'border-transparent hover:bg-stone-50 text-stone-500'
                }`}
              >
                <div
                  className="rounded-full bg-current"
                  style={{ width: `${Math.max(2, size / 1.5)}px`, height: `${Math.max(2, size / 1.5)}px` }}
                />
              </button>
            ))}
          </div>

          <button
            id="clear-canvas-btn"
            onClick={clearCanvas}
            className="flex items-center gap-1.5 px-3 h-8 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg border border-rose-100 transition"
            title="Borrar lienzo"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Borrar</span>
          </button>
        </div>
      </div>

      {/* Canvas wrapper */}
      <div className="relative w-full h-[280px] bg-stone-50 rounded-xl overflow-hidden border border-stone-100 touch-none">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="absolute inset-0 w-full h-full cursor-crosshair"
          id="drawing-canvas-element"
        />

        {isEmpty && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none pointer-events-none text-stone-400">
            <Palette className="w-8 h-8 mb-2 opacity-50 text-stone-400" />
            <p className="text-sm font-medium">{placeholderText}</p>
            <p className="text-xs mt-1">Este es tu espacio libre de juicio.</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-stone-400 font-sans px-1">
        <span>No quedan huellas fuera de tu navegador</span>
        <span>Color activo: {COLORS.find((c) => c.value === color)?.name}</span>
      </div>
    </div>
  );
}
