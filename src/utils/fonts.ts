import { continueRender, delayRender } from "remotion";

const waitForFonts = delayRender("Loading fonts");

const interFont = new FontFace(
  "Inter",
  `url('https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfAZ9hiA.woff2') format('woff2')`,
);

const jetbrainsMono = new FontFace(
  "JetBrains Mono",
  `url('https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxjPQ.ttf') format('truetype')`,
);

Promise.all([interFont.load(), jetbrainsMono.load()])
  .then((fonts) => {
    fonts.forEach((font) => document.fonts.add(font));
    continueRender(waitForFonts);
  })
  .catch((err) => {
    console.error("Font loading failed:", err);
    continueRender(waitForFonts);
  });

export { interFont, jetbrainsMono };
