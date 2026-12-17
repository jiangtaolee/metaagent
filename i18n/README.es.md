<div align="center">

<img src="../media/brand-mark.svg" alt="Meta-Agent Logo" width="84" height="84" />

# Meta-Agent

### Todos los modelos. Un solo escritorio. Nativo y 100 % local.

**Orquestador multi-agente local y estación de trabajo nativa para Windows**

<p>
  <a href="../README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.fr.md">Français</a> ·
  <strong>Español</strong>
</p>

<p>
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest">
    <img src="https://img.shields.io/github/v/release/jiangtaolee/metaagent?style=for-the-badge&color=6ea4ff&label=Latest%20Release" alt="Latest Release" />
  </a>
  <a href="https://metaagent-app.pages.dev">
    <img src="https://img.shields.io/badge/Website-metaagent--app.pages.dev-7a74f2?style=for-the-badge" alt="Official Website" />
  </a>
  <a href="mailto:MetaAgent@163.com">
    <img src="https://img.shields.io/badge/Contact-MetaAgent%40163.com-4cc88e?style=for-the-badge" alt="Contact Email" />
  </a>
</p>

<p>
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe"><strong>⬇ Descargar Setup.exe (Recomendado)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe"><strong>⬇ Descargar MetaAgent.exe (Portátil)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://metaagent-app.pages.dev"><strong>🌐 Sitio web oficial</strong></a>
</p>

<br />

<img src="../media/showcase/hero-banner-en.png" alt="Meta-Agent Showcase" width="100%" />

</div>

---

## Capturas de pantalla

<table>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/workbench-en.png" alt="Workbench" width="100%" /><br />
      <strong>Estación nativa de Windows (Inglés por defecto · 6 idiomas)</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/agent-hub.png" alt="Agent Hub" width="100%" /><br />
      <strong>Centro Agent de 9 módulos (Subagentes · Control PC · Git · Remoto)</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/browser-pane.png" alt="Built-in Browser" width="100%" /><br />
      <strong>Panel de navegador integrado (Control IA · Captura al chat)</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/feedback-danmaku.png" alt="Private Feedback" width="100%" /><br />
      <strong>Feedback privado 1-a-1 estilo Danmaku y Consola Admin</strong>
    </td>
  </tr>
</table>

<p align="center">
  <img src="../media/showcase/dopamine-zh.png" alt="Dopamine Theme" width="88%" /><br />
  <sub><strong>Tema Dopamina Candy e interfaz multilingüe</strong> · La auditoría de red (China) se puede desactivar en 1 clic para usuarios internacionales</sub>
</p>

---

## Descripción general

Define un objetivo y **Codex, Claude Code, Antigravity, DeepSeek** — junto con cualquier modelo en la nube, open-source o local que conectes — planifican, desarrollan en copias aisladas, se revisan mutuamente y se relevan automáticamente hasta completarlo. Toda la orquestación, historiales, copias de seguridad incrementales y credenciales permanecen en tu PC (solo `127.0.0.1`).

---

## Características principales

- **Compatibilidad universal de modelos e integración CLI nativa**: soporte nativo para Codex, Claude Code, Antigravity y DeepSeek, además de integración API y MCP para Grok, Kimi, Qwen, GLM, Gemini, MiniMax, Ollama, LM Studio y cualquier API compatible con OpenAI/Anthropic. Conmutación automática con transferencia de traza al agotar cuota.
- **Panel de navegador integrado (estilo Antigravity)**: abre un navegador interactivo en tiempo real desde la barra superior — clic/escritura/desplazamiento, escalado dinámico del viewport, control por IA, instantáneas DOM y captura directa al chat.
- **Centro de capacidades Agent (9 módulos)**:
  - **Subagentes en paralelo (Subagents)** y **Tablero colaborativo Swarm**
  - **Control de PC Windows en modo dual**: control fluido en primer plano calibrado para HiDPI y control silencioso en segundo plano mediante Win32 `PrintWindow` + `PostMessage`
  - **Puntos de control `/rewind` y entorno visual de Git**
  - **Control remoto QR/PIN**, **DSH SSH distribuido y búsqueda web**, **Tareas programadas / Memoria / Hooks / Skills** y **Matriz de permisos y alertas de presupuesto**
- **4 niveles de permisos y barreras de seguridad**: `Solo lectura → Ejecución → Revisión automática → Acceso total`. Respaldo incremental previo con reversión en un clic, desarrollo de módulos en copias aisladas con validación de hashes antes de fusionar y confirmación obligatoria para operaciones críticas (APIs de pago, publicación, credenciales, Git destructivo).
- **Escritorio nativo de Windows**: carcasa WebView2 sin bordes, temas Óptico Oscuro y Dopamina Candy/Neón, medición precisa del Contexto de toda la conversación, migas de pan clicables y terminal ConPTY integrado.
- **Feedback privado 1-a-1 estilo Danmaku**: canal privado para usuarios registrados donde tus sugerencias y las respuestas del desarrollador solo son visibles para ti y el desarrollador.

---

## Inicio rápido (Windows)

| Paquete | Descarga | Notas |
| :--- | :--- | :--- |
| **Instalador gráfico (Recomendado)** | [Setup.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe) | Elige cualquier carpeta vacía; instala `MetaAgent.exe` y la guía sin sobrescribir archivos ni datos existentes |
| **Ejecutable portátil** | [MetaAgent.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe) | Listo para usar; guarda los datos automáticamente en `%LOCALAPPDATA%\MetaAgent` |

---

## Contacto y Feedback

- **Correo público (abierto a todos, sin registro)**: para preguntas, reportes de errores o sugerencias, escribe a [**MetaAgent@163.com**](mailto:MetaAgent@163.com).
- **Feedback privado en la app**: abre la pestaña **Feedback** en la barra izquierda de Meta-Agent tras registrarte para enviar sugerencias privadas 1-a-1 y recibir respuestas directas del desarrollador.
- **Sitio web oficial**: [https://metaagent-app.pages.dev](https://metaagent-app.pages.dev) · [Espejo en GitHub Pages](https://jiangtaolee.github.io/metaagent/)

---

<p align="center"><sub>© 2026 jiangtaolee. Todos los derechos reservados. Los nombres, logotipos y marcas de terceros pertenecen a sus respectivos propietarios.</sub></p>
