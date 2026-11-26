import React, { useState } from 'react';
import { Download, Play } from 'lucide-react';
import { CharacterBible } from './components/CharacterBible';
import { PilotPlayer } from './components/PilotPlayer';
import { ScriptAndBible } from './components/ScriptAndBible';
import { StoryboardSection } from './components/StoryboardSection';
import {
  CHARACTER_BIBLE,
  HERO_KEY_ART,
  PILOT_SCENES,
  PILOT_SCRIPT,
  SEASON_ROADMAP,
} from './data/pilotData';

export default function App() {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const activeScene =
    PILOT_SCENES.find((s) => currentTime >= s.startSec && currentTime < s.endSec) ??
    PILOT_SCENES[0];

  const handleJumpToScene = (sceneId: string) => {
    const target = PILOT_SCENES.find((s) => s.id === sceneId);
    if (!target) return;
    setCurrentTime(target.startSec);
    setIsPlaying(true);
    document.getElementById('pilot')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlayFromStart = () => {
    setCurrentTime(0);
    setIsPlaying(true);
    document.getElementById('pilot')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadPitchPack = () => {
    const lines: string[] = [
      'PORT MARROW — MINI ANIMATED SERIES PILOT PITCH PACK',
      '======================================================',
      'Episode 01: The Signal at Port Marrow',
      'Format: 2D Cel-Shaded & Gouache Limited Series (5 Episodes)',
      '',
      'LOGLINE',
      '-------',
      'When 17-year-old coastal watchkeeper Vera Lin intercepts her missing father’s callsign from a drowned lighthouse, she and her clockwork relay unit Mote row out into the minus-four tide to uncover an awakened acoustic network along the coast.',
      '',
      'PRINCIPAL CHARACTERS',
      '--------------------',
      ...CHARACTER_BIBLE.map(
        (c) => `- ${c.name} (${c.role}, ${c.ageOrModel}): ${c.bio}`,
      ),
      '',
      'PILOT SCENE BREAKDOWN',
      '---------------------',
      ...PILOT_SCENES.map(
        (s) => `0${s.index}. ${s.title} [${s.act}] (${s.location}) — ${s.directorNote}`,
      ),
      '',
      'SEASON ONE ROADMAP',
      '------------------',
      ...SEASON_ROADMAP.map(
        (e) => `Ep ${e.number}: ${e.title} (${e.runtime}) — ${e.logline}`,
      ),
      '',
      'PILOT TELEPLAY DRAFT',
      '--------------------',
      ...PILOT_SCRIPT.map((b) =>
        b.type === 'slug' ? `\n${b.text}\n` : b.type === 'character' ? `\n    ${b.text}` : b.text,
      ),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'port-marrow-pilot-pitch-pack.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F2F3F5]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#1A1D24] bg-[#08090B]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-display text-lg font-semibold tracking-tight text-[#F2F3F5]"
          >
            Port Marrow
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-[#A1A6B0] md:flex">
            <a
              href="#pilot"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F2F3F5]"
            >
              Screening Room
            </a>
            <a
              href="#storyboards"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F2F3F5]"
            >
              Storyboards
            </a>
            <a
              href="#characters"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F2F3F5]"
            >
              Characters
            </a>
            <a
              href="#script"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F2F3F5]"
            >
              Script & Bible
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={handleDownloadPitchPack}
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#E5A93B] px-4 py-2 text-xs font-semibold text-[#08090B] transition-colors hover:bg-[#F0BA54] focus-visible:outline-2 focus-visible:outline-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Pitch Pack</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Split-Screen Hero + Full-Width Production Strip */}
        <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-12 lg:pt-16">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            {/* Left Column: Typographic Hierarchy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-[#E5A93B]">
                Original Animated Mini-Series · Pilot Episode 01
              </p>
              <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.06] tracking-tight text-[#F2F3F5] sm:text-5xl lg:text-[3.5rem]">
                The Signal at Port Marrow
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A6B0] sm:text-lg">
                On a fogbound basalt coast where radio fails, seventeen-year-old tower keeper Vera Lin intercepts her missing father’s brass callsign from a sunken lighthouse—waking a network of dead beacons across the bay.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={handlePlayFromStart}
                  className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg bg-[#E5A93B] px-5 py-2.5 text-sm font-semibold text-[#08090B] transition-colors hover:bg-[#F0BA54] focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Play Pilot Episode</span>
                </button>
                <a
                  href="#script"
                  className="whitespace-nowrap shrink-0 text-sm font-medium text-[#D4D7DD] underline decoration-[#3A404D] underline-offset-4 transition-colors hover:text-[#F7D794] hover:decoration-[#E5A93B]"
                >
                  Read Pilot Teleplay
                </a>
              </div>
            </div>

            {/* Right Column: Matching-Height Key Art Frame */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#22252C] bg-[#111317]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_KEY_ART}
                    alt="North Headland Signal Tower overlooking twilight swells at Port Marrow"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] items-center justify-center bg-gradient-to-br from-[#17212E] to-[#0B0D11] p-8 text-center">
                    <span className="font-display text-2xl font-semibold text-[#E5A93B]">
                      Port Marrow — Episode 01 Key Art
                    </span>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5">
                  <p className="font-mono text-xs text-[#E5A93B]">
                    KEY ART 01 · NORTH HEADLAND WATCHTOWER
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Production Metrics Row */}
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-[#22252C] bg-[#111317] p-6 md:grid-cols-4">
            <div>
              <p className="text-xs text-[#8E94A0]">Playable Pilot Cut</p>
              <p className="mt-1 font-mono text-xl font-medium tabular-nums text-[#F2F3F5]">
                01:30 Interactive
              </p>
            </div>
            <div>
              <p className="text-xs text-[#8E94A0]">Story Structure</p>
              <p className="mt-1 font-mono text-xl font-medium tabular-nums text-[#F2F3F5]">
                6 Scenes / 3 Acts
              </p>
            </div>
            <div>
              <p className="text-xs text-[#8E94A0]">Visual Medium</p>
              <p className="mt-1 font-mono text-xl font-medium text-[#F2F3F5]">
                24fps Cel & Gouache
              </p>
            </div>
            <div>
              <p className="text-xs text-[#8E94A0]">Limited Series Order</p>
              <p className="mt-1 font-mono text-xl font-medium tabular-nums text-[#F2F3F5]">
                5 Episodes Total
              </p>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div className="overflow-hidden border-y border-[#1A1D24] bg-[#0B0C10] py-3">
          <div className="animate-marquee flex items-center gap-8 font-mono text-xs tracking-wider text-[#8E94A0]">
            <span>pilot episode 01</span>
            <span aria-hidden="true">·</span>
            <span>the signal at port marrow</span>
            <span aria-hidden="true">·</span>
            <span>animatic & final color passes</span>
            <span aria-hidden="true">·</span>
            <span>procedural web audio score</span>
            <span aria-hidden="true">·</span>
            <span>character & world bible</span>
            <span aria-hidden="true">·</span>
            <span>pilot episode 01</span>
            <span aria-hidden="true">·</span>
            <span>the signal at port marrow</span>
            <span aria-hidden="true">·</span>
            <span>animatic & final color passes</span>
            <span aria-hidden="true">·</span>
            <span>procedural web audio score</span>
            <span aria-hidden="true">·</span>
            <span>character & world bible</span>
          </div>
        </div>

        {/* Playable Animated Pilot Screening Room */}
        <PilotPlayer
          currentTime={currentTime}
          isPlaying={isPlaying}
          onTimeChange={setCurrentTime}
          onPlayingChange={setIsPlaying}
        />

        {/* Interactive Storyboards & Lightbox */}
        <StoryboardSection onJumpToScene={handleJumpToScene} />

        {/* Principal Cast & Character Turnarounds */}
        <CharacterBible />

        {/* Teleplay Script, Color Script & 5-Episode Season Roadmap */}
        <ScriptAndBible
          activeSceneId={activeScene.id}
          onJumpToScene={handleJumpToScene}
        />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#1A1D24] bg-[#08090B] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 text-xs text-[#8E94A0] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#F2F3F5]">Port Marrow</span>
            <span aria-hidden="true">·</span>
            <span>Mini Animated Series Pilot Project</span>
            <span aria-hidden="true">·</span>
            <span>Episode 01 Pitch & Screening Build</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-[#F2F3F5]">
              Back to Top
            </a>
            <button
              type="button"
              onClick={handleDownloadPitchPack}
              className="text-[#E5A93B] hover:text-[#F7D794]"
            >
              Export Pitch Pack (.txt)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
