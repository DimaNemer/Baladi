import React from "react";

export default function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* Three-Arch Geometric Landscape SVG */}
      <svg
        viewBox="0 0 540 430"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Stylized arches showing mountain water waves, cedar trees, and local stone houses"
      >
        {/* Left Arch: Sun, Mountain & Water Waves */}
        <path
          d="M18 175C18 88.8436 87.8436 19 174 19C182.5 19 190.5 19.7 198 21V388H18V175Z"
          fill="#F2D99C"
        />
        {/* Sun */}
        <circle cx="118" cy="142" r="34" fill="#EBB63C" />
        {/* Mountains */}
        <polygon points="18,245 78,162 138,245" fill="#165B43" />
        <polygon points="96,245 152,175 198,245" fill="#1F7355" />
        {/* Water Base */}
        <rect x="18" y="245" width="180" height="143" fill="#156786" />
        {/* Water Ripples */}
        <g stroke="#DCEEF5" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M36 268C48 262 60 274 72 268C84 262 96 274 108 268" />
          <path d="M36 290C48 284 60 296 72 290C84 284 96 296 108 290" />
          <path d="M36 312C48 306 60 318 72 312C84 306 96 318 108 312" />
          <path d="M36 334C48 328 60 340 72 334C84 328 96 340 108 334" />
          <path d="M36 356C48 350 60 362 72 356C84 350 96 362 108 356" />
        </g>

        {/* Center Tall Arch: Deep Forest Green with Cedar Tree */}
        <path
          d="M206 112C206 50.1441 256.144 0 318 0C379.856 0 430 50.1441 430 112V388H206V112Z"
          fill="#144A33"
        />
        {/* Pale Moon/Sun Accent */}
        <circle cx="378" cy="96" r="24" fill="#E8D29B" />
        {/* Cedar Trunk */}
        <rect x="313" y="295" width="10" height="93" fill="#6E3B23" />
        {/* Cedar Tiers */}
        <path d="M318 88L278 145H358L318 88Z" fill="#236B4B" />
        <path d="M318 130L264 198H372L318 130Z" fill="#297A56" />
        <path d="M318 176L250 254H386L318 176Z" fill="#2E8760" />
        <path d="M318 222L240 304H396L318 222Z" fill="#35966B" />

        {/* Right Arch: Warm Terracotta & Village Houses */}
        <path
          d="M362 204C362 135.517 417.517 80 486 80C499.5 80 512.5 82.2 524.5 86.2V388H362V204Z"
          fill="#E5B28A"
        />
        {/* Soft Circle in Upper Right Arch */}
        <circle cx="446" cy="152" r="26" fill="#F3D8B8" />
        {/* Terracotta Lower Ground */}
        <rect x="362" y="242" width="162.5" height="146" fill="#B84A27" />

        {/* Left House */}
        <rect x="378" y="292" width="54" height="96" fill="#F6EBDD" />
        <polygon points="374,292 405,264 436,292" fill="#8D3B22" />
        <path d="M399 342C399 336 411 336 411 342V358H399V342Z" fill="#7D695B" />

        {/* Right House */}
        <rect x="444" y="274" width="64" height="114" fill="#F6EBDD" />
        <polygon points="440,274 476,242 512,274" fill="#8D3B22" />
        <rect x="469" y="302" width="14" height="22" rx="7" fill="#7D695B" />
        <rect x="469" y="346" width="14" height="42" rx="7" fill="#7D695B" />
      </svg>
    </div>
  );
}