# Asset Optimization Checklist (sin romper estética)

Este checklist está pensado para mantener look editorial/fotográfico, pero mejorando carga inicial y Core Web Vitals.

## 1) Auditoría inicial (estado actual)

Assets pesados detectados en el repo (aprox):

- `public/portrail/photos/IMG_5857.PNG` → **24 MB**
- `public/portrail/photos/IMG_5860.PNG` → **8.2 MB**
- `public/portrail/photos/IMG_5859.PNG` → **7.8 MB**
- `public/portrail/photos/CumpleFer-29.JPG` → **7.3 MB**
- `public/audio/you_are_still_the_one.mp3` → **4.8 MB**

## 2) Objetivos recomendados

- Hero principal: **<= 500 KB**
- Fotos galería desktop: **<= 350 KB** cada una
- Fotos mobile: **<= 180 KB** cada una
- Audio portada: **<= 2.5 MB** (ideal AAC/Opus según compatibilidad)

## 3) Estrategia práctica

### A. Imágenes fotográficas (JPG/PNG) → WebP/AVIF

1. Mantener originales en carpeta de respaldo local (no deploy).
2. Generar variantes por breakpoint:
   - `-desktop` (ancho 1600–1920)
   - `-tablet` (ancho 1000–1280)
   - `-mobile` (ancho 640–900)
3. Usar `picture` + `srcset` en secciones pesadas (hero y galería).

Ejemplo de comando (WebP con Homebrew):

```bash
brew install webp
cwebp -q 82 input.jpg -o output.webp
```

### B. PNG grandes (fotos exportadas)

- Si no requieren transparencia real, convertir a JPG/WebP.
- Si requieren transparencia, reducir resolución antes.

### C. Audio

Comprimir a AAC con bitrate controlado:

```bash
brew install ffmpeg
ffmpeg -i public/audio/you_are_still_the_one.mp3 -c:a aac -b:a 160k public/audio/you_are_still_the_one.m4a
```

Luego probar reproducción cross-browser y decidir fallback.

## 4) Cambios de código recomendados

- Agregar `loading="lazy"` en imágenes no críticas (ya se usa parcialmente).
- Agregar `decoding="async"` para imágenes de galería.
- Preload solo de assets críticos (evitar preload masivo).
- Medir nuevamente LCP/CLS con Lighthouse tras cada batch.

## 5) Plan de ejecución en 3 tandas

### Tanda 1 (impacto rápido)

- Hero (`hero.JPG`) y 3 fotos más pesadas.
- Validar diferencia visual.
- Medir Lighthouse.

### Tanda 2 (galería completa)

- Convertir/recortar resto de galería.
- Implementar `picture/srcset`.

### Tanda 3 (audio y fine tuning)

- Comprimir audio.
- Ajustar cache headers si es necesario.

## 6) Criterio de aceptación

✅ No degradación visual perceptible en desktop/mobile.  
✅ LCP más bajo en 4G throttling.  
✅ Reducción sensible de peso total transferido en homepage.
