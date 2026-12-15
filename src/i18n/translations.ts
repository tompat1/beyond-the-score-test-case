export type Lang = "en" | "sv";

export type Translation = {
  skipToContent: string;
  backToTopAria: string;
  navAria: string;
  nav: {
    concept: string;
    assets: string;
    studio: string;
    system: string;
    source: string;
  };
  hero: {
    eyebrowNum: string;
    eyebrowText: string;
    tagline: string;
    intro: string;
    disciplines: string[];
    cta: string;
    filmTopline: string;
    filmLive: string;
    filmCaptionLeft: string;
    filmCaptionRight: string;
  };
  concept: {
    kicker: string;
    title: string;
    intro: string;
    ideaLabel: string;
    ideaLine1: string;
    ideaLine2: string;
    storyboardAria: string;
    secUnit: string;
    chapters: Array<{ title: string; detail: string }>;
  };
  art: {
    kicker: string;
    title: string;
    lede: string;
    colorTitle: string;
    copiedSuffix: string;
    typeTitle: string;
    portraitsEyebrow: string;
    portraitsTitle: string;
    portraitsCopyPrefix: string;
    portraitsCopySuffix: string;
  };
  pipeline: {
    kicker: string;
    title: string;
    lede: string;
    steps: Array<{ tag: string; title: string; body: string }>;
    explorerEyebrow: string;
    explorerTitle: string;
    scenesTab: string;
    portraitsTab: string;
    keyframeCaption: string;
    motionCaption: string;
    portraitCaption: string;
    imagePrompt: string;
    motionPrompt: string;
    copyBtn: string;
    portraitNote: string;
    portraitPrefix: string;
  };
  studio: {
    kicker: string;
    title: string;
    quote: string;
    controllerTitle: string;
    resetBtn: string;
    identity: string;
    homeTeam: string;
    awayTeam: string;
    accentColor: string;
    addColor: string;
    matchEvent: string;
    scorer: string;
    minute: string;
    scoreBefore: string;
    scoreAfter: string;
    playerStats: string;
    portrait: string;
    statLabel: string;
    statValue: string;
    zodValid: string;
    zodError: string;
    previewTitle: string;
    play: string;
    pause: string;
    frameLabel: string;
    previewHint: string;
  };
  execution: {
    kicker: string;
    title: string;
    lede: string;
    cards: Array<{
      ratio: string;
      title: string;
      body: string;
      meta: string;
    }>;
  };
  system: {
    kicker: string;
    title: string;
    walkthroughLoop: string;
    studioWorkflow: string;
    compositionsLabel: string;
    zodPropsLabel: string;
    canvasBadge: string;
    renderBtn: string;
    cloudEyebrow: string;
    cloudTitle: string;
    cloudBodyPrefix: string;
    cloudBodySuffix: string;
    openCodespaces: string;
    openStackblitz: string;
    walkthroughHintPrefix: string;
    walkthroughHintSuffix: string;
    bottomTextPrefix: string;
    bottomTextSuffix: string;
    exploreSource: string;
  };
  footer: {
    tagline: string;
    credit: string;
  };
};

export const translations: Record<Lang, Translation> = {
  en: {
    skipToContent: "Skip to content",
    backToTopAria: "Beyond the Score, back to top",
    navAria: "Main navigation",
    nav: {
      concept: "CONCEPT",
      assets: "ASSETS",
      studio: "LIVE STUDIO",
      system: "SYSTEM",
      source: "SOURCE ↗",
    },
    hero: {
      eyebrowNum: "CASE STUDY 01",
      eyebrowText: "SELF-INITIATED CAMPAIGN",
      tagline: "EVERY MOMENT. EVERY EMOTION. EVERY GAME.",
      intro:
        "Sports communication often gets stuck between bare match results and resource-heavy film productions that take weeks to deliver. BEYOND THE SCORE unites both worlds: a raw, cinematic 40-second campaign capturing nerve and human presence before, during, and after the final whistle—connected to a code-driven Remotion template engine that automatically generates match- and player-specific content across every social channel in minutes.",
      disciplines: [
        "CREATIVE DIRECTION",
        "VISUAL DESIGN",
        "MOTION",
        "GENERATIVE AI",
        "CONTENT AUTOMATION",
      ],
      cta: "EXPLORE THE CASE",
      filmTopline: "CAMPAIGN FILM / 40 SEC",
      filmLive: "01 — LIVE",
      filmCaptionLeft: "9:16 VERTICAL MASTER",
      filmCaptionRight: "PLAY WITH SOUND ↗",
    },
    concept: {
      kicker: "THE CREATIVE CONCEPT",
      title: "THE SECONDS AROUND THE SCORE.",
      intro:
        "Sports communication is often reduced to the result, or slowed down by film production that takes weeks. This campaign holds onto the moments fans actually feel: tunnel focus, a late winner, and the silence on the other side.",
      ideaLabel: "THE IDEA",
      ideaLine1: "ONE FILM.",
      ideaLine2: "A COMPLETE CONTENT SYSTEM.",
      storyboardAria: "Interactive film chapters",
      secUnit: "SEC",
      chapters: [
        { title: "IT STARTS HERE.", detail: "Tunnel vision. Hands. Breath." },
        { title: "EVERY SPRINT.", detail: "Explosive movement and contact." },
        { title: "GOAL.", detail: "A live score turns the match." },
        {
          title: "FEEL EVERY SECOND.",
          detail: "Euphoria, frustration, the crowd.",
        },
        {
          title: "THE SYSTEM.",
          detail: "Player and match templates in motion.",
        },
        { title: "BEYOND THE SCORE.", detail: "The campaign signs off." },
      ],
    },
    art: {
      kicker: "ART DIRECTION",
      title: "BUILT FOR THE NIGHT GAME.",
      lede: "Raw editorial imagery borrows from 35mm sports photography: floodlights, wet turf, deep shadows, visible grain. A tight system of color and type keeps every format recognizably part of one campaign.",
      colorTitle: "COLOR / CLICK TO COPY",
      copiedSuffix: "copied",
      typeTitle: "TYPE / TWO VOICES",
      portraitsEyebrow: "STUDIO PORTRAITS",
      portraitsTitle: "LIGHT IS THE CUTOUT.",
      portraitsCopyPrefix:
        "Portraits sit against Carbon Black. The Remotion templates pair transparent cutouts and ",
      portraitsCopySuffix:
        " to let the lit athlete emerge cleanly from the dark card.",
    },
    pipeline: {
      kicker: "AI PRODUCTION PIPELINE",
      title: "DIRECTED IN LAYERS.",
      lede: "Seven controlled keyframes became short motion clips, then a purpose-built soundtrack tied the sequence together. Each tool had a defined role in the art direction.",
      steps: [
        {
          tag: "01 / IMAGE",
          title: "NANO BANANA PRO",
          body: "Seven scene anchors and two player portraits share a locked 35mm visual language.",
        },
        {
          tag: "02 / MOTION",
          title: "GOOGLE FLOW / VEO",
          body: "Image-to-video prompts add camera energy, slow motion, rain and crowd atmosphere.",
        },
        {
          tag: "03 / SOUND",
          title: "FLOW MUSIC",
          body: "A 130 BPM, 40-second soundtrack follows the film from tense pulse to final bass hits.",
        },
      ],
      explorerEyebrow: "ASSET & PROMPT EXPLORER",
      explorerTitle: "FROM FRAME TO FILM.",
      scenesTab: "SCENES / 07",
      portraitsTab: "PORTRAITS / 02",
      keyframeCaption: "01 / KEYFRAME · PNG",
      motionCaption: "02 / MOTION CLIP · MP4",
      portraitCaption: "EDITORIAL PORTRAIT · PNG",
      imagePrompt: "IMAGE PROMPT",
      motionPrompt: "MOTION PROMPT",
      copyBtn: "COPY ↗",
      portraitNote:
        "Dark-background portrait designed for the live Remotion templates.",
      portraitPrefix: "PORTRAIT",
    },
    studio: {
      kicker: "CONTENT AUTOMATION & REMOTION ENGINE",
      title: "THE LIVE SYSTEM STUDIO.",
      quote:
        "“One creative idea. One visual system. Endless content variations.”",
      controllerTitle: "01 / LIVE DATA CONTROLLER",
      resetBtn: "RESET DATA ↺",
      identity: "IDENTITY",
      homeTeam: "HOME TEAM",
      awayTeam: "AWAY TEAM",
      accentColor: "ACCENT COLOR",
      addColor: "+ ADD COLOR",
      matchEvent: "MATCH EVENT",
      scorer: "SCORER",
      minute: "MINUTE",
      scoreBefore: "SCORE BEFORE",
      scoreAfter: "SCORE AFTER",
      playerStats: "PLAYER & STATS",
      portrait: "PORTRAIT",
      statLabel: "LABEL",
      statValue: "VALUE",
      zodValid: "ZOD VALID ✓",
      zodError: "SCHEMA ERROR",
      previewTitle: "02 / MULTI-FORMAT LIVE PREVIEW",
      play: "▶ PLAY",
      pause: "❚❚ PAUSE",
      frameLabel: "FRAME",
      previewHint: "EDIT THE DATA TO CHANGE THE FRAME ↗",
    },
    execution: {
      kicker: "SOCIAL-FIRST EXECUTION",
      title: "ONE MATCH. EVERY FORMAT.",
      lede: "The same match data feeds every composition. Aspect ratios change; the campaign language holds.",
      cards: [
        {
          ratio: "9:16",
          title: "STORIES IN MOTION",
          body: "Hero film, goal ticker and player story for Reels, TikTok and Stories.",
          meta: "VERTICAL / 03 FORMATS",
        },
        {
          ratio: "4:5",
          title: "THE MATCHDAY POSTER",
          body: "A feed-ready editorial card for Instagram and LinkedIn.",
          meta: "FEED / 01 FORMAT",
        },
        {
          ratio: "1:1",
          title: "THE RESULT CARD",
          body: "A compact full-time graphic made for a decisive score update.",
          meta: "SQUARE / 01 FORMAT",
        },
        {
          ratio: "16:9",
          title: "THE WIDE SCREEN",
          body: "Campaign presentation for digital screens and pitch rooms.",
          meta: "WIDESCREEN / 01 FORMAT",
        },
      ],
    },
    system: {
      kicker: "ARCHITECTURE & SOURCE CODE",
      title: "A CAMPAIGN YOU CAN COMPILE.",
      walkthroughLoop: "WALKTHROUGH · LOOP",
      studioWorkflow: "STUDIO WORKFLOW",
      compositionsLabel: "COMPOSITIONS",
      zodPropsLabel: "ZOD SCHEMA PROPS",
      canvasBadge: "LIVE VISUAL TIMELINE · 30FPS",
      renderBtn: "▶ RENDER MP4 · CLI / STUDIO",
      cloudEyebrow: "TRY THE REAL STUDIO",
      cloudTitle: "LAUNCH IN THE CLOUD.",
      cloudBodyPrefix:
        "Remotion Studio runs as a local dev server with full timeline editing, visual layer scrubbing, and MP4 rendering. Spin up an isolated cloud workspace in one click—then run ",
      cloudBodySuffix: ".",
      openCodespaces: "OPEN IN CODESPACES",
      openStackblitz: "OPEN IN STACKBLITZ",
      walkthroughHintPrefix: "Drop a 15–20s screen capture at ",
      walkthroughHintSuffix:
        " to replace this preview with a looping Studio walkthrough.",
      bottomTextPrefix:
        "The website imports the same React compositions used by Remotion Studio. Change a match event in the live controller, or batch-render a new film with ",
      bottomTextSuffix: ".",
      exploreSource: "EXPLORE SOURCE CODE",
    },
    footer: {
      tagline: "EVERY MOMENT. EVERY EMOTION. EVERY GAME.",
      credit: "SELF-INITIATED CAMPAIGN CONCEPT · BUILT FOR TILLSAMMANS",
    },
  },
  sv: {
    skipToContent: "Hoppa till innehåll",
    backToTopAria: "Beyond the Score, tillbaka till toppen",
    navAria: "Huvudnavigering",
    nav: {
      concept: "KONCEPT",
      assets: "MATERIAL",
      studio: "LIVE STUDIO",
      system: "SYSTEM",
      source: "KÄLLKOD ↗",
    },
    hero: {
      eyebrowNum: "CASE STUDY 01",
      eyebrowText: "EGENINITIERAD KAMPANJ",
      tagline: "VARJE ÖGONBLICK. VARJE KÄNSLA. VARJE MATCH.",
      intro:
        "Sportkommunikation fastnar ofta i antingen rena matchresultat eller resurskrävande filmproduktioner som tar veckor att ta fram. BEYOND THE SCORE förenar båda världarna: en rå, filmisk 40-sekunderskampanj som fångar nerv och mänsklig närvaro före, under och efter slutsignalen – kopplad till en kodbaserad mallmotor i Remotion som automatiskt genererar match- och spelarunikt innehåll över samtliga sociala kanaler på några minuter.",
      disciplines: [
        "CREATIVE DIRECTION",
        "VISUELL DESIGN",
        "MOTION",
        "GENERATIV AI",
        "INNEHÅLLSAUTOMATION",
      ],
      cta: "UTFORSKA CASET",
      filmTopline: "KAMPANJFILM / 40 SEK",
      filmLive: "01 — LIVE",
      filmCaptionLeft: "9:16 VERTIKAL MASTER",
      filmCaptionRight: "SPELA MED LJUD ↗",
    },
    concept: {
      kicker: "DET KREATIVA KONCEPTET",
      title: "SEKUNDERNA RUNT RESULTATET.",
      intro:
        "Sportkommunikation reduceras ofta till slutresultatet, eller bromsas av filmproduktioner som tar veckor. Den här kampanjen håller fast vid ögonblicken fansen faktiskt känner: tunnelfokus, ett sent avgörande och tystnaden på andra sidan.",
      ideaLabel: "IDÉN",
      ideaLine1: "EN FILM.",
      ideaLine2: "ETT KOMPLETT INNEHÅLLSSYSTEM.",
      storyboardAria: "Interaktiva filmkapitel",
      secUnit: "SEK",
      chapters: [
        { title: "IT STARTS HERE.", detail: "Tunnelseende. Händer. Andning." },
        {
          title: "EVERY SPRINT.",
          detail: "Explosiv rörelse och närkamp.",
        },
        { title: "MÅL.", detail: "En live-poäng vänder matchen." },
        {
          title: "FEEL EVERY SECOND.",
          detail: "Eufori, frustration och publiken.",
        },
        {
          title: "SYSTEMET.",
          detail: "Spelar- och matchmallar i rörelse.",
        },
        { title: "BEYOND THE SCORE.", detail: "Kampanjen signerar ut." },
      ],
    },
    art: {
      kicker: "ART DIRECTION",
      title: "BYGGD FÖR KVÄLLSMATCHEN.",
      lede: "Rått redaktionellt bildspråk lånat från 35mm-sportfoto: strålkastare, vått gräs, djupa skuggor och tydligt korn. Ett stramt system av färg och typografi håller ihop varje format som en och samma kampanj.",
      colorTitle: "FÄRG / KLICKA FÖR ATT KOPIERA",
      copiedSuffix: "kopierad",
      typeTitle: "TYPOGRAFI / TVÅ RÖSTER",
      portraitsEyebrow: "STUDIOPORTRÄTT",
      portraitsTitle: "LJUSET ÄR FRILÄGGNINGEN.",
      portraitsCopyPrefix:
        "Porträtten vilar mot Carbon Black. Remotion-mallarna kombinerar transparenta friläggningar och ",
      portraitsCopySuffix:
        " så att den belysta spelaren träder fram rent ur det mörka kortet.",
    },
    pipeline: {
      kicker: "AI-PRODUKTIONSPIPELINE",
      title: "REGISSERAD I LAGER.",
      lede: "Sju kontrollerade keyframes blev korta rörelseklipp, och ett specialskrivet ljudspår band ihop sekvensen. Varje verktyg hade en tydlig roll i art direction.",
      steps: [
        {
          tag: "01 / BILD",
          title: "NANO BANANA PRO",
          body: "Sju scenankare och två spelarporträtt delar ett låst 35mm-bildspråk.",
        },
        {
          tag: "02 / RÖRELSE",
          title: "GOOGLE FLOW / VEO",
          body: "Image-to-video-promptar adderar kameraenergi, slow motion, regn och publiktryck.",
        },
        {
          tag: "03 / LJUD",
          title: "FLOW MUSIC",
          body: "Ett 130 BPM, 40-sekunders ljudspår följer filmen från spänd puls till slutlig basträff.",
        },
      ],
      explorerEyebrow: "MATERIAL- & PROMPTUTFORSKARE",
      explorerTitle: "FRÅN BILDRUTA TILL FILM.",
      scenesTab: "SCENER / 07",
      portraitsTab: "PORTRÄTT / 02",
      keyframeCaption: "01 / KEYFRAME · PNG",
      motionCaption: "02 / RÖRELSEKLIPP · MP4",
      portraitCaption: "REDAKTIONELLT PORTRÄTT · PNG",
      imagePrompt: "BILDPROMPT",
      motionPrompt: "RÖRELSEPROMPT",
      copyBtn: "KOPIERA ↗",
      portraitNote:
        "Porträtt mot mörk bakgrund, skapat för de levande Remotion-mallarna.",
      portraitPrefix: "PORTRÄTT",
    },
    studio: {
      kicker: "INNEHÅLLSAUTOMATION & REMOTION-MOTOR",
      title: "LIVE SYSTEM STUDIO.",
      quote:
        "“En kreativ idé. Ett visuellt system. Oändliga innehållsvariationer.”",
      controllerTitle: "01 / LIVE DATAKONTROLL",
      resetBtn: "ÅTERSTÄLL DATA ↺",
      identity: "IDENTITET",
      homeTeam: "HEMMALAG",
      awayTeam: "BORTALAG",
      accentColor: "ACCENTFÄRG",
      addColor: "+ LÄGG TILL FÄRG",
      matchEvent: "MATCHHÄNDELSE",
      scorer: "MÅLSKYTT",
      minute: "MINUT",
      scoreBefore: "STÄLLNING FÖRE",
      scoreAfter: "STÄLLNING EFTER",
      playerStats: "SPELARE & STATISTIK",
      portrait: "PORTRÄTT",
      statLabel: "ETIKETT",
      statValue: "VÄRDE",
      zodValid: "ZOD GILTIG ✓",
      zodError: "SCHEMAFEL",
      previewTitle: "02 / FLERFORMATS LIVE-FÖRHANDSVISNING",
      play: "▶ SPELA",
      pause: "❚❚ PAUSA",
      frameLabel: "RUTA",
      previewHint: "ÄNDRA DATAT FÖR ATT UPPDATERA BILDRUTAN ↗",
    },
    execution: {
      kicker: "SOCIAL-FIRST UTFÖRANDE",
      title: "EN MATCH. VARJE FORMAT.",
      lede: "Samma matchdata driver varje komposition. Bildformaten ändras — kampanjspråket håller.",
      cards: [
        {
          ratio: "9:16",
          title: "STORIES I RÖRELSE",
          body: "Hero-film, målticker och spelarstory för Reels, TikTok och Stories.",
          meta: "VERTIKAL / 03 FORMAT",
        },
        {
          ratio: "4:5",
          title: "MATCHDAGSAFFISCHEN",
          body: "Ett flödesklart redaktionellt kort för Instagram och LinkedIn.",
          meta: "FLÖDE / 01 FORMAT",
        },
        {
          ratio: "1:1",
          title: "RESULTATKORTET",
          body: "En kompakt fulltidsgrafik gjord för ett avgörande mål.",
          meta: "KVADRAT / 01 FORMAT",
        },
        {
          ratio: "16:9",
          title: "BRED FORMATSKÄRM",
          body: "Kampanjpresentation för digitala skärmar och pitchrum.",
          meta: "WIDESCREEN / 01 FORMAT",
        },
      ],
    },
    system: {
      kicker: "ARKITEKTUR & KÄLLKOD",
      title: "EN KAMPANJ DU KAN KOMPILERA.",
      walkthroughLoop: "GENOMGÅNG · LOOP",
      studioWorkflow: "STUDIOARBETSFLÖDE",
      compositionsLabel: "KOMPOSITIONER",
      zodPropsLabel: "ZOD-SCHEMAPROPS",
      canvasBadge: "LIVE VISUELL TIDSLINJE · 30FPS",
      renderBtn: "▶ RENDERA MP4 · CLI / STUDIO",
      cloudEyebrow: "TESTA RIKTIGA STUDION",
      cloudTitle: "STARTA I MOLNET.",
      cloudBodyPrefix:
        "Remotion Studio körs som en lokal utvecklingsserver med full tidslinjeredigering, visuell lagerkontroll och MP4-rendering. Starta en isolerad molnmiljö med ett klick — och kör ",
      cloudBodySuffix: ".",
      openCodespaces: "ÖPPNA I CODESPACES",
      openStackblitz: "ÖPPNA I STACKBLITZ",
      walkthroughHintPrefix: "Lägg en 15–20s skärminspelning på ",
      walkthroughHintSuffix:
        " för att ersätta denna förhandsvisning med en loopande Studio-genomgång.",
      bottomTextPrefix:
        "Webbplatsen importerar exakt samma React-kompositioner som Remotion Studio. Ändra en matchhändelse i live-kontrollen, eller batch-rendera en ny film med ",
      bottomTextSuffix: ".",
      exploreSource: "UTFORSKA KÄLLKODEN",
    },
    footer: {
      tagline: "VARJE ÖGONBLICK. VARJE KÄNSLA. VARJE MATCH.",
      credit: "EGENINITIERAT KAMPANJKONCEPT · BYGGT FÖR TILLSAMMANS",
    },
  },
};
