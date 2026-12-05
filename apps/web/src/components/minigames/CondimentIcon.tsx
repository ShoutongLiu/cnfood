// apps/web/src/components/minigames/CondimentIcon.tsx
'use client';

import type { CondimentId } from '@repo/game-core';

interface CondimentIconProps {
  condiment: CondimentId;
  className?: string;
}

const INK = '#23201E';

export function CondimentIcon({ condiment, className = 'h-9 w-9' }: CondimentIconProps) {
  switch (condiment) {
    case 'sweet_bean_sauce':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Ceramic bowl with glossy mahogany sweet bean sauce & wooden spoon */}
          <path d="M27 7 L34 11 L23 23 L19 20 Z" fill="#D4A059" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M6 21 C6 31 12 35 20 35 C28 35 34 31 34 21 Z" fill="#FBF5E9" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="20" cy="21" rx="14" ry="5.5" fill="#5D2614" stroke={INK} strokeWidth="2.2" />
          <path d="M12 20 Q18 17.5 25 20" stroke="#9C4D30" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="15" cy="21.5" r="1.4" fill="#FBF5E9" opacity="0.6" />
        </svg>
      );

    case 'chili_oil':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Glistening crimson chili oil bowl with chili flakes & floating oil sheen */}
          <path d="M6 20 C6 30 12 35 20 35 C28 35 34 30 34 20 Z" fill="#F3E8D2" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="20" cy="20" rx="14" ry="5.5" fill="#C92A1E" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="20" cy="20" rx="10" ry="3.2" fill="#E84A27" />
          <circle cx="15" cy="20" r="1.6" fill="#7A130D" />
          <circle cx="24" cy="19.5" r="1.5" fill="#7A130D" />
          <circle cx="20" cy="21.5" r="1.3" fill="#FBE28A" />
          {/* Rising aroma droplet */}
          <path d="M20 7 C17 11 17 14 20 14 C23 14 23 11 20 7 Z" fill="#E84A27" stroke={INK} strokeWidth="1.8" />
        </svg>
      );

    case 'scallion_cilantro':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Fresh green scallion stalks + cilantro leaves */}
          <path d="M10 33 L21 9" stroke="#2E8B57" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M10 33 L21 9" stroke={INK} strokeWidth="1.4" strokeLinecap="round" fill="none" />
          <path d="M16 34 L28 11" stroke="#3FA665" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M10 33 L13 27" stroke="#F6F5E8" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M16 34 L19 28" stroke="#F6F5E8" strokeWidth="4.5" strokeLinecap="round" />
          {/* Cilantro sprigs */}
          <circle cx="27" cy="24" r="4" fill="#4CAF50" stroke={INK} strokeWidth="1.8" />
          <circle cx="31" cy="28" r="3.5" fill="#2E7D32" stroke={INK} strokeWidth="1.8" />
          <circle cx="23" cy="28" r="3.2" fill="#66BB6A" stroke={INK} strokeWidth="1.8" />
        </svg>
      );

    case 'cucumber_julienne':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Crisp julienned cucumber & scallion strips */}
          <rect x="7" y="18" width="24" height="4.5" rx="2" transform="rotate(-24 19 20)" fill="#4CAF50" stroke={INK} strokeWidth="1.8" />
          <rect x="8" y="23" width="24" height="4.5" rx="2" transform="rotate(-12 20 25)" fill="#AED581" stroke={INK} strokeWidth="1.8" />
          <rect x="9" y="12" width="22" height="4" rx="2" transform="rotate(14 20 14)" fill="#81C784" stroke={INK} strokeWidth="1.8" />
          <rect x="11" y="27" width="20" height="3.8" rx="1.8" transform="rotate(8 21 29)" fill="#F6F5E8" stroke={INK} strokeWidth="1.6" />
        </svg>
      );

    case 'salt':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Crystalline white salt mound in small dish */}
          <path d="M8 29 Q20 10 32 29 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M6 29 L34 29 C33 34 27 36 20 36 C13 36 7 34 6 29 Z" fill="#2E7D73" stroke={INK} strokeWidth="2.2" />
          {/* Sparkling salt crystals */}
          <rect x="18" y="19" width="3" height="3" transform="rotate(45 19.5 20.5)" fill="#D9ECFF" stroke={INK} strokeWidth="1" />
          <rect x="14" y="24" width="2.6" height="2.6" transform="rotate(45 15.3 25.3)" fill="#E6F2FF" stroke={INK} strokeWidth="1" />
          <rect x="23" y="23" width="2.6" height="2.6" transform="rotate(45 24.3 24.3)" fill="#E6F2FF" stroke={INK} strokeWidth="1" />
        </svg>
      );

    case 'sugar':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Sparkling rock sugar cubes */}
          <rect x="8" y="19" width="12" height="12" rx="2.5" fill="#FFFDF7" stroke={INK} strokeWidth="2" />
          <rect x="20" y="21" width="11" height="11" rx="2.5" fill="#FFF4D6" stroke={INK} strokeWidth="2" />
          <rect x="14" y="9" width="12" height="12" rx="2.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* Sparkle */}
          <path d="M31 8 L31 14 M28 11 L34 11" stroke="#E8A838" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'pixian_douban':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Thick terracotta Pixian broad-bean paste jar & scoop */}
          <path d="M8 18 C8 30 13 35 20 35 C27 35 32 30 32 18 Z" fill="#8C2618" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="20" cy="18" rx="12" ry="5" fill="#B52B1D" stroke={INK} strokeWidth="2.2" />
          {/* Fermented broad bean chunks */}
          <ellipse cx="16" cy="18" rx="3" ry="1.8" fill="#59180D" />
          <ellipse cx="23" cy="17.5" rx="2.8" ry="1.6" fill="#59180D" />
          <circle cx="20" cy="19.5" r="1.4" fill="#F29F38" />
          {/* Wooden ladle handle */}
          <path d="M24 16 L33 7" stroke="#D4A059" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M24 16 L33 7" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'sichuan_peppercorn':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Reddish-brown open Sichuan peppercorn husks with glossy black seeds */}
          <circle cx="14" cy="16" r="6" fill="#A63426" stroke={INK} strokeWidth="2" />
          <circle cx="14" cy="16" r="2.2" fill="#23201E" />
          <circle cx="26" cy="15" r="5.5" fill="#8C281C" stroke={INK} strokeWidth="2" />
          <circle cx="26" cy="15" r="2" fill="#23201E" />
          <circle cx="20" cy="27" r="6.2" fill="#B83B2A" stroke={INK} strokeWidth="2" />
          <circle cx="20" cy="27" r="2.3" fill="#23201E" />
          <circle cx="19" cy="26" r="0.8" fill="#FFFFFF" />
        </svg>
      );

    case 'sesame_paste':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Creamy swirling roasted sesame paste */}
          <circle cx="20" cy="21" r="13" fill="#C99453" stroke={INK} strokeWidth="2.2" />
          <path
            d="M20 21 C20 17 25 17 25 21 C25 26 15 27 14 21 C13 14 25 11 29 18"
            fill="none"
            stroke="#F2D29B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="20" cy="21" r="2" fill="#8C5926" />
        </svg>
      );

    case 'black_vinegar':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Traditional clay Shanxi/Sichuan black vinegar cruet */}
          <rect x="16" y="7" width="8" height="4" rx="1.5" fill="#B84A39" stroke={INK} strokeWidth="2" />
          <path
            d="M17 11 L23 11 L25 16 C30 19 31 28 28 34 L12 34 C9 28 10 19 15 16 Z"
            fill="#3B251E"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Red diamond label */}
          <polygon points="20,19 25,24 20,29 15,24" fill="#D94E3B" stroke={INK} strokeWidth="1.5" />
          <path d="M18 24 L22 24" stroke="#FBF5E9" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'soy_sauce':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Classic amber-brown soy sauce bottle */}
          <rect x="17" y="6" width="6" height="4" rx="1" fill="#D94E3B" stroke={INK} strokeWidth="1.8" />
          <path
            d="M17 10 L23 10 L24 16 L28 21 L28 34 L12 34 L12 21 L16 16 Z"
            fill="#5C2812"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="14.5" y="21" width="11" height="8" rx="1.5" fill="#FBF5E9" stroke={INK} strokeWidth="1.5" />
          <circle cx="20" cy="25" r="2.2" fill="#D94E3B" />
        </svg>
      );

    case 'fermented_black_bean':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Glossy obsidian Liuyang fermented black beans */}
          <ellipse cx="14" cy="18" rx="5.5" ry="4" transform="rotate(-20 14 18)" fill="#2B2422" stroke={INK} strokeWidth="2" />
          <ellipse cx="26" cy="17" rx="5.5" ry="4" transform="rotate(18 26 17)" fill="#231D1B" stroke={INK} strokeWidth="2" />
          <ellipse cx="19" cy="26" rx="6" ry="4.2" transform="rotate(-6 19 26)" fill="#362E2B" stroke={INK} strokeWidth="2" />
          <ellipse cx="28" cy="26" rx="4.5" ry="3.4" transform="rotate(25 28 26)" fill="#231D1B" stroke={INK} strokeWidth="2" />
          {/* Gloss highlights */}
          <circle cx="13" cy="16.5" r="1.2" fill="#FBF5E9" opacity="0.65" />
          <circle cx="25" cy="15.5" r="1.2" fill="#FBF5E9" opacity="0.65" />
          <circle cx="18" cy="24.5" r="1.3" fill="#FBF5E9" opacity="0.65" />
        </svg>
      );

    case 'garlic_mash':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Plump ivory garlic clove & minced garlic mound */}
          <path
            d="M20 7 C20 12 10 17 10 25 C10 31 14 34 20 34 C26 34 30 31 30 25 C30 17 20 12 20 7 Z"
            fill="#FFFDF5"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M20 12 C16 18 16 27 18 33" stroke="#D9CBB2" strokeWidth="1.8" fill="none" />
          <path d="M20 12 C24 18 24 27 22 33" stroke="#D9CBB2" strokeWidth="1.8" fill="none" />
          <circle cx="29" cy="31" r="2.2" fill="#FFF7DF" stroke={INK} strokeWidth="1.4" />
          <circle cx="11" cy="32" r="2" fill="#FFF7DF" stroke={INK} strokeWidth="1.4" />
        </svg>
      );

    case 'red_chopped_chili':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Heap of diced crimson Hunan chopped chilies */}
          <rect x="8" y="21" width="9" height="8" rx="2" transform="rotate(-12 12 25)" fill="#D93223" stroke={INK} strokeWidth="1.8" />
          <rect x="21" y="22" width="9" height="8" rx="2" transform="rotate(14 25 26)" fill="#C42518" stroke={INK} strokeWidth="1.8" />
          <rect x="14" y="13" width="9.5" height="8.5" rx="2" transform="rotate(8 19 17)" fill="#EB4432" stroke={INK} strokeWidth="1.8" />
          <rect x="23" y="13" width="7.5" height="7" rx="1.8" transform="rotate(-18 27 16)" fill="#D93223" stroke={INK} strokeWidth="1.8" />
          {/* Chili seeds */}
          <circle cx="19" cy="17" r="1.3" fill="#FBE28A" />
          <circle cx="12" cy="25" r="1.2" fill="#FBE28A" />
          <circle cx="26" cy="26" r="1.2" fill="#FBE28A" />
        </svg>
      );

    case 'yellow_chili':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {/* Heap of diced golden yellow Hengdong tribute chilies */}
          <rect x="8" y="21" width="9" height="8" rx="2" transform="rotate(-12 12 25)" fill="#F2B929" stroke={INK} strokeWidth="1.8" />
          <rect x="21" y="22" width="9" height="8" rx="2" transform="rotate(14 25 26)" fill="#E09F1F" stroke={INK} strokeWidth="1.8" />
          <rect x="14" y="13" width="9.5" height="8.5" rx="2" transform="rotate(8 19 17)" fill="#FFD24C" stroke={INK} strokeWidth="1.8" />
          <rect x="23" y="13" width="7.5" height="7" rx="1.8" transform="rotate(-18 27 16)" fill="#F2B929" stroke={INK} strokeWidth="1.8" />
          {/* Seeds */}
          <circle cx="19" cy="17" r="1.2" fill="#FFF9E6" />
          <circle cx="12" cy="25" r="1.1" fill="#FFF9E6" />
          <circle cx="26" cy="26" r="1.1" fill="#FFF9E6" />
        </svg>
      );
  }
}
