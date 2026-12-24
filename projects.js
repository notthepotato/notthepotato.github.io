// Everything on the page comes from this file.
// Add, remove or reorder projects here; index.html doesn't need to change.
//
// tags: which pads on the board a project lights up (ids from `filters`).
// media.type: "img" (with src/alt), "pair" (two images side by side, in `items`), "gallery" (groups of
//   images with thumbnails and captions), "code" (text), or "fpga" (built-in drawing).
// wide: true gives a project the full page width, with its pictures above the text. body can be one
//   string or a list of paragraphs.
// In `featured`, stack items are read as a sentence ("Built with A, B and C."), so add "a"/"an" where it reads better.

const RAW = "https://raw.githubusercontent.com/notthepotato";
const GH = "https://github.com/notthepotato";

window.PORTFOLIO = {
  name: "notthepotato",
  github: GH,

  filters: [
    { id: "esp32", label: "ESP32" },
    { id: "rp2", label: "RP2040/2350", long: "RP2040 / RP2350" },
    { id: "fpga", label: "FPGA" },
    { id: "pcb", label: "PCB design" },
    { id: "klipper", label: "Klipper" },
    { id: "linux", label: "Linux" },
    { id: "cad", label: "3D CAD" },
    { id: "games", label: "Game dev" },
  ],

  featured: [
    {
      title: "Mini-Cyberdeck",
      lead: "A Raspberry Pi 5 deck in a waterproof case, with a terminal UI I wrote for it.",
      body:
        "It runs from two 12 V cells through a 5 V buck converter straight into the GPIO header. " +
        "The UI boots like a BIOS, then gives you system dashboards, a fan tachometer read off a GPIO pin, " +
        "network and Wi-Fi survey tools for my own network, a USB serial console for a Bus Pirate or ESP32, " +
        "a LoRa mesh page that chats through a Meshtastic T-Beam on USB, a chat page for VESPER (my Claude-powered " +
        "assistant, which runs on the deck), and a few desk tools. " +
        "It scales from a 40 × 12 terminal up to a full monitor.",
      stack: ["Python", "a Raspberry Pi 5", "lgpio for the fan tachometer", "a 3D-printed frame"],
      tags: ["linux", "cad"],
      links: [
        { label: "Try it in your browser", href: "cyberdeck/" },
        { label: "Code on GitHub", href: `${GH}/Mini-Cyberdeck` },
        { label: "Printables model", href: "https://www.printables.com/model/1882946-mini-cyber-deck" },
      ],
      media: {
        type: "img",
        src: `${RAW}/Mini-Cyberdeck/master/docs/IMG_3490.jpg`,
        alt: "The cyberdeck open on a desk: a 5-inch screen showing a BIOS-style boot list above a row of USB ports and a fan, and a red-backlit keyboard in the lid.",
        fit: "cover",
        position: "100% 50%",
        ratio: "8 / 9",
        caption: "The deck open on my desk, booting into CYBERDECK.",
      },
    },
    {
      title: "MeshBoost",
      lead: "My fork of the Meshtastic firmware for LILYGO T-Beam LoRa radios, tuned for fewer lost messages and longer battery life. It still talks to every stock node and the phone apps.",
      body: [
        "If a direct message can't get through, it waits in an outbox and goes out again as soon as the other node " +
          "is heard, and the phone flips it from failed to delivered. A DM to a node further away than the hop limit " +
          "gets exactly the hops it needs.",
        "On battery, a saver stretches broadcasts and GPS wake-ups as the charge drops, and the node learns how fast " +
          "its battery drains to estimate the time left. New OLED screens show each link's margin above the radio's " +
          "real decode floor, which makes aiming an antenna easy, and my cyberdeck can read and control all of it over USB.",
        "Stock firmware hands each incoming message to whichever connected app reads it first, so the phone app and a " +
          "computer can't both be connected without missing messages. MeshBoost gives every app its own copy, and shows " +
          "the cyberdeck what I type on the phone. It's built on Meshtastic's 2.8 development line with the upstream " +
          "fixes merged in.",
      ],
      stack: ["C++", "Meshtastic 2.8", "a LILYGO T-Beam (ESP32)", "LoRa", "PlatformIO", "GitHub Actions"],
      tags: ["esp32"],
      note: "Builds in GitHub Actions; not yet run on a real T-Beam.",
      links: [
        { label: "Code on GitHub", href: `${GH}/MeshBoost` },
        { label: "Latest firmware build", href: `${GH}/MeshBoost/releases/tag/firmware-latest` },
      ],
      media: {
        type: "img",
        src: `${RAW}/Mini-Cyberdeck/master/docs/08_mesh.png`,
        alt: "The cyberdeck's MESH page: a MeshBoost panel with link margin, signal and battery bars and saver, outbox and hop switches, a radio info panel, a node list with margin bars, and a chat with delivery ticks.",
        fit: "contain",
        ratio: "28 / 17",
        caption: "My cyberdeck's MESH page driving a MeshBoost node (a simulated one, for this screenshot).",
      },
    },
    {
      title: "VESPER",
      lead: "My own AI assistant. It lives on my cyberdeck, answers most things with a local model, calls Claude for the hard ones, and I can talk to it from my iPhone anywhere.",
      body: [
        "Say \"Hey Siri, Vesper\" and a Shortcut sends what I said over Tailscale to the deck, where the Claude Agent SDK " +
          "works out the answer and my phone reads it back. On the deck itself it has its own chat page in CYBERDECK.",
        "Every question goes to the cheapest thing that can answer it. The time and notes are plain code. Chat, weather " +
          "and my Klipper printers' status go to an abliterated Qwen3.5 running in Ollama on the deck, which is free and " +
          "works offline. Only questions that need the web or real smarts go to Claude, through the Agent SDK on my Pro " +
          "plan, so there's no API key to pay for.",
        "Its tools: weather, the time anywhere, a calculator that knows SI prefixes and parallel resistors (handy for " +
          "circuits homework), Wikipedia, the deck's own health, and my printers, which it can pause and resume. It sets " +
          "reminders, and it tells me on its own when a reminder is due or a print finishes or fails: on the deck with a " +
          "beep, and on my phone through ntfy.",
        "It's locked down on purpose: no shell and no files, only the tools I give it. Cancelling a print is never up " +
          "to a model; I have to say yes. The deck's page shows which brain answered each message.",
      ],
      stack: ["Python", "the Claude Agent SDK", "Ollama with Qwen3.5", "Starlette", "Tailscale", "an iPhone Shortcut", "a Raspberry Pi 5"],
      tags: ["linux", "klipper"],
      note: "Text, the iPhone Shortcut and push alerts work now. Voice on the deck itself comes next.",
      links: [
        { label: "Try it in your browser", href: "cyberdeck/" },
        { label: "Code on GitHub", href: `${GH}/Vesper` },
        { label: "The deck it runs on", href: `${GH}/Mini-Cyberdeck` },
      ],
      media: {
        type: "img",
        src: `${RAW}/Mini-Cyberdeck/master/docs/09_vesper.png`,
        alt: "The cyberdeck's VESPER page: a status panel with the VESPER logo, the brain mode and local model, and suggested questions, next to a chat where each reply is labelled instant, on-device or claude.",
        fit: "contain",
        ratio: "28 / 17",
        caption: "VESPER's page on my cyberdeck: each reply says who answered (models stubbed out for this screenshot).",
      },
    },
    {
      title: "DIY-Toaster",
      wide: true,
      lead: "The electronics for my protogen helmet: a power board I designed, its firmware, and a touchscreen controller that talks to everything over ESP-NOW.",
      body: [
        "ToasterPDP is the power board. A TI LM61495 buck regulator turns the battery pack (4 to 36 V in) into 5 V at up to 10 A, " +
          "behind reverse-polarity protection on its own IC, with current sensing on both the battery and 5 V sides. " +
          "It breaks out headers for fans, I²C, serial and NeoPixels, and a XIAO ESP32-C6 plugs straight into it.",
        "The XIAO's firmware runs a fuel gauge that counts amp-hours and corrects itself against the battery voltage, estimates " +
          "time remaining, drives a 25 kHz PWM fan, and raises warnings for low battery, over-current and over-temperature " +
          "over USB, a serial header and ESP-NOW.",
        "PROTO//DECK is the controller, on a 7-inch ESP32-S3 CrowPanel touchscreen. It boots with a CRT flash, a BIOS-style " +
          "hardware check and a real radio sweep, then finds the helmet, the power board and any other nodes over ESP-NOW. " +
          "Its pages cover node discovery, face animations, live voltage and current charts, twelve LED effect presets, " +
          "a full terminal (also over USB serial) and system settings. Everything talks ProtoLink, a small packet protocol " +
          "I wrote for it, and the helmet side is a drop-in patch for NCPlyn's ProtoESP.",
      ],
      stack: ["C++", "a XIAO ESP32-C6", "an ESP32-S3 CrowPanel", "ESP-NOW", "LVGL", "NCPlyn's ProtoESP"],
      tags: ["pcb", "esp32"],
      note: "The controller and power-board firmware have been tested in a simulator, which is where these screenshots come from. First runs on the real hardware are next.",
      links: [
        { label: "Code and board files on GitHub", href: `${GH}/DIY-Toaster` },
        { label: "Schematic (PDF)", href: `${GH}/DIY-Toaster/blob/master/PCB%20stuff/BMS-Power%20Supply/Schematic/Schematic.pdf` },
        { label: "PCB layout PDFs", href: `${GH}/DIY-Toaster/tree/master/PCB%20stuff/BMS-Power%20Supply/PCB%20Layout` },
        { label: "Bill of materials", href: `${GH}/DIY-Toaster/blob/master/Parts/Proot%20PDP/Proot%20test%20board%20BOM.ods` },
        { label: "PROTO//DECK documentation", href: `${GH}/DIY-Toaster/tree/master/ProtoDeck-Suite` },
      ],
      media: {
        type: "gallery",
        groups: [
          {
            label: "ToasterPDP power board",
            items: [
            { src: "img/toaster/pdp-renders.jpg", thumb: "img/toaster/thumbs/pdp-renders.jpg", caption: "3D renders of the top and bottom of the board.", alt: "3D renders of the ToasterPDP board side by side: the top with labelled headers and a protogen drawn in the silkscreen, the bottom with a large power inductor and the text Designed by notthepotato." },
            { src: "img/toaster/schematic.png", thumb: "img/toaster/thumbs/schematic.jpg", caption: "The schematic: the 4–36 V to 5 V buck regulator, reverse-polarity protection, current sensing and headers.", alt: "Schematic sheet with blocks for the LM61495 5 V regulator, pins and headers, reverse-polarity protection, input and output current sensing, and a XIAO ESP32-C6 pinout." },
            { src: "img/toaster/top-layer.png", thumb: "img/toaster/thumbs/top-layer.jpg", caption: "Top copper layer.", alt: "The board's top copper layer, drawn in red." },
            { src: "img/toaster/bottom-layer.png", thumb: "img/toaster/thumbs/bottom-layer.jpg", caption: "Bottom copper layer.", alt: "The board's bottom copper layer, drawn in blue." },
            ],
          },
          {
            label: "PROTO//DECK controller",
            items: [
            { src: "img/toaster/overview.png", thumb: "img/toaster/thumbs/overview.jpg", caption: "All six controller pages at a glance.", alt: "Six PROTO//DECK screens in a grid: nodes, control, power, FX presets, terminal and system." },
            { src: "img/toaster/boot-sequence.gif", thumb: "img/toaster/thumbs/boot-sequence.jpg", caption: "The boot sequence: CRT flash, BIOS-style hardware check, radio sweep and logo.", alt: "Animation of the PROTO//DECK boot: a CRT flash, a scrolling hardware check, a radio sweep listing nodes, and the logo." },
            { src: "img/toaster/1-nodes.png", thumb: "img/toaster/thumbs/1-nodes.jpg", caption: "Nodes: a channel sweep finds the helmet and other ESP-NOW nodes.", alt: "Nodes: a channel sweep finds the helmet and other ESP-NOW nodes." },
            { src: "img/toaster/2-control.png", thumb: "img/toaster/thumbs/2-control.jpg", caption: "Control: face animations, plus visor, ear and fan levels.", alt: "Control: face animations, plus visor, ear and fan levels." },
            { src: "img/toaster/3-power.png", thumb: "img/toaster/thumbs/3-power.jpg", caption: "Power: live voltage, current, power and temperature from the helmet.", alt: "Power: live voltage, current, power and temperature from the helmet." },
            { src: "img/toaster/3b-power-toasterpdp.png", thumb: "img/toaster/thumbs/3b-power-toasterpdp.jpg", caption: "Power, connected to the ToasterPDP board, with its battery gauge.", alt: "Power, connected to the ToasterPDP board, with its battery gauge." },
            { src: "img/toaster/4-fx.png", thumb: "img/toaster/thumbs/4-fx.jpg", caption: "FX: twelve LED effect presets with a live preview.", alt: "FX: twelve LED effect presets with a live preview." },
            { src: "img/toaster/5-terminal.png", thumb: "img/toaster/thumbs/5-terminal.jpg", caption: "Terminal: the same command line that's available over USB serial.", alt: "Terminal: the same command line that's available over USB serial." },
            { src: "img/toaster/5b-terminal-keyboard.png", thumb: "img/toaster/thumbs/5b-terminal-keyboard.jpg", caption: "Terminal with the on-screen keyboard.", alt: "Terminal with the on-screen keyboard." },
            { src: "img/toaster/6-system.png", thumb: "img/toaster/thumbs/6-system.jpg", caption: "System: backlight, sleep, radio channel and board info.", alt: "System: backlight, sleep, radio channel and board info." },
            { src: "img/toaster/boot-1-bios.png", thumb: "img/toaster/thumbs/boot-1-bios.jpg", caption: "Boot, step 1: the BIOS-style hardware check.", alt: "Boot, step 1: the BIOS-style hardware check." },
            { src: "img/toaster/boot-2-sweep.png", thumb: "img/toaster/thumbs/boot-2-sweep.jpg", caption: "Boot, step 2: sweeping the radio channels for nodes.", alt: "Boot, step 2: sweeping the radio channels for nodes." },
            { src: "img/toaster/boot-3-logo.png", thumb: "img/toaster/thumbs/boot-3-logo.jpg", caption: "Boot, step 3: the logo reveal.", alt: "Boot, step 3: the logo reveal." },
            ],
          },
        ],
      },
    },
    {
      title: "CYD Human Detector",
      lead: "A standalone radar scope that shows where people are, built from an ESP32 touchscreen board and a 24 GHz radar.",
      body:
        "It tracks up to three people by distance and angle. A tracker turns the radar's jittery reports into steady, " +
        "numbered people: it smooths their movement, keeps their numbers when they cross paths, and hides echoes. " +
        "Filter levels run from everything the radar sees to only clear movement, like the modes on a car's radar " +
        "detector. Field calibration goes further: carry it around the place once, and it works out which filters " +
        "stop it from showing people who aren't there. Settings are on the touch screen and in a web app the board " +
        "serves itself. Updates install over Wi-Fi or from an SD card, and one that doesn't start rolls back.",
      note: "Every change is tested automatically in an ESP32 emulator with a simulated radar.",
      stack: ["C++", "PlatformIO", "an ESP32-2432S028R", "an RD-03D or LD2450 radar", "a JavaScript web app", "GitHub Actions"],
      tags: ["esp32"],
      links: [
        { label: "Try it in your browser", href: "human-detector/" },
        { label: "Code on GitHub", href: `${GH}/cyd-human-detector` },
      ],
      media: {
        type: "gallery",
        groups: [
          {
            label: "On the screen",
            items: [
            { src: `${RAW}/cyd-human-detector/master/docs/images/radar.gif`, thumb: `${RAW}/cyd-human-detector/master/docs/images/radar-3-people.png`, caption: "Three simulated people run through the real tracker, drawn by the firmware's own rendering code.", alt: "Animated radar screen: three numbered dots walk in from the far edge leaving fading trails while the people list updates." },
            { src: `${RAW}/cyd-human-detector/master/docs/images/radar-zones.png`, thumb: `${RAW}/cyd-human-detector/master/docs/images/radar-zones.png`, caption: "Zones: an alert zone at a doorway and an ignore zone over a fan.", alt: "Radar screen with a red hatched alert zone holding one person and a grey ignore zone." },
            { src: `${RAW}/cyd-human-detector/master/docs/images/settings-filtering.png`, thumb: `${RAW}/cyd-human-detector/master/docs/images/settings-filtering.png`, caption: "Filter levels, from off to max, and the individual filters below them.", alt: "Filtering page with the level set to High and a list of individual filters." },
            { src: `${RAW}/cyd-human-detector/master/docs/images/field-cal-3.png`, thumb: `${RAW}/cyd-human-detector/master/docs/images/field-cal-3.png`, caption: "The result of a field calibration, here from a simulated walk.", alt: "Field calibration result: fewer false people, the share of time a friend shows, and Discard and Keep buttons." },
            { src: `${RAW}/cyd-human-detector/master/docs/images/wifi-qr.png`, thumb: `${RAW}/cyd-human-detector/master/docs/images/wifi-qr.png`, caption: "Scan the QR code to join the detector's hotspot.", alt: "QR code beside the hotspot's name, password and web address." },
            ],
          },
          {
            label: "Web app",
            items: [
            { src: `${RAW}/cyd-human-detector/master/docs/images/web-live.png`, thumb: `${RAW}/cyd-human-detector/master/docs/images/web-live.png`, caption: "The live radar view on a phone.", alt: "Phone page with a live radar, nearest distance, people and visit counts." },
            { src: `${RAW}/cyd-human-detector/master/docs/images/web-zones.png`, thumb: `${RAW}/cyd-human-detector/master/docs/images/web-zones.png`, caption: "Drawing zones by dragging on the radar.", alt: "Phone page with two zones drawn on the radar and listed below it." },
            ],
          },
        ],
      },
    },
    {
      title: "PicoRV Lab",
      lead: "Practice RISC-V assembly on the real RISC-V core of a Raspberry Pi Pico 2 W, from a web page the Pico serves itself.",
      body:
        "Core 0 (Arm) runs Wi-Fi, the web server and the debugger. Core 1 is switched to its Hazard3 RISC-V core " +
        "at runtime and runs your program in user mode, fenced in by the PMP, so a bad pointer gives you an " +
        "explained fault instead of a crashed board. Single-step and back-step work by decoding each instruction " +
        "and planting breakpoints, because Hazard3 has no hardware single-step. " +
        "Without a Pico, the same page runs your program in its own simulator, checked against QEMU, and has exercises that check your code.",
      stack: ["C", "the Pico SDK", "RISC-V assembly", "WebSockets", "a JavaScript front end"],
      tags: ["rp2"],
      links: [
        { label: "Try it in your browser", href: "picorv-lab/" },
        { label: "Code on GitHub", href: `${GH}/picorv-lab` },
      ],
      media: {
        type: "code",
        caption: "A program you could run on it. Venus-style ecalls work as they do in Venus.",
        text: [
          "# add up 1..10 on the Hazard3 core",
          "    li   t0, 0          # sum",
          "    li   t1, 1          # i",
          "    li   t2, 11",
          "loop:",
          "    add  t0, t0, t1",
          "    addi t1, t1, 1",
          "    bne  t1, t2, loop",
          "",
          "    mv   a1, t0",
          "    li   a0, 1          # print_int",
          "    ecall",
          "    li   a0, 10         # exit",
          "    ecall",
        ].join("\n"),
      },
    },
    {
      title: "THE BIOS Deck",
      lead: "A tiny USB macro pad that gets you into the BIOS.",
      body:
        "Pick the PC's brand on the OLED with the rotary encoder, press it and restart the PC. The Deck shows up as a " +
        "USB keyboard, notices the restart by watching how it's found on USB, and then taps that brand's setup key " +
        "until you stop it, so you don't miss the window. While it waits, nothing gets typed into the running system. " +
        "I designed the board in Altium around an RP2040-Zero, with an OLED, an encoder, two Cherry MX switches " +
        "and broken-out GPIO for later.",
      stack: ["Altium Designer", "an RP2040-Zero", "C", "TinyUSB", "an I²C OLED"],
      tags: ["pcb", "rp2"],
      note: "The firmware is tested in an RP2040 emulator with a simulated PC, display and knob, but not yet on a real board.",
      links: [
        { label: "Try it in your browser", href: "bios-deck/" },
        { label: "Board files and firmware on GitHub", href: `${GH}/THE-Bios-Deck` },
      ],
      media: {
        type: "img",
        src: `${RAW}/THE-Bios-Deck/master/docs/Top-View.png`,
        alt: "3D render of the top of the BIOS Deck Lite PCB: an RP2040-Zero footprint, a rotary encoder and two key switches, with silkscreen labels for SDA, SCL, 3V3, 5V and GND.",
        fit: "contain",
        ratio: "4 / 3",
        caption: "Top of the BIOS Deck Lite v1.0 board.",
      },
    },
    {
      title: "Game-driven buck converter",
      lead: "An FPGA game that decides whether a switching regulator stays on.",
      body:
        "On a DE2-115 board (Cyclone IV E), a Flappy Bird-style game runs on a VGA monitor while the FPGA also " +
        "drives a buck converter. Keep flying and the output holds; crash and it drops out or goes unstable. " +
        "The output voltage is read back through an ADC and drawn on the same screen as the score. " +
        "It works end to end on the board.",
      stack: ["Verilog", "Quartus", "a DE2-115 (Cyclone IV E)", "VGA", "an ADC", "a buck converter"],
      tags: ["fpga"],
      note: "Team project for my digital logic lab, so there's no public repo.",
      links: [],
      media: {
        type: "fpga",
        caption: "Illustration of the game screen. The real one runs on a VGA monitor.",
      },
    },
    {
      title: "AFC Spool Suite",
      lead: "Add-ons for the Armored Turtle filament changer on Klipper, installed with one script.",
      body:
        "When a spool runs out, it keeps printing until the end of the filament reaches the toolhead and then " +
        "loads a backup lane, instead of pulling a metre of filament back out. Backup lanes can pick themselves by " +
        "material and color, Spoolman asks which spool you just loaded, and a neon KlipperScreen panel shows every " +
        "lane. A Windows tool syncs the lanes into PrusaSlicer. If an AFC update changes something the suite hooks " +
        "into, it switches itself off and AFC carries on as normal.",
      stack: ["Python", "Klipper", "Moonraker", "KlipperScreen", "Spoolman"],
      tags: ["klipper"],
      links: [{ label: "Code on GitHub", href: `${GH}/AFC-Spool-Suite` }],
      media: {
        type: "img",
        src: `${RAW}/AFC-Spool-Suite/master/docs/images/panel_mockup.png`,
        alt: "KlipperScreen spool panel: four lane tiles showing filament color, material, grams left and status (finishing, ready, low), with buttons for finishing spools, unloading and the spool menu.",
        fit: "contain",
        ratio: "5 / 3",
        caption: "Mockup of the KlipperScreen spool panel in the default neon theme.",
      },
    },
    {
      title: "Pirate Audio Bluetooth",
      lead: "Turns a Raspberry Pi with a Pirate Audio board into Bluetooth headphones for an iPhone, and a music player of its own.",
      body:
        "The Pi's screen shows the song and album art, and the four buttons drive both the phone and a menu for " +
        "the Pi's own library. A web page handles uploading and downloading music and checks Apple Music playlists " +
        "against what's on the Pi. If the Pi can't find a Wi-Fi network it knows, it starts its own hotspot so you " +
        "can always get back in. One script installs it, and another undoes exactly what it changed.",
      stack: ["Python", "BlueZ", "BlueALSA", "Mopidy", "NetworkManager"],
      tags: ["linux"],
      links: [{ label: "Code on GitHub", href: `${GH}/pirate-audio-bluetooth` }],
      media: {
        type: "img",
        src: `${RAW}/pirate-audio-bluetooth/master/docs/screens.png`,
        alt: "Eight screens from the add-on: now playing with album art, the music menu, song list, connecting, a pairing code, the info screen, and a volume overlay.",
        fit: "contain",
        ratio: "15 / 8",
        caption: "Screens from the Pirate Audio's display.",
      },
    },
  ],

  more: [
    {
      title: "Switchover",
      href: `${GH}/project-switchover`,
      about:
        "A USB stick that moves files, browser data, Wi-Fi networks, settings and an app list from Windows to Linux, " +
        "and doubles as a multi-ISO boot stick with its own GRUB menu. Every change is tested on real NTFS disk images and " +
        "by booting the stick in an emulated PC, with Secure Boot too. It hasn't run on real hardware yet.",
      stack: ["Python", "GRUB", "Secure Boot"],
      tags: ["linux"],
    },
    {
      title: "Road Scanner",
      href: `${GH}/IOS-Police-Scanner`,
      try: { label: "Use the camera alerts in your browser", href: "road-scanner/" },
      about:
        "An iPhone app that speaks alerts for mapped speed and plate-reader cameras through CarPlay, paired with an " +
        "ESP32 sensor that listens for police Bluetooth gear and logs it to SD. GitHub Actions builds both the app " +
        "and the firmware, so no Mac is needed.",
      stack: ["SwiftUI", "C++", "ESP32", "Bluetooth LE", "GitHub Actions"],
      tags: ["esp32"],
    },
    {
      title: "Wearable PB2",
      href: `${GH}/Wearable-PB2`,
      try: { label: "Try it in your browser", href: "wearable-pb2/" },
      about:
        "A wrist computer for the PocketBeagle 2 that needs no phone: a clock, step counter, timer and stopwatch, " +
        "and any script dropped in a folder becomes an app. Tested in simulation, not yet on a real board.",
      stack: ["C", "Linux", "a PocketBeagle 2", "an I²C OLED"],
      tags: ["linux"],
    },
    {
      title: "STM8 SWIM programmer",
      href: `${GH}/STM8-Motoron-firmware-dumper-`,
      about:
        "A port of esp-stlink to the ESP32-S3 in an M5 Cardputer, so stm8flash can read STM8 chips over SWIM " +
        "without an ST-Link. Every cycle-counted timing constant was re-timed for the faster chip, and one command " +
        "dumps the whole chip. Tested against a simulated STM8, not yet a real one.",
      stack: ["C++", "ESP32-S3", "PlatformIO"],
      tags: ["esp32"],
    },
    {
      title: "GBS-Models",
      href: `${GH}/GBS-Models`,
      about: "3D models I've made or collected, including parts for Teensy 4.1 and PocketBeagle boards.",
      stack: ["3D CAD"],
      tags: ["cad"],
    },
    {
      title: "Verilog-Code-Base",
      href: `${GH}/Verilog-Code-Base`,
      about: "Labs and homework from my digital logic class.",
      stack: ["Verilog", "SystemVerilog"],
      tags: ["fpga"],
    },
    {
      title: "CPP-Code-Base",
      href: `${GH}/CPP-Code-Base`,
      about: "C++ coursework, plus snippets from earlier Arduino projects.",
      stack: ["C++"],
      tags: [],
    },
  ],

  bench: [
    {
      title: "Voron Trident and Delta Flyer",
      about:
        "A Voron Trident I built myself, now moving to a BTT Kraken board with 48 V motor power, and a Delta Flyer. " +
        "Both run Klipper, and one of them feeds from an AFC Box Turtle filament changer.",
      stack: ["Klipper", "A4T toolhead", "BTT Kraken"],
      tags: ["klipper"],
    },
    {
      title: "Hybrid thermal night-vision goggles",
      about:
        "A cheap, mostly DIY thermal and night-vision hybrid for a dark indoor airsoft field, using microcontrollers " +
        "I already have and a housing I'm modeling myself.",
      stack: ["Microcontrollers", "Thermal imaging", "3D CAD"],
      tags: ["cad"],
    },
    {
      title: "Jarvis",
      about: "An assistant that works anywhere, not just at home, running on a Raspberry Pi 5 with Claude as the backend.",
      stack: ["Raspberry Pi 5", "Claude"],
      tags: ["linux"],
    },
    {
      title: "SYSTEM OVERRIDE",
      about:
        "A Roblox FPS where every player picks one hack, like a wall hack or an aimbot, as their ability. " +
        "The teams are KERNEL and DAEMON.",
      stack: ["Roblox Studio", "Luau"],
      tags: ["games"],
    },
    {
      title: "EAT THE WORLD",
      about: "A Roblox simulator where you start tiny and grow by eating bigger and bigger things, zone by zone, up to whole universes.",
      stack: ["Roblox Studio", "Luau"],
      tags: ["games"],
    },
    {
      title: "WWII tank combat",
      about:
        "A team Roblox game in the style of War Thunder. I'm building the tank side: switchable arcade and " +
        "realistic modes, and module damage with an X-ray hit cam.",
      stack: ["Roblox Studio", "Luau"],
      tags: ["games"],
    },
  ],
};
