export type Lang = "en" | "sv";

export type FieldKey =
  | "homeTeam"
  | "awayTeam"
  | "scorer"
  | "minute"
  | "minuteBefore"
  | "score"
  | "statLabel"
  | "statValue"
  | "accentColor";

export type Translation = {
  skipToContent: string;
  backToTopAria: string;
  navAria: string;
  langAria: string;
  nav: {
    concept: string;
    outputs: string;
    assets: string;
    studio: string;
    beatSync: string;
    system: string;
    source: string;
  };
  hero: {
    eyebrowNum: string;
    eyebrowText: string;
    tagline: string;
    intro: string;
    introSystem: string;
    authorLabel: string;
    authorName: string;
    disciplines: string[];
    ctaFilm: string;
    ctaStudio: string;
    ctaWalkthrough: string;
    ctaWalkthroughMeta: string;
    integrity: string;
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
    chapterAria: string;
    chapters: Array<{ title: string; detail: string }>;
  };
  beatSync: {
    kicker: string;
    title: string;
    lede: string;
    play: string;
    pause: string;
    position: string;
    listen: string;
    listening: string;
    fullscreen: string;
    exitFullscreen: string;
    changes: string;
    onBeat: string;
    average: string;
    versions: Record<
      "off" | "snap" | "repace" | "snap-repace",
      { name: string; what: string }
    >;
    timelineTitle: string;
    timelineLede: string;
    music: string;
    keyCut: string;
    keyJump: string;
    keyHit: string;
    keyBeat: string;
    note: string;
  };
  outputs: {
    kicker: string;
    title: string;
    lede: string;
    designedFor: string;
    download: string;
    watchAbove: string;
    noAudio: string;
    withAudio: string;
    renderNote: string;
    items: Record<
      string,
      { title: string; body: string; channel: string }
    >;
    postsTitle: string;
    postsNote: string;
    posts: Array<{ channel: string; lang: string; text: string }>;
  };
  art: {
    kicker: string;
    title: string;
    lede: string;
    colorTitle: string;
    copiedSuffix: string;
    copyAria: string;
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
    assetTypeAria: string;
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
    aiLabel: string;
    decisionsTitle: string;
    decisionLabels: {
      intent: string;
      beat: string;
      camera: string;
      edit: string;
      sound: string;
    };
    styleLockLabel: string;
  };
  demo: {
    kicker: string;
    title: string;
    lede: string;
    simulated: string;
    simulate: string;
    replay: string;
    reset: string;
    accent: string;
    openEditor: string;
    statusPre: (home: string, away: string, score: string, minute: string) => string;
    statusGoal: (scorer: string, minute: string, home: string, away: string, score: string) => string;
    statusReduced: string;
    outputLabels: { goal916: string; goal45: string; goal11: string };
    outputNotes: { goal916: string; goal45: string; goal11: string };
    honestNote: string;
    invalidNote: string;
    eventNote: string;
    loading: string;
  };
  studio: {
    kicker: string;
    title: string;
    quote: string;
    simulatedBadge: string;
    controllerTitle: string;
    resetBtn: string;
    identity: string;
    homeTeam: string;
    awayTeam: string;
    accentColor: string;
    addColor: string;
    pickColorAria: string;
    hexAria: string;
    removeColorAria: string;
    lowContrast: (ratio: string) => string;
    matchEvent: string;
    scorer: string;
    minuteBefore: string;
    minute: string;
    scoreBefore: string;
    scoreAfter: string;
    homeScoreAria: string;
    awayScoreAria: string;
    playerStats: string;
    portrait: string;
    statLabel: string;
    statValue: string;
    zodValid: string;
    zodError: string;
    lastValidNote: string;
    errors: Record<FieldKey, string>;
    goalIssue: Record<"no-change" | "more-than-one-goal" | "score-decreased", string>;
    previewTitle: string;
    formatAria: string;
    play: string;
    pause: string;
    playAria: string;
    pauseAria: string;
    prevFrameAria: string;
    nextFrameAria: string;
    startAria: string;
    speedAria: string;
    scrubAria: string;
    timelineAria: string;
    frameLabel: string;
    previewHint: string;
  };
  system: {
    kicker: string;
    title: string;
    walkthroughLoop: string;
    walkthroughAria: string;
    walkthroughCaption: string;
    studioWorkflow: string;
    illustrative: string;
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
    bottomTextPrefix: string;
    bottomTextSuffix: string;
    exploreSource: string;
  };
  footer: {
    tagline: string;
    createdBy: string;
    name: string;
    role: string;
    portfolio: string;
    github: string;
    credit: string;
  };
};

export const translations: Record<Lang, Translation> = {
  en: {
    skipToContent: "Skip to content",
    backToTopAria: "Beyond the Score, back to top",
    navAria: "Main navigation",
    langAria: "Language",
    nav: {
      concept: "CONCEPT",
      outputs: "OUTPUTS",
      assets: "ASSETS",
      studio: "LIVE STUDIO",
      beatSync: "BEAT SYNC",
      system: "SYSTEM",
      source: "SOURCE ↗",
    },
    hero: {
      eyebrowNum: "CASE STUDY 01",
      eyebrowText: "INDEPENDENT SPECULATIVE CAMPAIGN",
      tagline: "EVERY MOMENT. EVERY EMOTION. EVERY GAME.",
      intro:
        "A cinematic sports campaign meets a reusable production system. From AI-directed imagery to reactive motion and channel-ready content — in one creative process.",
      introSystem:
        "One match-data file drives every Remotion template, so a single goal becomes a story, a feed post and a square update without re-editing.",
      authorLabel: "CASE BY",
      authorName: "THOMAS RYNELL",
      disciplines: [
        "CREATIVE DIRECTION",
        "VISUAL DESIGN",
        "MOTION",
        "AI",
        "DEVELOPMENT",
      ],
      ctaFilm: "WATCH CAMPAIGN FILM",
      ctaStudio: "TRY LIVE STUDIO",
      ctaWalkthrough: "SEE HOW IT’S BUILT",
      ctaWalkthroughMeta: "STUDIO WALKTHROUGH · 45 S · SOUND ON",
      integrity:
        "Fictional clubs, players and match data. Imagery and motion are AI-generated. Not affiliated with any club, league or betting brand.",
      filmTopline: "CAMPAIGN FILM / 40 SEC",
      filmLive: "RENDERED IN YOUR BROWSER",
      filmCaptionLeft: "9:16 VERTICAL MASTER",
      filmCaptionRight: "PLAY WITH SOUND",
    },
    concept: {
      kicker: "THE CREATIVE CONCEPT",
      title: "THE SECONDS AROUND THE SCORE.",
      intro:
        "Sports communication is often reduced to the result. This campaign holds onto the moments fans actually feel: tunnel focus, a late winner, and the silence on the other side.",
      ideaLabel: "THE IDEA",
      ideaLine1: "ONE FILM.",
      ideaLine2: "A COMPLETE CONTENT SYSTEM.",
      storyboardAria: "Film chapters",
      secUnit: "SEC",
      chapterAria: "Play film from chapter",
      chapters: [
        { title: "IT STARTS HERE.", detail: "Tunnel vision. Hands. Breath." },
        { title: "EVERY SPRINT.", detail: "Explosive movement and contact." },
        { title: "GOAL.", detail: "The score turns the match." },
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
    beatSync: {
      kicker: "BEAT SYNC",
      title: "FOUR EDITS. ONE SOUNDTRACK.",
      lede: "The hero film can cut itself to its music. One setting in Remotion Studio finds the hits in the soundtrack and moves the edit onto them. Here are all four settings side by side, playing in step: turn on one version's sound, or open one full screen.",
      play: "PLAY ALL",
      pause: "PAUSE",
      position: "Position in the film",
      listen: "LISTEN",
      listening: "SOUND ON",
      fullscreen: "FULL SCREEN",
      exitFullscreen: "EXIT",
      changes: "Picture changes",
      onBeat: "Cuts on a hit",
      average: "Average shot",
      versions: {
        off: {
          name: "Off",
          what: "The hand-made cut, and the default.",
        },
        snap: {
          name: "Snap",
          what: "The same cuts, each moved up to 8 frames onto the nearest hit.",
        },
        repace: {
          name: "Re-pace",
          what: "A new edit planned from the music: cuts on the big hits, jump cuts where it is busy.",
        },
        "snap-repace": {
          name: "Snap + Re-pace",
          what: "Snap's cuts, with Re-pace's jump cuts and flashes inside the shots.",
        },
      },
      timelineTitle: "Where the picture changes",
      timelineLede: "Top row: the hits the beat detector finds in the soundtrack, taller for stronger. Below: every change of picture in each version. Click to jump there.",
      music: "Music",
      keyCut: "Cut between shots",
      keyJump: "Jump cut inside a shot",
      keyHit: "Flash on a graphic",
      keyBeat: "Strong hit in the music",
      note: "The brand reveal from 29.6 s has no cuts in any version. There the logo bounces on the bass: on hand-picked hits in Off, on the detected hits in the other three.",
    },
    outputs: {
      kicker: "FINISHED SOCIAL OUTPUTS",
      title: "ONE MATCH. EVERY FORMAT.",
      lede: "Rendered MP4s straight from the Remotion templates, using the same fictional match data as the film. Each card shows its format, length and the channel it is designed for.",
      designedFor: "DESIGNED FOR",
      download: "DOWNLOAD MP4",
      watchAbove: "WATCH ABOVE ↑",
      noAudio: "NO AUDIO",
      withAudio: "WITH SOUND",
      renderNote:
        "Rendered locally with npx remotion render (H.264). Designed-for channels are intended placements; nothing here has been published.",
      items: {
        "HeroFilm-9x16": {
          title: "HERO FILM",
          body: "The full 40-second campaign cut with soundtrack.",
          channel: "Reels · TikTok · Stories",
        },
        "GoalTicker-9x16": {
          title: "GOAL TICKER",
          body: "1–1 becomes 2–1: impact flash, rolling score, scorer and minute.",
          channel: "Stories · Reels · TikTok",
        },
        "GoalUpdate-4x5": {
          title: "GOAL UPDATE",
          body: "The same goal as a feed card, flipping at the same frame as the ticker.",
          channel: "Instagram · Facebook feed",
        },
        "PlayerOfTheMatch-9x16": {
          title: "PLAYER OF THE MATCH",
          body: "Editorial portrait with the scorer's match stats.",
          channel: "Stories · Reels",
        },
        "MatchdayPoster-4x5": {
          title: "MATCHDAY POSTER",
          body: "Fixture card with date, kickoff and venue in the violet variant.",
          channel: "Instagram · LinkedIn feed",
        },
        "ScoreGraphic-1x1": {
          title: "FULL-TIME RESULT",
          body: "A compact square result with the decisive goal.",
          channel: "Feed · X · LinkedIn",
        },
        "CasePresentation-16x9": {
          title: "CASE PRESENTATION",
          body: "Widescreen summary for screens and pitch decks.",
          channel: "Presentations · screens · YouTube",
        },
      },
      postsTitle: "SAMPLE POST COPY",
      postsNote:
        "Example captions written for the fictional fixture. Not published; no real engagement.",
      posts: [
        {
          channel: "INSTAGRAM · GOAL UPDATE",
          lang: "SV",
          text: "89'. Lindqvist. 2–1. Arenan exploderar — och tystnaden på andra sidan säger lika mycket. #BeyondTheScore",
        },
        {
          channel: "INSTAGRAM · GOAL UPDATE",
          lang: "EN",
          text: "89'. Lindqvist. 2–1. The arena erupts — and the silence on the other side says just as much. #BeyondTheScore",
        },
        {
          channel: "STORIES · MATCHDAY",
          lang: "SV",
          text: "Lördag 20:45. Arena Nord. Det börjar här.",
        },
        {
          channel: "STORIES · MATCHDAY",
          lang: "EN",
          text: "Saturday, 20:45. Arena Nord. It starts here.",
        },
      ],
    },
    art: {
      kicker: "ART DIRECTION",
      title: "BUILT FOR THE NIGHT GAME.",
      lede: "Raw editorial imagery borrows from 35mm sports photography: floodlights, wet turf, deep shadows, visible grain. A tight system of color and type keeps every format recognizably part of one campaign.",
      colorTitle: "COLOR / CLICK TO COPY",
      copiedSuffix: "copied",
      copyAria: "Copy",
      typeTitle: "TYPE / TWO VOICES",
      portraitsEyebrow: "STUDIO PORTRAITS · AI-GENERATED",
      portraitsTitle: "LIGHT IS THE CUTOUT.",
      portraitsCopyPrefix:
        "Portraits sit against Carbon Black. The Remotion templates pair transparent cutouts and ",
      portraitsCopySuffix:
        " to let the lit athlete emerge cleanly from the dark card.",
    },
    pipeline: {
      kicker: "AI PRODUCTION PIPELINE",
      title: "DIRECTED IN LAYERS.",
      lede: "Seven controlled keyframes became short motion clips, then a soundtrack tied the sequence together. Each tool had a defined role in the art direction.",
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
          body: "A 40-second soundtrack follows the film from tense pulse to the final bass hits that drive the brand reveal.",
        },
      ],
      explorerEyebrow: "ASSET & PROMPT EXPLORER",
      explorerTitle: "FROM FRAME TO FILM.",
      assetTypeAria: "Asset type",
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
      aiLabel: "AI-GENERATED",
      decisionsTitle: "CREATIVE DECISIONS",
      decisionLabels: {
        intent: "INTENT",
        beat: "EMOTIONAL BEAT",
        camera: "CAMERA",
        edit: "EDIT",
        sound: "SOUND",
      },
      styleLockLabel: "STYLE LOCK",
    },
    demo: {
      kicker: "ONE-CLICK REACTIVE DEMO",
      title: "ONE GOAL. THREE FORMATS.",
      lede: "The match is level in the 88th minute. Trigger the goal and the same match data updates the 9:16, 4:5 and 1:1 outputs at once — rendered live by the real Remotion templates.",
      simulated: "SIMULATED EVENT · FICTIONAL DATA · NOT A LIVE FEED",
      simulate: "SIMULATE A GOAL",
      replay: "REPLAY GOAL",
      reset: "RESET",
      accent: "ACCENT",
      openEditor: "OPEN ADVANCED EDITOR ↓",
      statusPre: (home, away, score, minute) =>
        `${minute} — ${home} ${score} ${away}. Ready to simulate.`,
      statusGoal: (scorer, minute, home, away, score) =>
        `Goal ${minute}, ${scorer}. ${home} ${score} ${away}. All three formats updated.`,
      statusReduced: "Reduced motion is on: outputs jump straight to the final frame.",
      outputLabels: {
        goal916: "9:16 · GOAL TICKER",
        goal45: "4:5 · GOAL UPDATE",
        goal11: "1:1 · GOAL UPDATE",
      },
      outputNotes: {
        goal916: "Stories / Reels",
        goal45: "Feed",
        goal11: "Square feed",
      },
      honestNote:
        "9:16 is the dedicated goal animation. 4:5 and 1:1 are the score template in goal mode, flipping at the same frame.",
      invalidNote:
        "The advanced editor currently has invalid data. The demo shows the last valid version.",
      eventNote:
        "The edited scores are not a single goal, so the outputs show the data exactly as entered.",
      loading: "Loading outputs…",
    },
    studio: {
      kicker: "CONTENT AUTOMATION & REMOTION ENGINE",
      title: "THE LIVE SYSTEM STUDIO.",
      quote:
        "“One creative idea. One visual system. Endless content variations.”",
      simulatedBadge: "SIMULATED DATA · NOT A LIVE FEED",
      controllerTitle: "01 / MATCH DATA CONTROLLER",
      resetBtn: "RESET DATA ↺",
      identity: "IDENTITY",
      homeTeam: "HOME TEAM",
      awayTeam: "AWAY TEAM",
      accentColor: "ACCENT COLOR",
      addColor: "+ ADD COLOR",
      pickColorAria: "Pick custom accent color",
      hexAria: "Custom hex color",
      removeColorAria: "Remove color",
      lowContrast: (ratio) =>
        `Low contrast: accent-coloured text on Carbon Black is ${ratio}:1 (large-text target 3:1).`,
      matchEvent: "MATCH EVENT",
      scorer: "SCORER",
      minuteBefore: "MINUTE BEFORE",
      minute: "GOAL MINUTE",
      scoreBefore: "SCORE BEFORE",
      scoreAfter: "SCORE AFTER",
      homeScoreAria: "home",
      awayScoreAria: "away",
      playerStats: "PLAYER & STATS",
      portrait: "PORTRAIT",
      statLabel: "LABEL",
      statValue: "VALUE",
      zodValid: "ZOD VALID ✓",
      zodError: "SCHEMA ERROR",
      lastValidNote: "Preview shows the last valid data until the errors are fixed.",
      errors: {
        homeTeam: "Required, max 24 characters.",
        awayTeam: "Required, max 24 characters.",
        scorer: "Required, max 24 characters.",
        minute: "Use a match minute such as 89' or 90+3'.",
        minuteBefore: "Use a match minute such as 88' or 90+3'.",
        score: "Whole numbers from 0 to 99.",
        statLabel: "Required, max 18 characters.",
        statValue: "Required, max 12 characters.",
        accentColor: "Use a 6-digit hex color such as #FF4D00.",
      },
      goalIssue: {
        "no-change": "Goal templates: score before and after are the same.",
        "more-than-one-goal": "Goal templates: more than one goal between before and after.",
        "score-decreased": "Goal templates: a score went down.",
      },
      previewTitle: "02 / MULTI-FORMAT PREVIEW",
      formatAria: "Preview format",
      play: "▶ PLAY",
      pause: "❚❚ PAUSE",
      playAria: "Play preview",
      pauseAria: "Pause preview",
      prevFrameAria: "Previous frame",
      nextFrameAria: "Next frame",
      startAria: "Jump to start",
      speedAria: "Playback speed",
      scrubAria: "Scrub timeline frame",
      timelineAria: "Mini Remotion Studio timeline",
      frameLabel: "FRAME",
      previewHint: "EDIT THE DATA TO CHANGE THE FRAME",
    },
    system: {
      kicker: "ARCHITECTURE & SOURCE CODE",
      title: "A CAMPAIGN YOU CAN COMPILE.",
      walkthroughLoop: "SCREEN RECORDING · REMOTION STUDIO",
      walkthroughAria:
        "Screen recording of Remotion Studio in four chapters. One match, one data object: the goal ticker plays. Same data, every format: the 4:5, 1:1, 4:5 matchday and 16:9 formats show the same match. Edit the data, not the design: the home team and accent colour are changed and the preview updates. Render to MP4: the render dialog opens. Ends on: One idea. One schema. Every format.",
      walkthroughCaption:
        "Recorded in Remotion Studio on this repository. The chapter titles and callouts are a Remotion composition too (StudioWalkthrough-16x10). Voiceover: Thomas Rynell’s own voice, generated with ElevenLabs (AI voice clone). Starts muted: turn the sound on in the player. Real-time recording, 45 s.",
      studioWorkflow: "STUDIO WORKFLOW",
      illustrative: "ILLUSTRATIVE UI · NOT A SCREEN CAPTURE",
      compositionsLabel: "COMPOSITIONS",
      zodPropsLabel: "ZOD SCHEMA PROPS",
      canvasBadge: "VISUAL TIMELINE · 30FPS",
      renderBtn: "▶ RENDER MP4 · CLI / STUDIO",
      cloudEyebrow: "TRY THE REAL STUDIO",
      cloudTitle: "LAUNCH IN THE CLOUD.",
      cloudBodyPrefix:
        "Remotion Studio runs as a local dev server with full timeline editing, visual layer scrubbing, and MP4 rendering. Open an isolated cloud workspace, then run ",
      cloudBodySuffix: ".",
      openCodespaces: "OPEN IN CODESPACES",
      openStackblitz: "OPEN IN STACKBLITZ",
      bottomTextPrefix:
        "The website imports the same React compositions used by Remotion Studio. Change a match event in the controller, or batch-render a new film with ",
      bottomTextSuffix: ".",
      exploreSource: "EXPLORE SOURCE CODE",
    },
    footer: {
      tagline: "EVERY MOMENT. EVERY EMOTION. EVERY GAME.",
      createdBy: "CREATED BY",
      name: "THOMAS RYNELL",
      role: "Creative direction, visual design, motion, AI & development",
      portfolio: "PORTFOLIO · RYNELL.ORG ↗",
      github: "SOURCE · GITHUB ↗",
      credit:
        "INDEPENDENT SPECULATIVE CASE · NOT COMMISSIONED · FICTIONAL TEAMS, PLAYERS AND DATA",
    },
  },
  sv: {
    skipToContent: "Hoppa till innehåll",
    backToTopAria: "Beyond the Score, tillbaka till toppen",
    navAria: "Huvudnavigering",
    langAria: "Språk",
    nav: {
      concept: "KONCEPT",
      outputs: "FORMAT",
      assets: "MATERIAL",
      studio: "LIVE STUDIO",
      beatSync: "BEAT SYNC",
      system: "SYSTEM",
      source: "KÄLLKOD ↗",
    },
    hero: {
      eyebrowNum: "CASE STUDY 01",
      eyebrowText: "FRISTÅENDE SPEKULATIV KAMPANJ",
      tagline: "VARJE ÖGONBLICK. VARJE KÄNSLA. VARJE MATCH.",
      intro:
        "En filmisk sportkampanj möter ett återanvändbart produktionssystem. Från AI-regisserat bildspråk till reaktiv motion och kanalanpassat innehåll — i en och samma kreativa process.",
      introSystem:
        "En och samma matchdatafil styr varje Remotion-mall, så att ett mål blir en story, ett flödesinlägg och en kvadratisk uppdatering utan omklippning.",
      authorLabel: "CASE AV",
      authorName: "THOMAS RYNELL",
      disciplines: [
        "CREATIVE DIRECTION",
        "VISUELL DESIGN",
        "MOTION",
        "AI",
        "UTVECKLING",
      ],
      ctaFilm: "SE KAMPANJFILMEN",
      ctaStudio: "TESTA LIVE STUDIO",
      ctaWalkthrough: "SE HUR DET ÄR BYGGT",
      ctaWalkthroughMeta: "STUDIOGENOMGÅNG · 45 S · MED LJUD",
      integrity:
        "Fiktiva lag, spelare och matchdata. Bild och rörelse är AI-genererade. Ingen koppling till någon klubb, liga eller något spelbolag.",
      filmTopline: "KAMPANJFILM / 40 SEK",
      filmLive: "RENDERAS I DIN WEBBLÄSARE",
      filmCaptionLeft: "9:16 VERTIKAL MASTER",
      filmCaptionRight: "SPELA MED LJUD",
    },
    concept: {
      kicker: "DET KREATIVA KONCEPTET",
      title: "SEKUNDERNA RUNT RESULTATET.",
      intro:
        "Sportkommunikation reduceras ofta till slutresultatet. Den här kampanjen håller fast vid ögonblicken fansen faktiskt känner: tunnelfokus, ett sent avgörande och tystnaden på andra sidan.",
      ideaLabel: "IDÉN",
      ideaLine1: "EN FILM.",
      ideaLine2: "ETT KOMPLETT INNEHÅLLSSYSTEM.",
      storyboardAria: "Filmkapitel",
      secUnit: "SEK",
      chapterAria: "Spela filmen från kapitel",
      chapters: [
        { title: "IT STARTS HERE.", detail: "Tunnelseende. Händer. Andning." },
        {
          title: "EVERY SPRINT.",
          detail: "Explosiv rörelse och närkamp.",
        },
        { title: "MÅL.", detail: "Resultatet vänder matchen." },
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
    beatSync: {
      kicker: "BEAT SYNC",
      title: "FYRA KLIPP. ETT SOUNDTRACK.",
      lede: "Hjältefilmen kan klippa sig själv efter musiken. En inställning i Remotion Studio hittar slagen i soundtracket och flyttar klippen till dem. Här spelas alla fyra inställningarna sida vid sida, i takt: slå på ljudet för en version, eller öppna en i helskärm.",
      play: "SPELA ALLA",
      pause: "PAUSA",
      position: "Position i filmen",
      listen: "LYSSNA",
      listening: "LJUD PÅ",
      fullscreen: "HELSKÄRM",
      exitFullscreen: "STÄNG",
      changes: "Bildbyten",
      onBeat: "Klipp på ett slag",
      average: "Snittlängd per bild",
      versions: {
        off: {
          name: "Av",
          what: "Det handgjorda klippet, och standardvalet.",
        },
        snap: {
          name: "Snap",
          what: "Samma klipp, vart och ett flyttat upp till 8 bildrutor till närmaste slag.",
        },
        repace: {
          name: "Re-pace",
          what: "Ett nytt klipp planerat utifrån musiken: klipp på de stora slagen, hoppklipp där det är intensivt.",
        },
        "snap-repace": {
          name: "Snap + Re-pace",
          what: "Snaps klipp, med Re-paces hoppklipp och blixtar inuti bilderna.",
        },
      },
      timelineTitle: "Där bilden byts",
      timelineLede: "Översta raden: slagen som taktdetektorn hittar i soundtracket, högre för starkare. Under: varje bildbyte i varje version. Klicka för att hoppa dit.",
      music: "Musik",
      keyCut: "Klipp mellan bilder",
      keyJump: "Hoppklipp inuti en bild",
      keyHit: "Blixt på en grafik",
      keyBeat: "Starkt slag i musiken",
      note: "Varumärkesavslutet från 29,6 s har inga klipp i någon version. Där studsar logotypen på basen: på handplockade slag i Av, på de upptäckta slagen i de tre andra.",
    },
    outputs: {
      kicker: "FÄRDIGA SOCIALA FORMAT",
      title: "EN MATCH. VARJE FORMAT.",
      lede: "Renderade MP4-filer direkt från Remotion-mallarna, med samma fiktiva matchdata som filmen. Varje kort visar format, längd och vilken kanal det är utformat för.",
      designedFor: "UTFORMAD FÖR",
      download: "LADDA NER MP4",
      watchAbove: "SE OVAN ↑",
      noAudio: "UTAN LJUD",
      withAudio: "MED LJUD",
      renderNote:
        "Renderat lokalt med npx remotion render (H.264). Kanalerna är tänkta placeringar; inget av detta har publicerats.",
      items: {
        "HeroFilm-9x16": {
          title: "HERO-FILM",
          body: "Hela 40-sekundersklippet med ljudspår.",
          channel: "Reels · TikTok · Stories",
        },
        "GoalTicker-9x16": {
          title: "MÅLTICKER",
          body: "1–1 blir 2–1: blixt, rullande siffror, målskytt och minut.",
          channel: "Stories · Reels · TikTok",
        },
        "GoalUpdate-4x5": {
          title: "MÅLUPPDATERING",
          body: "Samma mål som flödeskort, som slår om på samma bildruta som tickern.",
          channel: "Instagram- och Facebook-flöde",
        },
        "PlayerOfTheMatch-9x16": {
          title: "MATCHENS SPELARE",
          body: "Redaktionellt porträtt med målskyttens matchstatistik.",
          channel: "Stories · Reels",
        },
        "MatchdayPoster-4x5": {
          title: "MATCHDAGSAFFISCH",
          body: "Matchkort med datum, avspark och arena i den violetta varianten.",
          channel: "Instagram- och LinkedIn-flöde",
        },
        "ScoreGraphic-1x1": {
          title: "SLUTRESULTAT",
          body: "Ett kompakt kvadratiskt resultat med det avgörande målet.",
          channel: "Flöde · X · LinkedIn",
        },
        "CasePresentation-16x9": {
          title: "CASEPRESENTATION",
          body: "Bred sammanfattning för skärmar och pitchpresentationer.",
          channel: "Presentationer · skärmar · YouTube",
        },
      },
      postsTitle: "EXEMPEL PÅ INLÄGGSTEXT",
      postsNote:
        "Exempeltexter skrivna för den fiktiva matchen. Inte publicerade; inget verkligt engagemang.",
      posts: [
        {
          channel: "INSTAGRAM · MÅLUPPDATERING",
          lang: "SV",
          text: "89'. Lindqvist. 2–1. Arenan exploderar — och tystnaden på andra sidan säger lika mycket. #BeyondTheScore",
        },
        {
          channel: "INSTAGRAM · MÅLUPPDATERING",
          lang: "EN",
          text: "89'. Lindqvist. 2–1. The arena erupts — and the silence on the other side says just as much. #BeyondTheScore",
        },
        {
          channel: "STORIES · MATCHDAG",
          lang: "SV",
          text: "Lördag 20:45. Arena Nord. Det börjar här.",
        },
        {
          channel: "STORIES · MATCHDAG",
          lang: "EN",
          text: "Saturday, 20:45. Arena Nord. It starts here.",
        },
      ],
    },
    art: {
      kicker: "ART DIRECTION",
      title: "BYGGD FÖR KVÄLLSMATCHEN.",
      lede: "Rått redaktionellt bildspråk lånat från 35mm-sportfoto: strålkastare, vått gräs, djupa skuggor och tydligt korn. Ett stramt system av färg och typografi håller ihop varje format som en och samma kampanj.",
      colorTitle: "FÄRG / KLICKA FÖR ATT KOPIERA",
      copiedSuffix: "kopierad",
      copyAria: "Kopiera",
      typeTitle: "TYPOGRAFI / TVÅ RÖSTER",
      portraitsEyebrow: "STUDIOPORTRÄTT · AI-GENERERADE",
      portraitsTitle: "LJUSET ÄR FRILÄGGNINGEN.",
      portraitsCopyPrefix:
        "Porträtten vilar mot Carbon Black. Remotion-mallarna kombinerar transparenta friläggningar och ",
      portraitsCopySuffix:
        " så att den belysta spelaren träder fram rent ur det mörka kortet.",
    },
    pipeline: {
      kicker: "AI-PRODUKTIONSPIPELINE",
      title: "REGISSERAD I LAGER.",
      lede: "Sju kontrollerade keyframes blev korta rörelseklipp, och ett ljudspår band ihop sekvensen. Varje verktyg hade en tydlig roll i art direction.",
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
          body: "Ett 40-sekunders ljudspår följer filmen från spänd puls till de avslutande basträffarna som driver varumärkesavslutet.",
        },
      ],
      explorerEyebrow: "MATERIAL- & PROMPTUTFORSKARE",
      explorerTitle: "FRÅN BILDRUTA TILL FILM.",
      assetTypeAria: "Materialtyp",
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
      aiLabel: "AI-GENERERAD",
      decisionsTitle: "KREATIVA BESLUT",
      decisionLabels: {
        intent: "AVSIKT",
        beat: "KÄNSLOMÄSSIGT SLAG",
        camera: "KAMERA",
        edit: "KLIPP",
        sound: "LJUD",
      },
      styleLockLabel: "STILLÅS",
    },
    demo: {
      kicker: "REAKTIV DEMO MED ETT KLICK",
      title: "ETT MÅL. TRE FORMAT.",
      lede: "Matchen står lika i 88:e minuten. Utlös målet och samma matchdata uppdaterar 9:16, 4:5 och 1:1 samtidigt — renderat live av de riktiga Remotion-mallarna.",
      simulated: "SIMULERAD HÄNDELSE · FIKTIV DATA · INTE ETT LIVEFLÖDE",
      simulate: "SIMULERA MÅL",
      replay: "SPELA UPP MÅLET IGEN",
      reset: "ÅTERSTÄLL",
      accent: "ACCENT",
      openEditor: "ÖPPNA AVANCERAD EDITOR ↓",
      statusPre: (home, away, score, minute) =>
        `${minute} — ${home} ${score} ${away}. Redo att simulera.`,
      statusGoal: (scorer, minute, home, away, score) =>
        `Mål ${minute}, ${scorer}. ${home} ${score} ${away}. Alla tre format uppdaterade.`,
      statusReduced: "Reducerad rörelse är på: formaten hoppar direkt till sista bildrutan.",
      outputLabels: {
        goal916: "9:16 · MÅLTICKER",
        goal45: "4:5 · MÅLUPPDATERING",
        goal11: "1:1 · MÅLUPPDATERING",
      },
      outputNotes: {
        goal916: "Stories / Reels",
        goal45: "Flöde",
        goal11: "Kvadratiskt flöde",
      },
      honestNote:
        "9:16 är den dedikerade målanimationen. 4:5 och 1:1 är resultatmallen i målläge och slår om på samma bildruta.",
      invalidNote:
        "Den avancerade editorn har ogiltig data just nu. Demon visar den senaste giltiga versionen.",
      eventNote:
        "De redigerade siffrorna är inte ett enskilt mål, så formaten visar datan exakt som den är inmatad.",
      loading: "Laddar format…",
    },
    studio: {
      kicker: "INNEHÅLLSAUTOMATION & REMOTION-MOTOR",
      title: "LIVE SYSTEM STUDIO.",
      quote:
        "“En kreativ idé. Ett visuellt system. Oändliga innehållsvariationer.”",
      simulatedBadge: "SIMULERAD DATA · INTE ETT LIVEFLÖDE",
      controllerTitle: "01 / MATCHDATAKONTROLL",
      resetBtn: "ÅTERSTÄLL DATA ↺",
      identity: "IDENTITET",
      homeTeam: "HEMMALAG",
      awayTeam: "BORTALAG",
      accentColor: "ACCENTFÄRG",
      addColor: "+ LÄGG TILL FÄRG",
      pickColorAria: "Välj egen accentfärg",
      hexAria: "Egen hexfärg",
      removeColorAria: "Ta bort färg",
      lowContrast: (ratio) =>
        `Låg kontrast: accentfärgad text mot Carbon Black har ${ratio}:1 (mål för stor text 3:1).`,
      matchEvent: "MATCHHÄNDELSE",
      scorer: "MÅLSKYTT",
      minuteBefore: "MINUT FÖRE",
      minute: "MÅLMINUT",
      scoreBefore: "STÄLLNING FÖRE",
      scoreAfter: "STÄLLNING EFTER",
      homeScoreAria: "hemma",
      awayScoreAria: "borta",
      playerStats: "SPELARE & STATISTIK",
      portrait: "PORTRÄTT",
      statLabel: "ETIKETT",
      statValue: "VÄRDE",
      zodValid: "ZOD GILTIG ✓",
      zodError: "SCHEMAFEL",
      lastValidNote: "Förhandsvisningen visar senaste giltiga data tills felen är åtgärdade.",
      errors: {
        homeTeam: "Obligatoriskt, högst 24 tecken.",
        awayTeam: "Obligatoriskt, högst 24 tecken.",
        scorer: "Obligatoriskt, högst 24 tecken.",
        minute: "Ange en matchminut, t.ex. 89' eller 90+3'.",
        minuteBefore: "Ange en matchminut, t.ex. 88' eller 90+3'.",
        score: "Heltal från 0 till 99.",
        statLabel: "Obligatoriskt, högst 18 tecken.",
        statValue: "Obligatoriskt, högst 12 tecken.",
        accentColor: "Ange en 6-siffrig hexfärg, t.ex. #FF4D00.",
      },
      goalIssue: {
        "no-change": "Målmallar: ställningen före och efter är densamma.",
        "more-than-one-goal": "Målmallar: mer än ett mål mellan före och efter.",
        "score-decreased": "Målmallar: en siffra har minskat.",
      },
      previewTitle: "02 / FLERFORMATSFÖRHANDSVISNING",
      formatAria: "Förhandsvisningsformat",
      play: "▶ SPELA",
      pause: "❚❚ PAUSA",
      playAria: "Spela förhandsvisning",
      pauseAria: "Pausa förhandsvisning",
      prevFrameAria: "Föregående bildruta",
      nextFrameAria: "Nästa bildruta",
      startAria: "Gå till början",
      speedAria: "Uppspelningshastighet",
      scrubAria: "Dra i tidslinjen",
      timelineAria: "Mini-tidslinje för Remotion Studio",
      frameLabel: "RUTA",
      previewHint: "ÄNDRA DATAN FÖR ATT UPPDATERA BILDRUTAN",
    },
    system: {
      kicker: "ARKITEKTUR & KÄLLKOD",
      title: "EN KAMPANJ DU KAN KOMPILERA.",
      walkthroughLoop: "SKÄRMINSPELNING · REMOTION STUDIO",
      walkthroughAria:
        "Skärminspelning av Remotion Studio i fyra kapitel. En match, ett dataobjekt: målgrafiken spelas upp. Samma data, varje format: formaten 4:5, 1:1, 4:5 matchdag och 16:9 visar samma match. Ändra datan, inte designen: hemmalag och accentfärg ändras och förhandsvisningen uppdateras. Rendera till MP4: renderingsdialogen öppnas. Slutar med: En idé. Ett schema. Varje format.",
      walkthroughCaption:
        "Inspelad i Remotion Studio i det här repot. Kapitelrubrikerna och markeringarna är också en Remotion-komposition (StudioWalkthrough-16x10). Speakerröst: Thomas Rynells egen röst, genererad med ElevenLabs (AI-röstklon). Startar utan ljud: slå på ljudet i spelaren. Inspelning i realtid, 45 s.",
      studioWorkflow: "STUDIOARBETSFLÖDE",
      illustrative: "ILLUSTRATIV VY · INTE EN SKÄRMINSPELNING",
      compositionsLabel: "KOMPOSITIONER",
      zodPropsLabel: "ZOD-SCHEMAPROPS",
      canvasBadge: "VISUELL TIDSLINJE · 30FPS",
      renderBtn: "▶ RENDERA MP4 · CLI / STUDIO",
      cloudEyebrow: "TESTA RIKTIGA STUDION",
      cloudTitle: "STARTA I MOLNET.",
      cloudBodyPrefix:
        "Remotion Studio körs som en lokal utvecklingsserver med full tidslinjeredigering, visuell lagerkontroll och MP4-rendering. Öppna en isolerad molnmiljö och kör sedan ",
      cloudBodySuffix: ".",
      openCodespaces: "ÖPPNA I CODESPACES",
      openStackblitz: "ÖPPNA I STACKBLITZ",
      bottomTextPrefix:
        "Webbplatsen importerar exakt samma React-kompositioner som Remotion Studio. Ändra en matchhändelse i kontrollen, eller batch-rendera en ny film med ",
      bottomTextSuffix: ".",
      exploreSource: "UTFORSKA KÄLLKODEN",
    },
    footer: {
      tagline: "VARJE ÖGONBLICK. VARJE KÄNSLA. VARJE MATCH.",
      createdBy: "SKAPAD AV",
      name: "THOMAS RYNELL",
      role: "Creative direction, visuell design, motion, AI & utveckling",
      portfolio: "PORTFOLIO · RYNELL.ORG ↗",
      github: "KÄLLKOD · GITHUB ↗",
      credit:
        "FRISTÅENDE SPEKULATIVT CASE · INTE BESTÄLLT · FIKTIVA LAG, SPELARE OCH DATA",
    },
  },
};
