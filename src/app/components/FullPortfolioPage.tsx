import { useState, useRef, useCallback, useEffect, useMemo, useTransition } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "motion/react";
import { ArrowLeft, Diamond, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { flushSync } from "react-dom";


const sections = [
  {
    id: "weddings",
    label: "Svatby",
    subtitle: "Skutečné svatby zachycené s dokumentárním citem",
    items: [
      { id: "w46", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Diego%20&%20Lucia%CC%81%20-1.jpg?updatedAt=1774700153112", title: "Španělský slib",          location: "Diego & Lucía",     aspect: "aspect-[4/5]" },
      { id: "w1",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding.webp",                                        title: "Posvátný začátek",        location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w57", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Ade%CC%81la%20&%20Rastislav-1.jpg?updatedAt=1774700151427",title: "Bílý závoj",              location: "Adéla & Rastislav", aspect: "aspect-[3/4]" },
      { id: "w2",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(2).webp",                                   title: "Zlatý závoj",             location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w72", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/portfolio%20(1).jpg?updatedAt=1774700141443",               title: "Čistá láska",             location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w3",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(3).jpg?updatedAt=1774125556076",            title: "Šeptaná přísaha",         location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w52", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Erika%20&%20Filip-1.jpg?updatedAt=1774700152208",           title: "Tiché ráno",              location: "Erika & Filip",     aspect: "aspect-[4/5]" },
      { id: "w4",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(4).jpg?updatedAt=1774125556128",            title: "Něžná oddanost",          location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w64", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Oli%CC%81via%20&%20Frederik-1.jpg?updatedAt=1774700152801", title: "Skandinávský úsvit",      location: "Olívia & Frederik", aspect: "aspect-[4/5]" },
      { id: "w5",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(5).jpg?updatedAt=1774125556063",            title: "Hedvábí a svíčky",        location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w47", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Diego%20&%20Lucia%CC%81%20-2.jpg?updatedAt=1774700152922", title: "Pod sluncem Jihu",        location: "Diego & Lucía",     aspect: "aspect-[3/4]" },
      { id: "w6",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(6).jpg?updatedAt=1774125556145",            title: "Věčný slib",              location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w58", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Ade%CC%81la%20&%20Rastislav-2.jpg?updatedAt=1774700152467",title: "Zrcadlo duší",            location: "Adéla & Rastislav", aspect: "aspect-[4/5]" },
      { id: "w7",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(7).jpg?updatedAt=1774125556089",            title: "Pozlacený svazek",        location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w73", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/portfolio%20(2).jpg?updatedAt=1774700140329",               title: "Okamžik štěstí",          location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w8",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(8).jpg?updatedAt=1774125556228",            title: "Slonovinová grác",        location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w53", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Erika%20&%20Filip-2.jpg?updatedAt=1774700153018",           title: "Jediný pohled",           location: "Erika & Filip",     aspect: "aspect-[3/4]" },
      { id: "w9",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(9).jpg?updatedAt=1774125556042",            title: "Tichá modlitba",          location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w65", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Oli%CC%81via%20&%20Frederik-2.jpg?updatedAt=1774700152710", title: "Jemné objetí",            location: "Olívia & Frederik", aspect: "aspect-[3/4]" },
      { id: "w10", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(10).jpg?updatedAt=1774125555764",           title: "Zářivý průvod",           location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w70", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Milena%20&%20Peter%204-min.jpg?updatedAt=1774700152786",    title: "Zlatá hodina",            location: "Milena & Peter",    aspect: "aspect-[4/5]" },
      { id: "w11", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(11).jpg?updatedAt=1774125556040",           title: "Šampaňský sen",           location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w48", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Diego%20&%20Lucia%CC%81%20-3.jpg?updatedAt=1774700152557", title: "Vůně pomerančů",          location: "Diego & Lucía",     aspect: "aspect-[4/5]" },
      { id: "w12", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(12).jpg?updatedAt=1774125555736",           title: "Korunovaná světlem",      location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w59", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Ade%CC%81la%20&%20Rastislav-3.jpg?updatedAt=1774700153010",title: "Prsteny osudu",           location: "Adéla & Rastislav", aspect: "aspect-[3/4]" },
      { id: "w13", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(13).jpg?updatedAt=1774125556049",           title: "Perlové objetí",          location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w74", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/portfolio%20(3).jpg?updatedAt=1774700140354",               title: "Světlo a stín",           location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w14", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(14).webp",                                  title: "Sametový obřad",          location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w54", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Erika%20&%20Filip-3.jpg?updatedAt=1774700152713",           title: "Příslib navždy",          location: "Erika & Filip",     aspect: "aspect-[4/5]" },
      { id: "w15", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(15).webp",                                  title: "Rodinná vzpomínka",       location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w66", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Oli%CC%81via%20&%20Frederik-3.jpg?updatedAt=1774700152846", title: "Pod bílým nebem",         location: "Olívia & Frederik", aspect: "aspect-[4/5]" },
      { id: "w16", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(16).webp",                                  title: "Oděná radostí",           location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w49", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Diego%20&%20Lucia%CC%81%20-4.jpg?updatedAt=1774700152899", title: "Radost v objetí",         location: "Diego & Lucía",     aspect: "aspect-[3/4]" },
      { id: "w17", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(17).webp",                                  title: "Oltář ve slunci",         location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w60", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Ade%CC%81la%20&%20Rastislav-4.jpg?updatedAt=1774700152972",title: "Sladký šepot",            location: "Adéla & Rastislav", aspect: "aspect-[4/5]" },
      { id: "w18", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(18).webp",                                  title: "Velkolepý první tanec",   location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w75", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/portfolio%20(4).jpg?updatedAt=1774700142025",               title: "Posvátný okamžik",        location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w19", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(19).webp",                                  title: "Rozkvétající láska",      location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w55", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Erika%20&%20Filip-4.jpg?updatedAt=1774700152825",           title: "V srdci lesa",            location: "Erika & Filip",     aspect: "aspect-[3/4]" },
      { id: "w20", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(20).webp",                                  title: "Zbožňovaná",              location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w67", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Oli%CC%81via%20&%20Frederik-4.jpg?updatedAt=1774700152908", title: "Severský klid",           location: "Olívia & Frederik", aspect: "aspect-[3/4]" },
      { id: "w21", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(21).webp",                                  title: "Slavnostní průvod",       location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w71", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Milena%20&%20Peter%205-min.jpg?updatedAt=1774700152528",    title: "Navždy spolu",            location: "Milena & Peter",    aspect: "aspect-[3/4]" },
      { id: "w22", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(22).webp",                                  title: "Soumrakový valčík",       location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w50", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Diego%20&%20Lucia%CC%81%20-5.jpg?updatedAt=1774700152890", title: "Věčný tanec",             location: "Diego & Lucía",     aspect: "aspect-[4/5]" },
      { id: "w23", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(23).webp",                                  title: "Kouzelná recepce",        location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w61", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Ade%CC%81la%20&%20Rastislav-5.jpg?updatedAt=1774700152719",title: "Objetí věčnosti",         location: "Adéla & Rastislav", aspect: "aspect-[3/4]" },
      { id: "w24", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(24).webp",                                  title: "Satén a hvězdy",          location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w76", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/portfolio%20(5).jpg?updatedAt=1774700142019",               title: "Společná cesta",          location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w25", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(25).webp",                                  title: "Bez dechu",               location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w56", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Erika%20&%20Filip-5.jpg?updatedAt=1774700153025",           title: "Společný výkřik",         location: "Erika & Filip",     aspect: "aspect-[4/5]" },
      { id: "w26", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(26).webp",                                  title: "Nebeský svit",            location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w68", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Oli%CC%81via%20&%20Frederik-5.jpg?updatedAt=1774700152519", title: "Propletené osudy",        location: "Olívia & Frederik", aspect: "aspect-[4/5]" },
      { id: "w27", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(27).webp",                                  title: "Diamantová záře",         location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w51", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Diego%20&%20Lucia%CC%81%20-6.jpg?updatedAt=1774700153035", title: "Zlatý západ",             location: "Diego & Lucía",     aspect: "aspect-[3/4]" },
      { id: "w28", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(28).webp",                                  title: "Propleteni",              location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w62", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Ade%CC%81la%20&%20Rastislav-6.jpg?updatedAt=1774700152502",title: "Zlatý prach",             location: "Adéla & Rastislav", aspect: "aspect-[4/5]" },
      { id: "w29", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(29).webp",                                  title: "Šifonové sny",            location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w69", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Oli%CC%81via%20&%20Frederik-6.jpg?updatedAt=1774700152815", title: "Srdce a srdce",           location: "Olívia & Frederik", aspect: "aspect-[3/4]" },
      { id: "w30", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(30).webp",                                  title: "Třpytivá slavnost",       location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w63", image: "https://ik.imagekit.io/pga8unuc3/Oliver%20Website%20Images/Weddings/Ade%CC%81la%20&%20Rastislav-7.jpg?updatedAt=1774700153082",title: "Tichý slib",              location: "Adéla & Rastislav", aspect: "aspect-[3/4]" },
      { id: "w31", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(31).webp",                                  title: "Růže a úcta",             location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w32", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(32).webp",                                  title: "Přísaha pod měsícem",     location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w33", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(33).webp",                                  title: "Porcelánová nádhera",     location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w34", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(34).webp",                                  title: "Objetí mimo čas",         location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w35", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(35).webp",                                  title: "Jantarová serenáda",      location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w36", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(36).webp",                                  title: "Spřízněné duše",          location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w37", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(37).webp",                                  title: "Opálová elegance",        location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w38", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(38).webp",                                  title: "Nekonečná něha",          location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w39", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(39).webp",                                  title: "Očarováni soumrakem",     location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w40", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(40).webp",                                  title: "Navždy",                  location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w41", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(41).webp",                                  title: "Pavučinové světlo",       location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w42", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(42).webp",                                  title: "Milovaný rozkvět",        location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w43", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(43).webp",                                  title: "Vznešený průvod",         location: "Svatba",            aspect: "aspect-[3/4]" },
      { id: "w44", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(44).webp",                                  title: "Obaleni úžasem",          location: "Svatba",            aspect: "aspect-[4/5]" },
      { id: "w45", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/WEBP/Wedding%20(45).webp",                                  title: "Zapečetěno navždy",       location: "Svatba",            aspect: "aspect-[3/4]" },
    ],
  },
  {
    id: "engagements",
    label: "Zásnuby",
    subtitle: "Zamilované páry, přirozené světlo, skutečné lokace",
    items: [
      { id: "e1",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement.webp?updatedAt=1773848270053",                title: "První pohled",             location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e2",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(2).webp?updatedAt=1773848268998",          title: "Šepot zlaté hodiny",       location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e3",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(3).webp?updatedAt=1773848269587",          title: "Něžný klid",               location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e4",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(4).webp?updatedAt=1773848270044",          title: "Blízcí sobě",              location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e5",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(5).webp?updatedAt=1773848270066",          title: "Oddanost ve slunci",       location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e6",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(6).webp?updatedAt=1773848271505",          title: "Slonovinový příslib",      location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e7",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(7).webp?updatedAt=1773848269522",          title: "Vzácný okamžik",           location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e8",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(8).webp?updatedAt=1773848269480",          title: "Tiše vyřčené",             location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e9",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(9).webp?updatedAt=1773848269494",          title: "Sametový soumrak",         location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e10", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(10).webp?updatedAt=1773848268861",         title: "Zářivé pouto",             location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e11", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(11).webp?updatedAt=1773848271437",         title: "Pozlacené objetí",         location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e12", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(12).webp?updatedAt=1773848268953",         title: "Srdce stvořená k sobě",    location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e13", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(13).webp?updatedAt=1773848269062",         title: "Hedvábí a hvězdy",         location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e14", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(14).webp?updatedAt=1773848269008",         title: "Něžný slib",               location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e15", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(15).webp?updatedAt=1773848269042",         title: "Jantarové snění",          location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e16", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(16).webp?updatedAt=1773848269062",         title: "Perleťová záře",           location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e17", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(17).webp?updatedAt=1773848268857",         title: "Propleteni",               location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e18", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(18).webp?updatedAt=1773848271480",         title: "Saténový soumrak",         location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e19", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(19).webp?updatedAt=1773848269256",         title: "Bezmezná láska",           location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e20", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(20).webp?updatedAt=1773848268941",         title: "Závoj úžasu",              location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e21", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(21).webp?updatedAt=1773848268923",         title: "Medové světlo",            location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e22", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(22).webp?updatedAt=1773848269050",         title: "Zašeptáno navždy",         location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e23", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(23).webp?updatedAt=1773848269114",         title: "Tichá extáze",             location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e24", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(24).webp?updatedAt=1773848271431",         title: "Porcelánová půvabnost",    location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e25", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(25).webp?updatedAt=1773848268909",         title: "Korunovaná radostí",       location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e26", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(26).webp?updatedAt=1773848269001",         title: "Posvátný rozkvět",         location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e27", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(27).webp?updatedAt=1773848269017",         title: "Zahalen zlatem",           location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e28", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(28).webp?updatedAt=1773848269172",         title: "Šifonová serenáda",        location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e29", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(29).webp?updatedAt=1773848271443",         title: "Kouzelná hodina",          location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e30", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(30).webp?updatedAt=1773848269266",         title: "Oslnivý svit",             location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e31", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(31).webp?updatedAt=1773848269232",         title: "Krajka ve slunci",         location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e32", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(32).webp?updatedAt=1773848269263",         title: "Nadčasová harmonie",       location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e33", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(33).webp?updatedAt=1773848269618",         title: "Spřízněný svit",           location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e34", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(34).webp?updatedAt=1773848271448",         title: "Polibek pro věky",         location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e35", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(35).webp?updatedAt=1773848269483",         title: "Soumrak okvětních lístků", location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e36", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(36).webp?updatedAt=1773848270363",         title: "Nebeská vřelost",          location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e37", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(37).webp?updatedAt=1773848269421",         title: "Šampaňská blaženost",      location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e38", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(38).webp?updatedAt=1773848269419",         title: "Luxusní klid",             location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e39", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(39).webp?updatedAt=1773848269552",         title: "Nebeské pouto",            location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e40", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(40).webp?updatedAt=1773848271700",         title: "Milovaná silueta",         location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e41", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(41).webp?updatedAt=1773848269552",         title: "Očarování",                location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e42", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(42).webp?updatedAt=1773848270395",         title: "Zahrada půvabu",           location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e43", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(43).webp?updatedAt=1773848269684",         title: "Třpytivé ráno",            location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e44", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(44).webp?updatedAt=1773848270538",         title: "Spoutáni duší",            location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e45", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(45).webp?updatedAt=1773848269692",         title: "Diamantová rosa",          location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e46", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(46).webp?updatedAt=1773848271686",         title: "Sametový horizont",        location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e47", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(47).webp?updatedAt=1773848269873",         title: "Na věky věků",             location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e48", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(48).webp?updatedAt=1773848269836",         title: "Houpání pod měsícem",      location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e49", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(49).webp?updatedAt=1773848269651",         title: "Jemné snění",              location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e50", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(50).webp?updatedAt=1773848269677",         title: "Zaslíbené světlo",         location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e51", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(51).webp?updatedAt=1773848269708",         title: "Nevyslovená oddanost",     location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e52", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(52).webp?updatedAt=1773848270301",         title: "Zahaleni hvězdami",        location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e53", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(53).webp?updatedAt=1773848271473",         title: "Kašmírový dotek",          location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e54", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(54).webp?updatedAt=1773848269739",         title: "Zářivé setkání",           location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e55", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(55).webp?updatedAt=1773848269657",         title: "Opálová pohoda",           location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e56", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(56).webp?updatedAt=1773848270274",         title: "Pozlacené snění",          location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e57", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(57).webp?updatedAt=1773848269509",         title: "Houpající se lístky",      location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e58", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(58).webp?updatedAt=1773848269851",         title: "Nový úsvit spolu",         location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e59", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(59).webp?updatedAt=1773848269594",         title: "Navždy začíná",            location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e60", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(60).webp?updatedAt=1773848269903",         title: "Dechberoucí přídavek",     location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e61", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/Engagement%20(61).webp?updatedAt=1773848270473",         title: "Navždy",                   location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e62", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57%20(1).jpeg", title: "Psáno světlem",          location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e63", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57%20(2).jpeg", title: "Jemná oddanost",         location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e64", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.54.jpeg",        title: "Pozlacené odpoledne",    location: "Zásnubní focení", aspect: "aspect-[4/5]" },
      { id: "e65", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57.jpeg",        title: "Něžný příslib",          location: "Zásnubní focení", aspect: "aspect-[3/4]" },
      { id: "e66", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.53.jpeg",        title: "Navždy nablízku",        location: "Zásnubní focení", aspect: "aspect-[4/5]" },
    ],
  },
  {
    id: "maternity",
    label: "Těhotenství",
    subtitle: "Těhotenské focení, které oslavuje toto jedinečné období",
    items: [
      {
        id: "m1",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity.webp?updatedAt=1773848267107",
        title: "Mateřský svit",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m2",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(2).webp?updatedAt=1773848263951",
        title: "Kolébána světlem",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m3",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(3).webp?updatedAt=1773848263756",
        title: "Jemné čekání",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m4",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(4).webp?updatedAt=1773848263843",
        title: "Šeptaná ukolébavka",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m5",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(5).webp?updatedAt=1773848265812",
        title: "Něžné začátky",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m6",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(6).webp?updatedAt=1773848265315",
        title: "Křehký rozkvět",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m7",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(7).webp?updatedAt=1773848265549",
        title: "Zahalena půvabem",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m8",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(8).webp?updatedAt=1773848266029",
        title: "Teplo uvnitř",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m9",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(9).webp?updatedAt=1773848265538",
        title: "Tichá oddanost",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m10",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(10).webp?updatedAt=1773848263830",
        title: "Hedvábí a klid",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m11",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(11).webp?updatedAt=1773848264096",
        title: "Zlaté snění",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m12",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(12).webp?updatedAt=1773848263976",
        title: "Vzácné okamžiky",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m13",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(13).webp?updatedAt=1773848263991",
        title: "Očekávání radosti",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m14",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(14).webp?updatedAt=1773848263892",
        title: "Perla a trpělivost",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m15",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(15).webp?updatedAt=1773848263937",
        title: "Sametový soumrak",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m16",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(16).webp?updatedAt=1773848263752",
        title: "Zahalená láskou",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m17",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(17).webp?updatedAt=1773848263858",
        title: "Medové světlo",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m18",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(18).webp?updatedAt=1773848263700",
        title: "Porcelánové sny",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m19",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(19).webp?updatedAt=1773848264083",
        title: "Něžný příslib",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m20",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(20).webp?updatedAt=1773848263731",
        title: "Nový úsvit",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m21",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(21)%201.jpg?updatedAt=1774126936599",
        title: "Jantarová něha",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m22",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(22).webp?updatedAt=1773848264934",
        title: "Korunovaná jemností",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m23",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(23)%201.jpg?updatedAt=1774126936601",
        title: "Nádech úžasu",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m24",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(24).webp?updatedAt=1773848264708",
        title: "Houpající se lístky",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m25",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(25).webp?updatedAt=1773848263859",
        title: "Objetí ve slunci",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m26",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(26).webp?updatedAt=1773848265282",
        title: "Nesená s láskou",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m27",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(27)%201.jpg?updatedAt=1774126936612",
        title: "Kolébka pod měsícem",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
      {
        id: "m28",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(28)%201.jpg?updatedAt=1774126936657",
        title: "Božský rozkvět",
        location: "Těhotenské focení",
        aspect: "aspect-[4/5]",
      },
      {
        id: "m29",
        image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/Maternity/WEBP/Maternity%20(29)%201.jpg?updatedAt=1774126936651",
        title: "Třpytivá aura",
        location: "Těhotenské focení",
        aspect: "aspect-[3/4]",
      },
    ],
  },
  {
    id: "events",
    label: "Události",
    subtitle: "Galavečery, firemní akce a soukromé oslavy",
    items: [
      { id: "ev1",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event.webp?updatedAt=1773848269065",                   title: "Velká ouvertura",          location: "Živý koncert",          aspect: "aspect-[3/4]" },
      { id: "ev2",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(2).webp?updatedAt=1773848267222",             title: "Pozlacený večer",          location: "Koncertní sál",         aspect: "aspect-[4/5]" },
      { id: "ev3",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(3)%201.jpg?updatedAt=1774126392584",          title: "Sametová recepce",         location: "Soukromá oslava",       aspect: "aspect-[3/4]" },
      { id: "ev4",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(4)%201.jpg?updatedAt=1774126392637",          title: "Noc k nezapomenutí",       location: "Soukromá slavnost",     aspect: "aspect-[4/5]" },
      { id: "ev5",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(5).webp?updatedAt=1773848270884",             title: "Šampaňská hodina",         location: "Firemní konference",    aspect: "aspect-[3/4]" },
      { id: "ev6",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(6)%201.jpg?updatedAt=1774126392542",          title: "Třpytivá slavnost",        location: "Večerní koncert",       aspect: "aspect-[4/5]" },
      { id: "ev7",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(7)%201.jpg?updatedAt=1774126392434",          title: "Elegance při svíčkách",    location: "Soukromé setkání",      aspect: "aspect-[3/4]" },
      { id: "ev8",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(8)%201.jpg?updatedAt=1774126392595",          title: "Nádherné setkání",         location: "Soukromá oslava",       aspect: "aspect-[4/5]" },
      { id: "ev9",  image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(9)%201.jpg?updatedAt=1774126392476",          title: "Hedvábí a slavnost",       location: "Soirée",                aspect: "aspect-[3/4]" },
      { id: "ev10", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(10)%201.jpg?updatedAt=1774126392572",         title: "Soumrakový přípitek",      location: "Soukromá akce",         aspect: "aspect-[4/5]" },
      { id: "ev11", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(11).webp?updatedAt=1773848266951",            title: "Nádhera soirée",           location: "Živé vystoupení",       aspect: "aspect-[3/4]" },
      { id: "ev12", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(12).webp?updatedAt=1773848266975",            title: "Půlnoční rozkvět",         location: "Konference",            aspect: "aspect-[4/5]" },
      { id: "ev13", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(13).webp?updatedAt=1773848267237",            title: "Zlaté crescendo",          location: "Obchodní konference",   aspect: "aspect-[3/4]" },
      { id: "ev14", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(14)%201.jpg?updatedAt=1774126392600",         title: "Diamantový soumrak",       location: "Koncertní sál",         aspect: "aspect-[4/5]" },
      { id: "ev15", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(15).webp?updatedAt=1773848267274",            title: "Vznešená záře",            location: "Firemní summit",        aspect: "aspect-[3/4]" },
      { id: "ev16", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(16).webp?updatedAt=1773848267170",            title: "Éterický přídavek",        location: "Hudební vystoupení",    aspect: "aspect-[4/5]" },
      { id: "ev17", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(17).webp?updatedAt=1773848267713",            title: "Slonovinová nádhera",      location: "Živý koncert",          aspect: "aspect-[3/4]" },
      { id: "ev18", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(18)%201.jpg?updatedAt=1774126391906",         title: "Satínová nádhera",         location: "Koncertní sál",         aspect: "aspect-[4/5]" },
      { id: "ev19", image: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(19).webp?updatedAt=1773848267109",            title: "Nezapomenutelné okamžiky", location: "Konference",            aspect: "aspect-[3/4]" },
    ],
  },
];

/* ────────────────────────────────────────────
   Responsive image map — keyed by item id
   sm = 600px, md = 1200px, lg = 1800px
   ──────────────────────────────────────────── */
const responsiveImages: Record<string, { sm: string; md: string; lg: string }> = {
  e1:  { sm: "https://i.ibb.co/Q3hrvdb5/Engagement-600px.jpg",     md: "https://i.ibb.co/mCTq45Zc/Engagement-1200px.jpg",     lg: "https://i.ibb.co/FkWWbt42/Engagement-1800px.jpg" },
  e2:  { sm: "https://i.ibb.co/QFhNTfvS/Engagement-600px-2.jpg",   md: "https://i.ibb.co/L2cFfhX/Engagement-1200px-2.jpg",    lg: "https://i.ibb.co/wNMXfjB8/Engagement-1800px-2.jpg" },
  e3:  { sm: "https://i.ibb.co/L7PzSKK/Engagement-600px-3.jpg",    md: "https://i.ibb.co/zVWkCW2R/Engagement-1200px-3.jpg",   lg: "https://i.ibb.co/rGT9kgrh/Engagement-1800px-3.jpg" },
  e4:  { sm: "https://i.ibb.co/9kcx2mr8/Engagement-600px-4.jpg",   md: "https://i.ibb.co/GvHrWWtB/Engagement-1200px-4.jpg",   lg: "https://i.ibb.co/Fb1233Q2/Engagement-1800px-4.jpg" },
  e5:  { sm: "https://i.ibb.co/fVrcZDdM/Engagement-600px-5.jpg",   md: "https://i.ibb.co/GvzqmThC/Engagement-1200px-5.jpg",   lg: "https://i.ibb.co/V0f6JdkX/Engagement-1800px-5.jpg" },
  e6:  { sm: "https://i.ibb.co/WpNxzxgH/Engagement-600px-6.jpg",   md: "https://i.ibb.co/0y2SJDTt/Engagement-1200px-6.jpg",   lg: "https://i.ibb.co/GQn8WZZD/Engagement-1800px-6.jpg" },
  e7:  { sm: "https://i.ibb.co/0yhQyH4F/Engagement-600px-7.jpg",   md: "https://i.ibb.co/23bmtC1N/Engagement-1200px-7.jpg",   lg: "https://i.ibb.co/d0pHbCyF/Engagement-1800px-7.jpg" },
  e8:  { sm: "https://i.ibb.co/nN2N8h7P/Engagement-600px-8.jpg",   md: "https://i.ibb.co/7t2bzD0N/Engagement-1200px-8.jpg",   lg: "https://i.ibb.co/pjqvSpC8/Engagement-1800px-8.jpg" },
  e9:  { sm: "https://i.ibb.co/7dJ8J6dZ/Engagement-600px-9.jpg",   md: "https://i.ibb.co/tM7tntw8/Engagement-1200px-9.jpg",   lg: "https://i.ibb.co/CKynqpsp/Engagement-1800px-9.jpg" },
  e10: { sm: "https://i.ibb.co/RGPgG9Tw/Engagement-600px-10.jpg",  md: "https://i.ibb.co/nqL9Mg2N/Engagement-1200px-10.jpg",  lg: "https://i.ibb.co/Kp2RWFbH/Engagement-1800px-10.jpg" },
  e11: { sm: "https://i.ibb.co/nsWq271y/Engagement-600px-11.jpg",  md: "https://i.ibb.co/ksD149Jb/Engagement-1200px-11.jpg",  lg: "https://i.ibb.co/SkJcshX/Engagement-1800px-11.jpg" },
  e12: { sm: "https://i.ibb.co/sv4LDPw5/Engagement-600px-12.jpg",  md: "https://i.ibb.co/9mvDG900/Engagement-1200px-12.jpg",  lg: "https://i.ibb.co/tpY8Ffmr/Engagement-1800px-12.jpg" },
  e13: { sm: "https://i.ibb.co/6GQPqpJ/Engagement-600px-13.jpg",   md: "https://i.ibb.co/6JRgDrTt/Engagement-1200px-13.jpg",  lg: "https://i.ibb.co/jvfdGZLN/Engagement-1800px-13.jpg" },
  e14: { sm: "https://i.ibb.co/99wNc3Gs/Engagement-600px-14.jpg",  md: "https://i.ibb.co/qM3Y8DDt/Engagement-1200px-14.jpg",  lg: "https://i.ibb.co/4nhgG5BW/Engagement-1800px-14.jpg" },
  e15: { sm: "https://i.ibb.co/LzJPZrKc/Engagement-600px-15.jpg",  md: "https://i.ibb.co/tThNVq0h/Engagement-1200px-15.jpg",  lg: "https://i.ibb.co/BH8xKXFy/Engagement-1800px-15.jpg" },
  e16: { sm: "https://i.ibb.co/nSRYsvf/Engagement-600px-16.jpg",   md: "https://i.ibb.co/NnFk27Fw/Engagement-1200px-16.jpg",  lg: "https://i.ibb.co/pvFL5MZM/Engagement-1800px-16.jpg" },
  e17: { sm: "https://i.ibb.co/RTSZh4tc/Engagement-600px-17.jpg",  md: "https://i.ibb.co/n8kbrj89/Engagement-1200px-17.jpg",  lg: "https://i.ibb.co/BH5GyYqK/Engagement-1800px-17.jpg" },
  e18: { sm: "https://i.ibb.co/xqH5v9mz/Engagement-600px-18.jpg",  md: "https://i.ibb.co/MkgtdR3t/Engagement-1200px-18.jpg",  lg: "https://i.ibb.co/2YgzXk7J/Engagement-1800px-18.jpg" },
  e19: { sm: "https://i.ibb.co/jPdxLD7D/Engagement-600px-19.jpg",  md: "https://i.ibb.co/TqmZX7xT/Engagement-1200px-19.jpg",  lg: "https://i.ibb.co/kshYP0BD/Engagement-1800px-19.jpg" },
  e20: { sm: "https://i.ibb.co/knVVHz9/Engagement-600px-20.jpg",   md: "https://i.ibb.co/B5YPnDQ4/Engagement-1200px-20.jpg",  lg: "https://i.ibb.co/PzWxJ7sY/Engagement-1800px-20.jpg" },
  e21: { sm: "https://i.ibb.co/xtP4xmxS/Engagement-600px-21.jpg",  md: "https://i.ibb.co/4wrYq3nt/Engagement-1200px-21.jpg",  lg: "https://i.ibb.co/cSLLYML6/Engagement-1800px-21.jpg" },
  e22: { sm: "https://i.ibb.co/h17Q0yjJ/Engagement-600px-22.jpg",  md: "https://i.ibb.co/Wv2DvJY0/Engagement-1200px-22.jpg",  lg: "https://i.ibb.co/d0s7zxjC/Engagement-1800px-22.jpg" },
  e23: { sm: "https://i.ibb.co/RTYy4tzr/Engagement-600px-23.jpg",  md: "https://i.ibb.co/Y7RTqsvY/Engagement-1200px-23.jpg",  lg: "https://i.ibb.co/4nXWn55Z/Engagement-1800px-23.jpg" },
  e24: { sm: "https://i.ibb.co/VWF0gwWZ/Engagement-600px-24.jpg",  md: "https://i.ibb.co/rKHH1CD0/Engagement-1200px-24.jpg",  lg: "https://i.ibb.co/d4kr53p0/Engagement-1800px-24.jpg" },
  e25: { sm: "https://i.ibb.co/sMVY4M9/Engagement-600px-25.jpg",   md: "https://i.ibb.co/Zb95z9p/Engagement-1200px-25.jpg",   lg: "https://i.ibb.co/DHjyQKwW/Engagement-1800px-25.jpg" },
  e26: { sm: "https://i.ibb.co/39xZ0nZs/Engagement-600px-26.jpg",  md: "https://i.ibb.co/5gRV6XxC/Engagement-1200px-26.jpg",  lg: "https://i.ibb.co/PG6XXq8v/Engagement-1800px-26.jpg" },
  e27: { sm: "https://i.ibb.co/S4rLN95R/Engagement-600px-27.jpg",  md: "https://i.ibb.co/XfTbN563/Engagement-1200px-27.jpg",  lg: "https://i.ibb.co/4n94f093/Engagement-1800px-27.jpg" },
  e28: { sm: "https://i.ibb.co/JFw7KW29/Engagement-600px-28.jpg",  md: "https://i.ibb.co/rfwxk35h/Engagement-1200px-28.jpg",  lg: "https://i.ibb.co/8nKn46Nt/Engagement-1800px-28.jpg" },
  e29: { sm: "https://i.ibb.co/V0CvFRgr/Engagement-600px-29.jpg",  md: "https://i.ibb.co/ns8Q8fgv/Engagement-1200px-29.jpg",  lg: "https://i.ibb.co/j9N0yB0H/Engagement-1800px-29.jpg" },
  e30: { sm: "https://i.ibb.co/D0rBfbB/Engagement-600px-30.jpg",   md: "https://i.ibb.co/Nn9Jg4Rr/Engagement-1200px-30.jpg",  lg: "https://i.ibb.co/zhrdNmbK/Engagement-1800px-30.jpg" },
  e31: { sm: "https://i.ibb.co/zH7dd3gh/Engagement-600px-31.jpg",  md: "https://i.ibb.co/Q3BvHSfG/Engagement-1200px-31.jpg",  lg: "https://i.ibb.co/Pd9fm5H/Engagement-1800px-31.jpg" },
  e32: { sm: "https://i.ibb.co/q3dGt31P/Engagement-600px-32.jpg",  md: "https://i.ibb.co/V0wbkzDL/Engagement-1200px-32.jpg",  lg: "https://i.ibb.co/j9nFCvYn/Engagement-1800px-32.jpg" },
  e33: { sm: "https://i.ibb.co/h1Dkr6FQ/Engagement-600px-33.jpg",  md: "https://i.ibb.co/399Y42hD/Engagement-1200px-33.jpg",  lg: "https://i.ibb.co/JWmdDdZt/Engagement-1800px-33.jpg" },
  e34: { sm: "https://i.ibb.co/9H96wD4H/Engagement-600px-34.jpg",  md: "https://i.ibb.co/LHkXZWP/Engagement-1200px-34.jpg",   lg: "https://i.ibb.co/SwryLxrh/Engagement-1800px-34.jpg" },
  e35: { sm: "https://i.ibb.co/rR95R06z/Engagement-600px-35.jpg",  md: "https://i.ibb.co/tTWsj5py/Engagement-1200px-35.jpg",  lg: "https://i.ibb.co/7xZgypb2/Engagement-1800px-35.jpg" },
  e36: { sm: "https://i.ibb.co/4wR29CYK/Engagement-600px-36.jpg",  md: "https://i.ibb.co/dJHkpCPv/Engagement-1200px-36.jpg",  lg: "https://i.ibb.co/5g9HTmgk/Engagement-1800px-36.jpg" },
  e37: { sm: "https://i.ibb.co/4npGBX7Q/Engagement-600px-37.jpg",  md: "https://i.ibb.co/mrDS2dsR/Engagement-1200px-37.jpg",  lg: "https://i.ibb.co/WNPRzm1z/Engagement-1800px-37.jpg" },
  e38: { sm: "https://i.ibb.co/gkx3xKh/Engagement-600px-38.jpg",   md: "https://i.ibb.co/SwJTytJ5/Engagement-1200px-38.jpg",  lg: "https://i.ibb.co/Bhjhd4K/Engagement-1800px-38.jpg" },
  e39: { sm: "https://i.ibb.co/Lh8CgkyV/Engagement-600px-39.jpg",  md: "https://i.ibb.co/8DBd443x/Engagement-1200px-39.jpg",  lg: "https://i.ibb.co/8n6cDHC3/Engagement-1800px-39.jpg" },
  e40: { sm: "https://i.ibb.co/vCnQMH40/Engagement-600px-40.jpg",  md: "https://i.ibb.co/KjQ5FbJ2/Engagement-1200px-40.jpg",  lg: "https://i.ibb.co/JWNMDwsh/Engagement-1800px-40.jpg" },
  e41: { sm: "https://i.ibb.co/Rwn4v7k/Engagement-600px-41.jpg",   md: "https://i.ibb.co/G3Br07xF/Engagement-1200px-41.jpg",  lg: "https://i.ibb.co/t6mj93W/Engagement-1800px-41.jpg" },
  e42: { sm: "https://i.ibb.co/gLjHGw16/Engagement-600px-42.jpg",  md: "https://i.ibb.co/LdGCD00J/Engagement-1200px-42.jpg",  lg: "https://i.ibb.co/CsJbGmqj/Engagement-1800px-42.jpg" },
  e43: { sm: "https://i.ibb.co/d0yb1wKm/Engagement-600px-43.jpg",  md: "https://i.ibb.co/R4Sf8Xh4/Engagement-1200px-43.jpg",  lg: "https://i.ibb.co/LXJTddT7/Engagement-1800px-43.jpg" },
  e44: { sm: "https://i.ibb.co/vxPS8mJB/Engagement-600px-44.jpg",  md: "https://i.ibb.co/20yZ8WTs/Engagement-1200px-44.jpg",  lg: "https://i.ibb.co/YBzhpQZb/Engagement-1800px-44.jpg" },
  e45: { sm: "https://i.ibb.co/9SZ8Lhh/Engagement-600px-45.jpg",   md: "https://i.ibb.co/SD9TLrLY/Engagement-1200px-45.jpg",  lg: "https://i.ibb.co/HfVxr2Z1/Engagement-1800px-45.jpg" },
  e46: { sm: "https://i.ibb.co/VW5KvBQB/Engagement-600px-46.jpg",  md: "https://i.ibb.co/Zzzb0xD7/Engagement-1200px-46.jpg",  lg: "https://i.ibb.co/cMgZVS9/Engagement-1800px-46.jpg" },
  e47: { sm: "https://i.ibb.co/9k4JzPtw/Engagement-600px-47.jpg",  md: "https://i.ibb.co/0jSpJRPR/Engagement-1200px-47.jpg",  lg: "https://i.ibb.co/bjW3cx3n/Engagement-1800px-47.jpg" },
  e48: { sm: "https://i.ibb.co/8n2QHMYD/Engagement-600px-48.jpg",  md: "https://i.ibb.co/bM2SSBsZ/Engagement-1200px-48.jpg",  lg: "https://i.ibb.co/yB4yZtr4/Engagement-1800px-48.jpg" },
  e49: { sm: "https://i.ibb.co/mVhgRJHH/Engagement-600px-49.jpg",  md: "https://i.ibb.co/yFH9Y2wY/Engagement-1200px-49.jpg",  lg: "https://i.ibb.co/dJ5kLd6R/Engagement-1800px-49.jpg" },
  e50: { sm: "https://i.ibb.co/dwSpGqSQ/Engagement-600px-50.jpg",  md: "https://i.ibb.co/s9pXZ0gB/Engagement-1200px-50.jpg",  lg: "https://i.ibb.co/fVPNq3JD/Engagement-1800px-50.jpg" },
  e51: { sm: "https://i.ibb.co/LXZvskBg/Engagement-600px-51.jpg",  md: "https://i.ibb.co/prRhKssr/Engagement-1200px-51.jpg",  lg: "https://i.ibb.co/NgyZhvZc/Engagement-1800px-51.jpg" },
  e52: { sm: "https://i.ibb.co/zT3W0LmY/Engagement-600px-52.jpg",  md: "https://i.ibb.co/ZptrKY0R/Engagement-1200px-52.jpg",  lg: "https://i.ibb.co/8Lf0KRxG/Engagement-1800px-52.jpg" },
  e53: { sm: "https://i.ibb.co/0RJ3bZTL/Engagement-600px-53.jpg",  md: "https://i.ibb.co/F4cP7QZd/Engagement-1200px-53.jpg",  lg: "https://i.ibb.co/hR0yZHks/Engagement-1800px-53.jpg" },
  e54: { sm: "https://i.ibb.co/bgZ8KQSd/Engagement-600px-54.jpg",  md: "https://i.ibb.co/7xgjBX26/Engagement-1200px-54.jpg",  lg: "https://i.ibb.co/CpWpsyBp/Engagement-1800px-54.jpg" },
  e55: { sm: "https://i.ibb.co/4wK62bPX/Engagement-600px-55.jpg",  md: "https://i.ibb.co/PvgzcJDB/Engagement-1200px-55.jpg",  lg: "https://i.ibb.co/wN4q0ZXk/Engagement-1800px-55.jpg" },
  e56: { sm: "https://i.ibb.co/jP5wyqNp/Engagement-600px-56.jpg",  md: "https://i.ibb.co/k6WqygkQ/Engagement-1200px-56.jpg",  lg: "https://i.ibb.co/hxpbbqYR/Engagement-1800px-56.jpg" },
  e57: { sm: "https://i.ibb.co/wFs7Z7sn/Engagement-600px-57.jpg",  md: "https://i.ibb.co/FLFC7nbX/Engagement-1200px-57.jpg",  lg: "https://i.ibb.co/LXT1BpwW/Engagement-1800px-57.jpg" },
  e58: { sm: "https://i.ibb.co/LDvFs3hL/Engagement-600px-58.jpg",  md: "https://i.ibb.co/bMXBCmt7/Engagement-1200px-58.jpg",  lg: "https://i.ibb.co/20MZzk3j/Engagement-1800px-58.jpg" },
  e59: { sm: "https://i.ibb.co/27MTB9QL/Engagement-600px-59.jpg",  md: "https://i.ibb.co/Gv0hXJsY/Engagement-1200px-59.jpg",  lg: "https://i.ibb.co/CKB9Ysk3/Engagement-1800px-59.jpg" },
  e60: { sm: "https://i.ibb.co/h1s6qP9X/Engagement-600px-60.jpg",  md: "https://i.ibb.co/RkY185jc/Engagement-1200px-60.jpg",  lg: "https://i.ibb.co/wN5DkSY4/Engagement-1800px-60.jpg" },
  e61: { sm: "https://i.ibb.co/wNhxKqN0/Engagement-600px-61.jpg",  md: "https://i.ibb.co/twW74R7d/Engagement-1200px-61.jpg",  lg: "https://i.ibb.co/d4QdYxRn/Engagement-1800px-61.jpg" },
  e62: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57%20(1).jpeg",  md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57%20(1).jpeg",  lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57%20(1).jpeg" },
  e63: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57%20(2).jpeg",  md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57%20(2).jpeg",  lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57%20(2).jpeg" },
  e64: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.54.jpeg",         md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.54.jpeg",         lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.54.jpeg" },
  e65: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57.jpeg",          md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57.jpeg",          lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.57.jpeg" },
  e66: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.53.jpeg",          md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.53.jpeg",          lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/engagement/Webp/WhatsApp%20Image%202026-03-19%20at%2012.57.53.jpeg" },
  ev1:  { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event.webp?updatedAt=1773848269065",                  md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event.webp?updatedAt=1773848269065",                  lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event.webp?updatedAt=1773848269065" },
  ev2:  { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(2).webp?updatedAt=1773848267222",            md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(2).webp?updatedAt=1773848267222",            lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(2).webp?updatedAt=1773848267222" },
  ev3:  { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(3)%201.jpg?updatedAt=1774126392584",         md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(3)%201.jpg?updatedAt=1774126392584",         lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(3)%201.jpg?updatedAt=1774126392584" },
  ev4:  { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(4)%201.jpg?updatedAt=1774126392637",         md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(4)%201.jpg?updatedAt=1774126392637",         lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(4)%201.jpg?updatedAt=1774126392637" },
  ev5:  { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(5).webp?updatedAt=1773848270884",            md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(5).webp?updatedAt=1773848270884",            lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(5).webp?updatedAt=1773848270884" },
  ev6:  { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(6)%201.jpg?updatedAt=1774126392542",         md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(6)%201.jpg?updatedAt=1774126392542",         lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(6)%201.jpg?updatedAt=1774126392542" },
  ev7:  { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(7)%201.jpg?updatedAt=1774126392434",         md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(7)%201.jpg?updatedAt=1774126392434",         lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(7)%201.jpg?updatedAt=1774126392434" },
  ev8:  { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(8)%201.jpg?updatedAt=1774126392595",         md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(8)%201.jpg?updatedAt=1774126392595",         lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(8)%201.jpg?updatedAt=1774126392595" },
  ev9:  { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(9)%201.jpg?updatedAt=1774126392476",         md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(9)%201.jpg?updatedAt=1774126392476",         lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(9)%201.jpg?updatedAt=1774126392476" },
  ev10: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(10)%201.jpg?updatedAt=1774126392572",        md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(10)%201.jpg?updatedAt=1774126392572",        lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(10)%201.jpg?updatedAt=1774126392572" },
  ev11: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(11).webp?updatedAt=1773848266951",           md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(11).webp?updatedAt=1773848266951",           lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(11).webp?updatedAt=1773848266951" },
  ev12: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(12).webp?updatedAt=1773848266975",           md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(12).webp?updatedAt=1773848266975",           lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(12).webp?updatedAt=1773848266975" },
  ev13: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(13).webp?updatedAt=1773848267237",           md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(13).webp?updatedAt=1773848267237",           lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(13).webp?updatedAt=1773848267237" },
  ev14: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(14)%201.jpg?updatedAt=1774126392600",        md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(14)%201.jpg?updatedAt=1774126392600",        lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(14)%201.jpg?updatedAt=1774126392600" },
  ev15: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(15).webp?updatedAt=1773848267274",           md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(15).webp?updatedAt=1773848267274",           lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(15).webp?updatedAt=1773848267274" },
  ev16: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(16).webp?updatedAt=1773848267170",           md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(16).webp?updatedAt=1773848267170",           lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(16).webp?updatedAt=1773848267170" },
  ev17: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(17).webp?updatedAt=1773848267713",           md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(17).webp?updatedAt=1773848267713",           lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(17).webp?updatedAt=1773848267713" },
  ev18: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(18)%201.jpg?updatedAt=1774126391906",        md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(18)%201.jpg?updatedAt=1774126391906",        lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(18)%201.jpg?updatedAt=1774126391906" },
  ev19: { sm: "https://ik.imagekit.io/pga8unuc3/tr:w-600/Deanna%20website%20images/events/WEBP/Event%20(19).webp?updatedAt=1773848267109",           md: "https://ik.imagekit.io/pga8unuc3/tr:w-1200/Deanna%20website%20images/events/WEBP/Event%20(19).webp?updatedAt=1773848267109",           lg: "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/events/WEBP/Event%20(19).webp?updatedAt=1773848267109" },
};

/* Helper: build ImageKit transformation URL (path-based style) */
function getImageKitUrl(originalUrl: string, width: number): string {
  if (!originalUrl.startsWith("https://ik.imagekit.io/")) return originalUrl;
  // Path-based transforms handle encoded chars more reliably than query-param style
  const prefix = "https://ik.imagekit.io/";
  const rest = originalUrl.slice(prefix.length);
  const slashIdx = rest.indexOf("/");
  if (slashIdx === -1) return originalUrl;
  const id = rest.slice(0, slashIdx);
  const filePath = rest.slice(slashIdx + 1);
  return `${prefix}${id}/tr:w-${width},f-auto,q-auto/${filePath}`;
}

/* Helper: build srcSet + sizes for an item */
function getResponsiveProps(item: LightboxItem, context: "grid" | "lightbox") {
  // Manual responsive map (engagement / event photos)
  const r = responsiveImages[item.id];
  if (r) {
    const srcSet = `${r.sm} 600w, ${r.md} 1200w, ${r.lg} 1800w`;
    const sizes =
      context === "lightbox" ? "100vw" : "(max-width: 639px) 50vw, 33vw";
    return { srcSet, sizes };
  }
  // Auto-generate for ImageKit-hosted images
  // Keep original URL as src fallback; browser uses srcSet when supported
  if (item.image.startsWith("https://ik.imagekit.io/")) {
    const srcSet = [
      `${getImageKitUrl(item.image, 400)} 400w`,
      `${getImageKitUrl(item.image, 600)} 600w`,
      `${getImageKitUrl(item.image, 900)} 900w`,
      `${getImageKitUrl(item.image, 1200)} 1200w`,
      `${getImageKitUrl(item.image, 1800)} 1800w`,
    ].join(", ");
    const sizes =
      context === "lightbox" ? "100vw" : "(max-width: 639px) 50vw, 33vw";
    return { srcSet, sizes };
  }
  return {};
}

interface LightboxItem {
  id: string;
  image: string;
  title: string;
  location: string;
  aspect: string;
}

function Lightbox({
  initialIndex,
  visibleItems,
  onClose,
}: {
  initialIndex: number;
  visibleItems: LightboxItem[];
  onClose: () => void;
}) {
  const len = visibleItems.length;
  const gap = 20;

  // ─────────────────────────────────────────────────────────────────────────
  // Virtual-slot carousel — THREE independent MotionValues (one per slot).
  //
  // Root cause of the old flash: the previous implementation used a single
  // shared parent `x` motion value. After animation ended (x = -w), it called
  // x.set(0) to snap back, then flushSync to update idx. Motion defers its
  // DOM commit to the next RAF, so the browser could paint one frame showing
  // the OLD image at x=0 before React's idx update landed — the visible flash.
  //
  // Fix: each slot has its OWN MotionValue. The image that slides to center
  // NEVER has its src changed mid-animation. Only the off-screen third slot
  // (invisible) gets its src recycled after the animation completes → no flash.
  //
  // Phase rotation (which physical slot plays which role):
  //   phase 0 → slot 0 = center (x=0),  slot 1 = right (+w), slot 2 = left (-w)
  //   phase 1 → slot 1 = center (x=0),  slot 2 = right (+w), slot 0 = left (-w)
  //   phase 2 → slot 2 = center (x=0),  slot 0 = right (+w), slot 1 = left (-w)
  // ─────────────────────────────────────────────────────────────────────────

  const initW = typeof window !== "undefined" ? window.innerWidth + gap : 395;

  const x0 = useMotionValue(0);        // slot 0 — center initially
  const x1 = useMotionValue(initW);    // slot 1 — right initially
  const x2 = useMotionValue(-initW);   // slot 2 — left initially
  const slotX = [x0, x1, x2];

  const [slotItems, setSlotItems] = useState([
    initialIndex,
    (initialIndex + 1) % len,
    (initialIndex - 1 + len) % len,
  ]);
  const [phase, setPhase] = useState(0);

  // Refs for always-fresh values inside callbacks (no stale closures)
  const phaseRef     = useRef(0);
  const slotItemsRef = useRef([
    initialIndex,
    (initialIndex + 1) % len,
    (initialIndex - 1 + len) % len,
  ]);
  const vwRef = useRef(typeof window !== "undefined" ? window.innerWidth : 375);

  const y = useMotionValue(0);
  const slidingRef = useRef(false);

  // Touch tracking
  const touchRef    = useRef({ startX: 0, startY: 0, lastX: 0, lastY: 0, lastTime: 0, startTime: 0 });
  const axisRef     = useRef<"x" | "y" | null>(null);
  const velocityRef = useRef({ x: 0, y: 0 });

  // Derived for caption / counter
  const centerSlot           = phase % 3;
  const item                 = visibleItems[slotItems[centerSlot]];
  const centerItemDisplayIdx = slotItems[centerSlot];

  // Dismiss-driven transforms
  const backdropOpacity = useTransform(y, (v) =>
    Math.max(0, 0.95 * (1 - Math.max(0, v) / 320))
  );
  const dismissScale = useTransform(y, (v) =>
    Math.max(0.78, 1 - Math.max(0, v) / 1400)
  );
  const sideImageOpacity = useTransform(y, (v) =>
    Math.abs(v) > 2 ? 0 : 1
  );

  // Resize: keep off-screen slots at the correct ±w
  useEffect(() => {
    const onResize = () => {
      vwRef.current = window.innerWidth;
      const newW = vwRef.current + gap;
      const p = phaseRef.current;
      slotX[(p + 1) % 3].set(newW);
      slotX[(p + 2) % 3].set(-newW);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  // slotX contains stable MotionValue instances — safe to omit
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Reset y when center item changes
  useEffect(() => { y.set(0); }, [centerItemDisplayIdx, y]);

  // Build the ±1 and ±2 neighbour items to pre-decode.
  // <link rel="preload"> only fetches bytes — it does NOT decode.
  // Rendering actual <img> elements (even hidden) forces the browser to fully
  // decode each image into a GPU-ready bitmap before it slides into view,
  // eliminating the "flash of old image" on swipe.
  const prefetchItems = useMemo(() => {
    const ci = centerItemDisplayIdx;
    return [
      visibleItems[(ci + 1) % len],
      visibleItems[(ci + 2) % len],
      visibleItems[(ci - 1 + len) % len],
      visibleItems[(ci - 2 + len) % len],
    ];
  }, [centerItemDisplayIdx, visibleItems, len]);

  // ── Slide ──────────────────────────────────────────────────────────────
  const slideToDir = useCallback(
    (dir: "prev" | "next", vel = 0) => {
      if (slidingRef.current) return;
      slidingRef.current = true;

      const p  = phaseRef.current;
      const si = slotItemsRef.current;
      const w  = vwRef.current + gap;

      const cSlot = p % 3;
      const rSlot = (p + 1) % 3;
      const lSlot = (p + 2) % 3;

      const cx      = slotX[cSlot].get();
      const target  = dir === "next" ? -w : w;
      const remain  = Math.abs(target - cx);
      const d = Math.max(0.15, Math.min(0.4, remain / (vwRef.current * 2.5))) *
                (Math.abs(vel) > 800 ? 0.7 : 1);
      const opts = {
        type: "tween" as const,
        duration: d,
        ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
      };

      if (dir === "next") {
        // center → left,  right → center
        Promise.all([
          animate(slotX[cSlot], -w, opts),
          animate(slotX[rSlot],  0, opts),
        ]).then(() => {
          // The old left slot is off-screen. Recycle it: load new "right"
          // content into it, then teleport it to +w (still off-screen). Its
          // src changes while invisible → zero chance of a visible flash.
          const newContent = (si[rSlot] + 1) % len;
          const next = [...si] as [number, number, number];
          next[lSlot] = newContent;
          slotItemsRef.current = next;
          slotX[lSlot].set(w);          // teleport off-left → off-right

          const newPhase = (p + 1) % 3;
          phaseRef.current = newPhase;
          flushSync(() => {
            setSlotItems([...next]);
            setPhase(newPhase);
          });
          slidingRef.current = false;
        });
      } else {
        // center → right,  left → center
        Promise.all([
          animate(slotX[cSlot], w, opts),
          animate(slotX[lSlot], 0, opts),
        ]).then(() => {
          const newContent = (si[lSlot] - 1 + len) % len;
          const next = [...si] as [number, number, number];
          next[rSlot] = newContent;
          slotItemsRef.current = next;
          slotX[rSlot].set(-w);         // teleport off-right → off-left

          const newPhase = (p + 2) % 3; // ≡ (p - 1 + 3) % 3
          phaseRef.current = newPhase;
          flushSync(() => {
            setSlotItems([...next]);
            setPhase(newPhase);
          });
          slidingRef.current = false;
        });
      }
    },
    // slotX items are stable MotionValue refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [len]
  );

  // ── Dismiss ────────────────────────────────────────────────────────────
  const dismiss = useCallback(() => {
    if (slidingRef.current) return;
    slidingRef.current = true;
    animate(y, window.innerHeight, { type: "tween", duration: 0.25, ease: [0.4, 0, 1, 1] })
      .then(() => onClose());
  }, [y, onClose]);

  // ── Touch handlers ─────────────────────────────────────────────────────
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    if (slidingRef.current) return;
    const t = e.touches[0];
    const now = Date.now();
    touchRef.current = {
      startX: t.clientX, startY: t.clientY,
      lastX: t.clientX,  lastY: t.clientY,
      lastTime: now, startTime: now,
    };
    axisRef.current = null;
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (slidingRef.current) return;
    const t  = e.touches[0];
    const dx = t.clientX - touchRef.current.startX;
    const dy = t.clientY - touchRef.current.startY;

    if (!axisRef.current) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      axisRef.current = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
    }

    const now = Date.now();
    const dt  = Math.max(1, now - touchRef.current.lastTime);
    velocityRef.current.x = ((t.clientX - touchRef.current.lastX) / dt) * 1000;
    velocityRef.current.y = ((t.clientY - touchRef.current.lastY) / dt) * 1000;
    touchRef.current.lastX    = t.clientX;
    touchRef.current.lastY    = t.clientY;
    touchRef.current.lastTime = now;

    if (axisRef.current === "x") {
      const p = phaseRef.current;
      const w = vwRef.current + gap;
      // All three slots move together with the finger
      slotX[p % 3].set(dx);
      slotX[(p + 1) % 3].set( w + dx);
      slotX[(p + 2) % 3].set(-w + dx);
    } else if (dy > 0) {
      y.set(dy);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [y]);

  const onTouchEnd = useCallback(() => {
    if (slidingRef.current) return;
    const axis = axisRef.current;
    axisRef.current = null;
    if (!axis) return;

    if (axis === "x") {
      const p   = phaseRef.current;
      const w   = vwRef.current + gap;
      const cx  = slotX[p % 3].get();
      const vel = velocityRef.current.x;
      const thr = vwRef.current * 0.25;

      if      (cx < -thr || vel < -500) slideToDir("next", vel);
      else if (cx >  thr || vel >  500) slideToDir("prev", vel);
      else {
        // Snap back — spring all three to natural positions
        animate(slotX[p % 3],       0, { type: "spring", stiffness: 300, damping: 30 });
        animate(slotX[(p+1) % 3],   w, { type: "spring", stiffness: 300, damping: 30 });
        animate(slotX[(p+2) % 3],  -w, { type: "spring", stiffness: 300, damping: 30 });
      }
    } else {
      const cy  = y.get();
      const vel = velocityRef.current.y;
      if (cy > 70 || vel > 600) dismiss();
      else animate(y, 0, { type: "spring", stiffness: 300, damping: 28 });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [y, slideToDir, dismiss]);

  // ── Keyboard ───────────────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape")     onClose();
      if (e.key === "ArrowLeft")  slideToDir("prev");
      if (e.key === "ArrowRight") slideToDir("next");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, slideToDir]);

  // ── Render ─────────────────────────────────────────────────────────────
  return (
    <motion.div
      key="lightbox-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9999] flex flex-col"
      onClick={onClose}
    >
      {/* Backdrop — fades with vertical drag */}
      <motion.div
        className="absolute inset-0 bg-black"
        style={{ opacity: backdropOpacity, willChange: "opacity" }}
      />

      {/* Close button */}
      <div className="relative flex justify-end px-4 pt-4 pb-2 shrink-0 z-10">
        <button
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-[#C9A96E] transition-colors duration-300"
          aria-label="Zavřít"
        >
          <X size={22} strokeWidth={1.5} />
        </button>
      </div>

      {/* Image area */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden min-h-0">
        {/* Desktop nav buttons */}
        <button
          onClick={(e) => { e.stopPropagation(); slideToDir("prev"); }}
          className="absolute left-3 z-10 w-11 h-11 hidden md:flex items-center justify-center text-white/40 hover:text-[#C9A96E] transition-colors duration-300"
          aria-label="Předchozí"
        >
          <ChevronLeft size={28} strokeWidth={1.2} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); slideToDir("next"); }}
          className="absolute right-3 z-10 w-11 h-11 hidden md:flex items-center justify-center text-white/40 hover:text-[#C9A96E] transition-colors duration-300"
          aria-label="Další"
        >
          <ChevronRight size={28} strokeWidth={1.2} />
        </button>

        {/* y / scale dismiss wrapper — contains all three independent slots */}
        <motion.div
          className="absolute inset-0 select-none touch-none"
          style={{ scale: dismissScale, y, willChange: "transform" }}
          onClick={(e) => e.stopPropagation()}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
        >
          {([0, 1, 2] as const).map((s) => {
            const isCenter = s === phase % 3;
            const slotItem = visibleItems[slotItems[s]];
            return (
              <motion.div
                key={s}
                className="absolute inset-0 flex items-center justify-center md:px-12"
                style={{
                  x: slotX[s],
                  backfaceVisibility: "hidden",
                  willChange: "transform, opacity",
                  opacity: isCenter ? 1 : sideImageOpacity,
                }}
              >
                <img
                  src={slotItem.image}
                  alt={slotItem.title}
                  className="w-full md:w-auto md:max-w-full max-h-full object-contain pointer-events-none"
                  draggable={false}
                  style={{ backfaceVisibility: "hidden" }}
                  {...getResponsiveProps(slotItem, "lightbox")}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Hidden pre-decode imgs for ±1 and ±2 neighbours.
            position:absolute + opacity:0 keeps them out of layout/view
            while still forcing the browser to fully decode them.
            (display:none would skip decode entirely.) */}
        <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, opacity: 0, overflow: "hidden", pointerEvents: "none" }}>
          {prefetchItems.map((pi) => (
            <img
              key={pi.id}
              src={pi.image}
              alt=""
              draggable={false}
              decoding="async"
              fetchPriority="low"
              {...getResponsiveProps(pi, "lightbox")}
            />
          ))}
        </div>
      </div>

      {/* Caption */}
      <div
        className="shrink-0 flex flex-col items-center pointer-events-none z-10"
        style={{ padding: "16px 0 22px" }}
      >
        <p
          className="text-white"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "20px",
            fontWeight: 400,
            lineHeight: 1.2,
          }}
        >
          {item.title}
        </p>
        <p
          className="text-[#C9A96E]/70 mt-1"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "11px",
            fontWeight: 300,
            letterSpacing: "0.15em",
            textTransform: "uppercase" as const,
          }}
        >
          {item.location}
        </p>
        <div
          className="flex items-center gap-3 mt-3"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "11px",
            fontWeight: 300,
            letterSpacing: "0.1em",
          }}
        >
          <span className="text-[#C9A96E]">{centerItemDisplayIdx + 1}</span>
          <span className="w-6 h-px bg-[#C9A96E]/30" />
          <span className="text-white/30">{visibleItems.length}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ────────────────────────────────────────────
   Gallery Grid Item
   ──────────────────────────────────────────── */
function GalleryItem({
  item,
  onOpen,
  eager,
}: {
  item: LightboxItem;
  onOpen: (item: LightboxItem) => void;
  eager?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const placeholderRatio = item.aspect === "aspect-[3/4]" ? "3/4" : "4/5";

  return (
    <div
      className="overflow-hidden cursor-pointer group relative bg-[#111]"
      style={{ aspectRatio: loaded ? undefined : placeholderRatio }}
      onClick={() => onOpen(item)}
    >
      {/* Skeleton shimmer — visible until image loads */}
      {!loaded && (
        <div className="absolute inset-0 bg-[#141414] overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(90deg, transparent 0%, rgba(201,169,110,0.04) 40%, rgba(201,169,110,0.08) 50%, rgba(201,169,110,0.04) 60%, transparent 100%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.8s ease-in-out infinite",
            }}
          />
        </div>
      )}
      {/* Zoom wrapper — scale this div, not the img, to avoid replaced-element jank.
          Tailwind v4 scale-* emits the CSS `scale` property, so we transition it explicitly. */}
      <div
        className="lg:group-hover:scale-105"
        style={{
          transition: "scale 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          willChange: "scale",
        }}
      >
        <img
          src={item.image}
          alt={item.title}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          {...getResponsiveProps(item, "grid")}
          className="w-full h-auto block"
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-3 border border-[#C9A96E]/0 lg:group-hover:border-[#C9A96E]/20 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 pointer-events-none opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500">
          <p
            className="text-white"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "16px",
              fontWeight: 400,
            }}
          >
            {item.title}
          </p>
          <p
            className="text-white/50 mt-0.5"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "10px",
              fontWeight: 300,
              letterSpacing: "0.12em",
              textTransform: "uppercase" as const,
            }}
          >
            {item.location}
          </p>
        </div>
    </div>
  );
}

/* ────────────────────────────────────────────
   Masonry Grid — row-major distribution so images
   load visually top-to-bottom instead of column-first
   ─────────────────────��────────────────────── */
function useColumnCount() {
  const [cols, setCols] = useState(() =>
    typeof window !== "undefined" ? (window.innerWidth >= 640 ? 3 : 2) : 2
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const update = () => setCols(mq.matches ? 3 : 2);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return cols;
}

function MasonryGrid({
  items,
  onOpen,
  isFirst,
}: {
  items: LightboxItem[];
  onOpen: (item: LightboxItem) => void;
  isFirst?: boolean;
}) {
  const colCount = useColumnCount();

  // Distribute items row-by-row into columns
  const columns = useMemo(() => {
    const cols: LightboxItem[][] = Array.from({ length: colCount }, () => []);
    items.forEach((item, i) => {
      cols[i % colCount].push(item);
    });
    return cols;
  }, [items, colCount]);

  // Track the original index for eager loading
  const originalIndex = (item: LightboxItem) => items.indexOf(item);

  return (
    <div className="flex gap-3 sm:gap-4">
      {columns.map((col, colIdx) => (
        <div key={colIdx} className="flex-1 flex flex-col gap-3 sm:gap-4">
          {col.map((item) => {
            const idx = originalIndex(item);
            return (
              <GalleryItem
                key={item.id}
                item={item}
                onOpen={onOpen}
                eager={isFirst && idx < 6}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────
   Section Group
   ──────────────────────────────────────────── */
const INITIAL_COUNT = 12;
const LOAD_MORE_COUNT = 12;

function SectionGroup({
  section,
  index,
  onOpen,
  isFirst,
}: {
  section: (typeof sections)[0];
  index: number;
  onOpen: (item: LightboxItem) => void;
  isFirst?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(isFirst ?? false);
  const [showCount, setShowCount] = useState(INITIAL_COUNT);
  const totalItems = section.items.length;

  // Observe section entering viewport
  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);

  // Infinite scroll — load next batch when sentinel enters viewport
  useEffect(() => {
    if (!visible || showCount >= totalItems) return;
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowCount((c) => Math.min(c + LOAD_MORE_COUNT, totalItems));
        }
      },
      { rootMargin: "600px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible, showCount, totalItems]);

  const sectionNumber = String(index + 1).padStart(2, "0");
  const displayedItems = section.items.slice(0, showCount);
  const hasMore = showCount < totalItems;

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s ease",
        contentVisibility: visible ? "visible" : "auto",
        containIntrinsicSize: "auto 600px",
      } as React.CSSProperties}
    >
      {/* Section heading with decorative number */}
      <div className="mb-8 sm:mb-12 flex flex-col items-center">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C9A96E]/30" />
          <span
            className="text-[#C9A96E]/25"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "13px",
              fontWeight: 300,
              letterSpacing: "0.15em",
            }}
          >
            {sectionNumber}
          </span>
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C9A96E]/30" />
        </div>
        <p
          className="text-[#C9A96E] tracking-[0.4em] uppercase mb-2"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
          }}
        >
          {section.label}
        </p>
        <p
          className="text-white/40"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "13px",
            fontWeight: 300,
          }}
        >
          {section.subtitle}
        </p>
      </div>

      {/* Masonry-ish grid */}
      {visible && (
        <>
          <MasonryGrid items={displayedItems} onOpen={onOpen} isFirst={isFirst} />
          {/* Invisible sentinel — triggers next batch when scrolled near */}
          {hasMore && <div ref={sentinelRef} className="h-px" />}
        </>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════
   MAIN PAGE
   ════════════════════════════════════════════ */
export function FullPortfolioPage() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [, startTransition] = useTransition();

  const displayedSections = activeSection
    ? sections.filter((s) => s.id === activeSection)
    : sections;

  // Lightbox needs ALL items in displayed sections (not just paginated ones)
  const visibleItems = useMemo(
    () => displayedSections.flatMap((s) => s.items),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeSection]
  );

  const currentIndex = lightboxItem
    ? visibleItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const openLightbox = useCallback((item: LightboxItem) => {
    setLightboxItem(item);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxItem(null);
  }, []);

  // Scroll to top on mount + preconnect + preload hero + inject shimmer keyframe
  useEffect(() => {
    window.scrollTo(0, 0);
    const headEls: HTMLElement[] = [];

    // Preconnect to image CDN — eliminates DNS+TLS latency
    const preconnect = document.createElement("link");
    preconnect.rel = "preconnect";
    (preconnect as HTMLLinkElement).href = "https://i.ibb.co";
    preconnect.crossOrigin = "anonymous";
    document.head.appendChild(preconnect);
    headEls.push(preconnect);

    // DNS-prefetch fallback for older browsers
    const dnsPrefetch = document.createElement("link");
    dnsPrefetch.rel = "dns-prefetch";
    (dnsPrefetch as HTMLLinkElement).href = "https://i.ibb.co";
    document.head.appendChild(dnsPrefetch);
    headEls.push(dnsPrefetch);

    // Preload hero background image + first 3 gallery images
    const preloadImages = [
      "https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/hero%20original.webp?updatedAt=1773848263308",
      sections[0].items[0].image,
      sections[0].items[1].image,
      sections[0].items[2].image,
    ];
    preloadImages.forEach((href) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      (link as HTMLLinkElement).href = href;
      document.head.appendChild(link);
      headEls.push(link);
    });

    // Inject shimmer keyframe (once)
    if (!document.getElementById("portfolio-shimmer-style")) {
      const style = document.createElement("style");
      style.id = "portfolio-shimmer-style";
      style.textContent = `@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }`;
      document.head.appendChild(style);
      headEls.push(style);
    }

    return () => headEls.forEach((el) => el.parentNode?.removeChild(el));
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && currentIndex >= 0 && (
          <Lightbox
            initialIndex={currentIndex}
            visibleItems={visibleItems}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>

      {/* Hero Header */}
      <div className="relative pt-24 pb-16 px-4 sm:px-6 lg:pt-28 lg:pb-20 lg:px-16 overflow-hidden">
        {/* Hero background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url('https://ik.imagekit.io/pga8unuc3/Deanna%20website%20images/weddings/hero%20original.webp?updatedAt=1773848263308')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A]" />

        {/* Back button */}
        <Link
          to="/"
          className="relative inline-flex items-center gap-2 text-white/40 hover:text-[#C9A96E] transition-colors duration-300 mb-8 sm:mb-12"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "12px",
            fontWeight: 300,
            letterSpacing: "0.15em",
            textTransform: "uppercase" as const,
          }}
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          Zpět
        </Link>

        <div className="relative text-center max-w-3xl mx-auto">
          <p
            className="text-[#C9A96E] tracking-[0.4em] uppercase mb-4"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "10px",
              fontWeight: 400,
            }}
          >
            Portfolio
          </p>
          <h1
            className="text-white mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(32px, 5vw, 60px)",
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            Moje <span className="italic">tvorba</span>
          </h1>
          <p
            className="text-white/40 max-w-lg mx-auto"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "14px",
              fontWeight: 300,
              lineHeight: 1.8,
            }}
          >
            Výběr z mé tvorby zahrnující svatby, zásnuby, těhotenská focení a firemní i soukromé události.
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex justify-center gap-2 sm:gap-3 px-4 pb-10 sm:pb-14 flex-wrap">
        <button
          onClick={() => startTransition(() => setActiveSection(null))}
          className={`px-4 py-2 border transition-all duration-300 ${
            activeSection === null
              ? "border-[#C9A96E]/60 text-[#C9A96E] bg-[#C9A96E]/5"
              : "border-white/10 text-white/40 hover:border-white/20 hover:text-white/60"
          }`}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.2em",
            textTransform: "uppercase" as const,
          }}
        >
          Vše
        </button>
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => startTransition(() => setActiveSection(s.id === activeSection ? null : s.id))}
            className={`px-4 py-2 border transition-all duration-300 ${
              activeSection === s.id
                ? "border-[#C9A96E]/60 text-[#C9A96E] bg-[#C9A96E]/5"
                : "border-white/10 text-white/40 hover:border-white/20 hover:text-white/60"
            }`}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.2em",
              textTransform: "uppercase" as const,
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Gallery sections */}
      <div className="px-4 sm:px-6 lg:px-16 pb-20 space-y-16 sm:space-y-24">
        {displayedSections.map((section, i) => (
          <SectionGroup
            key={section.id}
            section={section}
            index={i}
            onOpen={openLightbox}
            isFirst={i === 0}
          />
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center pb-20 px-4">
        <div className="flex items-center gap-3 justify-center mb-8">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#C9A96E]/25" />
          <Diamond size={8} className="text-[#C9A96E]/40" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#C9A96E]/25" />
        </div>
        <p
          className="text-white/40 mb-6"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "14px",
            fontWeight: 300,
            lineHeight: 1.8,
          }}
        >
          Váš příběh si zaslouží být zachycen s citem a elegancí, které mu náleží.
        </p>
        <Link
          to="/"
          state={{ scrollTo: "contact" }}
          className="inline-block px-8 py-3 border border-[#C9A96E]/30 text-[#C9A96E] hover:bg-[#C9A96E]/10 hover:border-[#C9A96E]/60 transition-all duration-500"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "10px",
            fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase" as const,
          }}
        >
          Rezervovat termín
        </Link>
      </div>
    </div>
  );
}