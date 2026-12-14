# Reporte de Auditoría de Accesibilidad

**Proyecto:** Portafolio Profesional – Candido Amaya  
**URL:** https://portafolio-candido-amaya.web.app  
**Herramientas utilizadas:** Lighthouse y WAVE  
**Fecha de evaluación:** 13 de diciembre de 2026

## 1. Resultados de Lighthouse

Se realizó una evaluación de accesibilidad utilizando Lighthouse en Google Chrome.

- **Puntuación de accesibilidad:** 95/100.
- **Resultado:** Cumple con el objetivo mínimo de 90 puntos.

## 2. Resultados de WAVE

Se realizó una evaluación adicional utilizando WAVE Web Accessibility Evaluation Tool.

| Indicador | Resultado |
|---|---:|
| Errores | 0 |
| Errores de contraste | 0 |
| Alertas | 3 |

### Alertas identificadas

1. **No heading structure:** WAVE no reconoció la estructura de encabezados.
2. **No page regions:** WAVE no reconoció las regiones principales de la página.
3. **Broken same-page link:** WAVE identificó una alerta en el enlace de salto al contenido.

### Verificación manual

Se comprobó que el enlace de salto al contenido apunta al elemento `main-content`, que existe en la página publicada. También se verificó que el navegador ejecuta correctamente la navegación hacia dicho elemento.

Las alertas se documentan como observaciones de la herramienta y no como errores funcionales confirmados.

## 3. Conclusión

El portafolio obtuvo una puntuación de 95/100 en Lighthouse, sin errores ni errores de contraste en WAVE.

Se identificaron tres alertas automáticas que fueron revisadas y documentadas. La navegación interna del enlace de salto al contenido fue comprobada manualmente.

En general, los resultados indican un buen nivel de accesibilidad, aunque existen aspectos que pueden mejorarse en futuras revisiones.