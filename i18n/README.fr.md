<div align="center">

<img src="../media/brand-mark.svg" alt="Meta-Agent Logo" width="84" height="84" />

# Meta-Agent

### Tous les modèles. Un seul poste. Natif et 100 % local.

**Orchestrateur multi-agents local et poste de travail natif Windows**

<p>
  <a href="../README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <strong>Français</strong> ·
  <a href="README.es.md">Español</a>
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
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe"><strong>⬇ Télécharger Setup.exe (Recommandé)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe"><strong>⬇ Télécharger MetaAgent.exe (Portable)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://metaagent-app.pages.dev"><strong>🌐 Site officiel</strong></a>
</p>

<br />

<img src="../media/showcase/hero-banner-en.png" alt="Meta-Agent Showcase" width="100%" />

</div>

---

## Aperçu de l'interface

<table>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/workbench-en.png" alt="Workbench" width="100%" /><br />
      <strong>Poste natif Windows (Anglais par défaut · Interface 6 langues)</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/agent-hub.png" alt="Agent Hub" width="100%" /><br />
      <strong>Centre Agent 9 modules (Sous-agents · Contrôle PC · Git · Distant)</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/browser-pane.png" alt="Built-in Browser" width="100%" /><br />
      <strong>Navigateur intégré (Relais IA · Capture vers le chat)</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/feedback-danmaku.png" alt="Private Feedback" width="100%" /><br />
      <strong>Feedback privé 1-à-1 style Danmaku & Console développeur</strong>
    </td>
  </tr>
</table>

<p align="center">
  <img src="../media/showcase/dopamine-zh.png" alt="Dopamine Theme" width="88%" /><br />
  <sub><strong>Thème Dopamine Candy & multilingue</strong> · L'audit réseau (Chine) peut être désactivé en un clic pour les utilisateurs internationaux</sub>
</p>

---

## Présentation

Décrivez un objectif : **Codex, Claude Code, Antigravity, DeepSeek** — ainsi que tout modèle cloud, open-source ou local que vous connectez — se répartissent automatiquement le travail, développent dans une copie isolée, se relisent mutuellement et se relaient jusqu'à la livraison. Toute l'orchestration, l'historique, les sauvegardes incrémentales et les identifiants restent sur votre PC (écoute locale `127.0.0.1` uniquement).

---

## Fonctionnalités clés

- **Compatibilité multi-modèles et intégration CLI native** : prise en charge native de Codex, Claude Code, Antigravity et DeepSeek, plus intégration API & MCP pour Grok, Kimi, Qwen, GLM, Gemini, MiniMax, Ollama, LM Studio et tout point de terminaison compatible OpenAI/Anthropic. Bascule automatique avec reprise de trace en cas d'épuisement de quota.
- **Panneau navigateur intégré (style Antigravity)** : affichez en un clic un navigateur interactif en direct — clic/saisie/défilement, adaptation dynamique du viewport, prise de contrôle IA, capture DOM et envoi de capture d'écran vers le chat.
- **Centre de capacités Agent (9 modules)** :
  - **Sous-agents parallèles (Subagents)** et **Tableau collaboratif Swarm**
  - **Contrôle PC Windows double mode** : contrôle fluide au premier plan calibré DPI et contrôle silencieux en arrière-plan via Win32 `PrintWindow` + `PostMessage`
  - **Points de restauration `/rewind` et atelier Git visuel**
  - **Contrôle à distance QR/PIN**, **DSH SSH distribué & recherche Web**, **Tâches planifiées / Mémoire / Hooks / Skills**, et **Matrice de permissions & alertes budget**
- **4 niveaux de permissions et garde-fous** : `Lecture seule → Exécution → Revue automatique → Accès complet`. Sauvegarde incrémentale avant chaque exécution avec annulation en un clic, vérification de hachage avant fusion et blocage strict des actions critiques (API payantes, publication, secrets, Git destructif).
- **Interface native Windows soignée** : fenêtre WebView2 sans bordure, thèmes Optique Sombre et Dopamine Candy/Néon, suivi précis du Contexte de toute la conversation, fil d'Ariane cliquable et terminal ConPTY intégré.
- **Feedback privé 1-à-1 style Danmaku** : espace privé réservé aux utilisateurs inscrits où vos suggestions et les réponses du développeur restent strictement confidentielles entre vous et le développeur.

---

## Démarrage rapide (Windows)

| Format | Téléchargement | Détails |
| :--- | :--- | :--- |
| **Assistant d'installation (Recommandé)** | [Setup.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe) | Choisissez un dossier vide ; installe `MetaAgent.exe` et la documentation sans jamais écraser vos fichiers existants |
| **Exécutable portable** | [MetaAgent.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe) | Prêt à l'emploi ; stocke automatiquement les données dans `%LOCALAPPDATA%\MetaAgent` |

---

## Contact & Feedback

- **E-mail public (ouvert à tous, sans inscription)** : pour toute question, suggestion ou demande de partenariat, écrivez à [**MetaAgent@163.com**](mailto:MetaAgent@163.com).
- **Feedback privé intégré** : ouvrez l'onglet **Feedback** dans la barre latérale de Meta-Agent après inscription pour échanger en privé 1-à-1 avec le développeur.
- **Site officiel** : [https://metaagent-app.pages.dev](https://metaagent-app.pages.dev) · [Miroir GitHub Pages](https://jiangtaolee.github.io/metaagent/)

---

<p align="center"><sub>© 2026 jiangtaolee. Tous droits réservés. Les noms, logos et marques tiers appartiennent à leurs propriétaires respectifs.</sub></p>
