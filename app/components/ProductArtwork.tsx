import type { Product } from "../data/products";

type ProductArtworkProps = {
  artwork: Product["artwork"];
};

export function ProductArtwork({ artwork }: ProductArtworkProps) {
  return (
    <svg
      aria-label={`${artwork} product illustration`}
      className="product-art__illustration"
      role="img"
      viewBox="0 0 440 340"
    >
      <ellipse cx="220" cy="298" fill="var(--art-shadow)" opacity=".45" rx="104" ry="13" />

      {artwork === "lamp" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M187 275h116c8 0 13 6 13 13v5H174v-5c0-7 5-13 13-13Z" fill="var(--art-object)" />
          <path d="m238 273 1-111" fill="none" stroke="var(--art-object)" strokeWidth="12" />
          <path d="M239 164c0-26-20-47-46-47h-17" fill="none" stroke="var(--art-object)" strokeWidth="11" />
          <path d="m153 112 9-41c2-8 8-13 16-13h54c8 0 14 5 16 13l9 41c1 5-3 10-8 10h-88c-5 0-9-5-8-10Z" fill="var(--art-object)" />
          <path d="M163 100h84" stroke="var(--art-detail)" strokeWidth="5" opacity=".75" />
          <circle cx="239" cy="162" r="9" fill="var(--art-detail)" />
        </g>
      )}

      {artwork === "stool" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="m159 180-17 112m139-112 18 112m-111-91 2 91m71-91-2 91" fill="none" stroke="var(--art-object)" strokeWidth="13" />
          <path d="M130 168c0-22 14-37 36-40 36-5 74-5 109 0 22 3 36 18 36 40v11c0 8-6 14-14 14H144c-8 0-14-6-14-14v-11Z" fill="var(--art-object)" />
          <path d="M156 158c35-7 93-7 128 0" fill="none" stroke="var(--art-detail)" strokeWidth="6" opacity=".8" />
        </g>
      )}

      {artwork === "vase" && (
        <g strokeLinejoin="round">
          <path d="M190 78h60l-5 37c0 15 13 34 30 59 16 22 24 44 24 67 0 31-28 49-84 49s-84-18-84-49c0-23 8-45 24-67 17-25 30-44 30-59l5-37Z" fill="var(--art-object)" />
          <path d="M190 78h60v17h-60z" fill="var(--art-detail)" />
          <path d="M172 214c21 10 75 10 96 0" fill="none" stroke="var(--art-detail)" strokeWidth="7" opacity=".8" />
          <path d="M178 241c20 9 64 9 84 0" fill="none" stroke="var(--art-detail)" strokeWidth="5" opacity=".5" />
        </g>
      )}

      {artwork === "radio" && (
        <g strokeLinejoin="round">
          <path d="M110 115c0-14 11-25 25-25h170c14 0 25 11 25 25v144c0 14-11 25-25 25H135c-14 0-25-11-25-25V115Z" fill="var(--art-object)" />
          <path d="M137 127h136v122H137z" fill="var(--art-detail)" opacity=".48" />
          <circle cx="203" cy="188" r="43" fill="var(--art-object)" opacity=".78" />
          <circle cx="203" cy="188" r="31" fill="none" stroke="var(--art-detail)" strokeWidth="3" opacity=".7" />
          <circle cx="203" cy="188" r="18" fill="none" stroke="var(--art-detail)" strokeWidth="3" opacity=".55" />
          <circle cx="302" cy="161" r="12" fill="var(--art-detail)" />
          <circle cx="302" cy="203" r="12" fill="var(--art-detail)" opacity=".75" />
          <path d="M135 105 249 64" stroke="var(--art-object)" strokeLinecap="round" strokeWidth="7" />
          <path d="M131 263h180" stroke="var(--art-detail)" strokeWidth="5" opacity=".65" />
        </g>
      )}

      {artwork === "tote" && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="m151 135 20-41c6-12 17-19 31-19h36c14 0 25 7 31 19l20 41" fill="none" stroke="var(--art-object)" strokeWidth="12" />
          <path d="M125 136c0-9 7-16 16-16h158c9 0 16 7 16 16l-13 135c-1 12-11 21-23 21H161c-12 0-22-9-23-21l-13-135Z" fill="var(--art-object)" />
          <path d="M143 146h154l-9 111H152l-9-111Z" fill="var(--art-detail)" opacity=".27" />
          <path d="M163 159v111m114-111v111" stroke="var(--art-detail)" strokeWidth="4" opacity=".6" />
          <path d="M171 120c2-24 12-36 31-36h36c19 0 29 12 31 36" fill="none" stroke="var(--art-object)" strokeWidth="10" />
        </g>
      )}

      {artwork === "mug" && (
        <g strokeLinejoin="round">
          <path d="M130 120c0-12 10-22 22-22h125c12 0 22 10 22 22v110c0 40-27 67-67 67h-35c-40 0-67-27-67-67V120Z" fill="var(--art-object)" />
          <path d="M299 141h16c22 0 36 15 36 38s-14 38-36 38h-16" fill="none" stroke="var(--art-object)" strokeWidth="17" />
          <path d="M137 124c33 9 122 9 155 0" fill="none" stroke="var(--art-detail)" strokeWidth="8" opacity=".8" />
          <path d="M159 249c27 12 82 12 109 0" fill="none" stroke="var(--art-detail)" strokeWidth="6" opacity=".62" />
          <path d="M180 83c-7-10 6-18 0-27m42 27c-7-10 6-18 0-27" fill="none" stroke="var(--art-shadow)" strokeLinecap="round" strokeWidth="5" opacity=".85" />
        </g>
      )}
    </svg>
  );
}
