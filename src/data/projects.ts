import type { Project } from "../types/projects";
import capstone from "../app/assets/projects/capstone.webp";
import metrohedron from "../app/assets/projects/metrohedron.webp";
import ultrasonicEyes from "../app/assets/projects/ultrasonic-eyes.webp";

export const projects: Project[] = [
  
  {
    id: "sixers",
    title: "LeWatch",
    tagline: "Tells Sixers fans when a game is worth watching",
    summary:
      "A mobile app that sends a push notification when a Sixers game gets good (or terrible): a close finish, a blowout, or a player catching fire. A scheduled job checks live scores every minute, but only around game time, and each alert is only ever sent once. I built this due to a general frustration with notifications on my phone, particularly from sports apps. This app sends notifications based on my own criteria which reduces noise and helps me quickly determine whether I should turn the game on. Future plans include user-customized notifications, so everyone can build their own set of criteria. Access to the TestFlight version of the app is coming very soon.",
    date: "3/2026",
    tech: ["React Native", "Expo", "TypeScript", "Supabase", "Postgres"],
    featured: true,
  },

  {
    id: "plauly",
    title: "Plauly",
    tagline: "Finds the right playlist for any song",
    summary:
      "Paste in a Spotify track and Plauly recommends which of your playlists it belongs in. Spotify retired its audio-analysis endpoints, so I wrote a scoring algorithm that weighs artist overlap, genre and popularity instead. Spotify limits access to 5 users, so if you want to try it out, let me know.",
    date: "4/2026",
    tech: ["Next.js", "TypeScript", "Spotify Web API", "OAuth 2.0"],
    links: [
      { label: "live app", href: "https://plauly.vercel.app" },
      { label: "github", href: "https://github.com/danielrosenthal0/playlist" },
    ],
    featured: true,
  },
  {
    id: "metrohedron",
    title: "Metrohedron",
    tagline: "Track your travels on the NYC subway",
    summary:
      "Log your subway trips and see your stats, a heatmap of the stations you use most, and every ride drawn on a map of the system. Trips follow the real line geometry and colors, built from the MTA's own GTFS data. I built this to appease my nerdy interest in the MTA and trains in general. Someday I hope to build a mobile version as well as automatic tracking, and ultimately produce a Spotify Wrapped-esque output.",
    date: "3/2026",
    tech: ["Next.js", "Postgres", "Prisma", "Auth0", "Leaflet"],
    links: [{ label: "live app", href: "https://metrohedron.vercel.app" }],
    // image: { src: metrohedron, alt: "Metrohedron home page, titled Track Your NYC Subway Journeys" },
    featured: true,
  },
  {
    id: "hyzerberg-technologies",
    title: "Hyzerberg Technologies",
    tagline: "A disc golf simulator, built for my senior capstone",
    summary:
      "Like a golf simulator, but for disc golf. Four of us spent the school year building a working prototype with two cameras, an NVIDIA Jetson Nano and a custom rig. It measures a throw's velocity and nose angle and shows them to the player instantly.",
    date: "5/2023",
    tech: ["Python", "OpenCV", "NVIDIA Jetson Nano"],
    links: [{ label: "team website", href: "https://frolf-website.vercel.app/" }],
    image: { src: capstone, alt: "Overhead camera view of a disc being thrown, with its measured speed and angles" },
    video:
      "https://res.cloudinary.com/dnnvr9pg3/video/upload/v1755228005/demo_trim_n44b1h.mp4",
    featured: true,
  },
  {
    id: "turnstile",
    title: "Turnstile",
    tagline: "Connects up-and-coming musicians with established artists",
    summary:
      "Artists could sign up, upload tracks, see them as waveforms and search for other musicians. It ran on a serverless AWS backend. It's no longer live because I let the AWS free tier expire, but the code is still up.",
    date: "1/2024",
    tech: ["React", "Node.js", "AWS Lambda", "S3", "Cognito"],
    links: [{ label: "github", href: "https://github.com/danielrosenthal0/turnstile" }],
  },
  {
    id: "face-api",
    title: "In-Browser Facial Recognition",
    tagline: "Real-time face detection that never leaves your browser",
    summary:
      "Uses your webcam to find faces, map 68 facial landmarks and read expressions, all drawn live over the video. Everything runs in the browser, so nothing is sent to a server.",
    date: "8/2023",
    tech: ["React", "Face-API.js"],
    links: [{ label: "live demo", href: "https://face-rec-demo.vercel.app/" }],
  },
  {
    id: "smart-robot",
    title: "Smart Robot",
    tagline: "Teaching a Pololu Romi robot to get around by itself",
    summary:
      "The robot wanders, spots obstacles with an ultrasonic sensor and steers around them, with colored LEDs showing what it's thinking. It can also follow lines and run pickup and delivery routes.",
    date: "12/2022",
    tech: ["Arduino", "C++", "PID control"],
  },
  {
    id: "lionize",
    title: "Lionize",
    tagline: "Data analytics internship at an influencer marketing startup",
    summary:
      "Lionize matches businesses with influencers. I gathered Instagram accounts from specific hashtags, worked out which profile traits best predicted a good influencer, and scaled that up to larger datasets. It significantly increased the number of influencer submissions.",
    date: "8/2022",
    tech: ["Python", "Excel"],
  },
  {
    id: "research",
    title: "Wildfire Monitoring Research",
    tagline: "Tracking controlled burns with drones and remote sensors",
    summary:
      "A summer in Professor Kyle Luthy's lab at Wake Forest. I set up Raspberry Pi atmospheric sensors and a dashboard for their data, then wrote scripts to test whether it could keep up with readings fast enough to follow a grassland fire.",
    date: "8/2021",
    tech: ["Raspberry Pi", "AWS EC2", "CHORDS"],
    links: [{ label: "github", href: "https://github.com/danielrosenthal0/luthy_labs" }],
  },
  {
    id: "ultrasonic",
    title: "Ultrasonic Eyes",
    tagline: "A toy with LED eyes that follow you across the room",
    summary:
      "Two ultrasonic sensors track whatever is in front of it, and two LED matrices move the eyes to match. I also wrote the instructions so that first-year engineering students could build their own.",
    date: "3/2021",
    tech: ["Arduino", "3D printing"],
    links: [
      { label: "github", href: "https://github.com/danielrosenthal0/ultrasonic-eyes" },
      { label: "build instructions (pdf, 24 mb)", href: "/ultrasonic-eyes-instructions.pdf" },
    ],
    image: { src: ultrasonicEyes, alt: "The LED eyes following a hand as it moves from side to side" },
  },
];

export const aiProjects: Project[] = [
  {
    id: "westeros",
    title: "Where is Davos?",
    tagline: "A map of Game of Thrones characters",
    summary: "I recently started reading Game of Thrones on Kindle, and was having a hard time visualizing where on the map each character was in relation to each other. I've never seen the show either, which doesn't help for scale and geographic purposes. I told Claude to build me a map that shows location based on the book and page number I enter. It did a decent job on Opus 5.6, but it pulled the actual book data from dubious sources. I told it what stack to build in and it spun up the result fairly quickly.",
    date: "12/2026",
    links: [{label: "live app", href: "https://whereisdavos.vercel.app/"}, {label: "github", href: ""}],
    featured: true
  },
  {
    id: "job",
    title: "j*b agent",
    tagline: "A daily agent to read j*b postings from a list of target companies and build tailored resume",
    summary: "A daily Claude routine that reads j*b postings from a list of target companies managed by me. Each j*b is scored based on a set of criteria, and then a tailored one page resume is crafted in LaTex from a bank of experiences and technologies stored in a YAML file. A .md file is generated on each run that contains analysis of the j*bs, a link to download the pdf of the resume, and answers to any additional application questions. I still have to fill out and submit the application myself.",
    date: "10/2026",
    
    featured: true
  },
];
