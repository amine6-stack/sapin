import { GLAZES, type GlazeId } from "./types";

export function downloadStoryCard(opts: {
  siteName: string;
  treeName: string;
  glaze: GlazeId;
  shareUrl: string;
  code: string;
}) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#ecede9");
  bg.addColorStop(0.6, "#dedfda");
  bg.addColorStop(1, "#cdcfc8");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1920);

  // Warm center halo
  const halo = ctx.createRadialGradient(540, 960, 40, 540, 960, 540);
  halo.addColorStop(0, "rgba(255, 244, 218, 0.55)");
  halo.addColorStop(1, "rgba(255, 244, 218, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 1080, 1920);

  // Top wordmark
  ctx.fillStyle = "#17201b";
  ctx.font = 'italic 48px "zodiak", Georgia, serif';
  ctx.textAlign = "center";
  ctx.fillText(opts.siteName, 540, 140);

  // Headline
  ctx.font = '400 76px "zodiak", Georgia, serif';
  ctx.fillText(`${opts.treeName}'s tree`, 540, 320);

  ctx.fillStyle = "#4b534d";
  ctx.font = '400 32px "switzer", system-ui, sans-serif';
  ctx.fillText("Leave a gift with a message inside.", 540, 390);
  ctx.fillText("They open on December 25.", 540, 438);

  // Stylized ceramic tree silhouette
  const glazeHex = GLAZES.find((g) => g.id === opts.glaze)?.hex ?? "#1f3a2e";

  // Plinth
  ctx.fillStyle = "#ecece7";
  ctx.beginPath();
  ctx.ellipse(540, 1340, 290, 56, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(23, 32, 27, 0.12)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Trunk
  ctx.fillStyle = "#3b2419";
  ctx.fillRect(512, 1210, 56, 120);

  // 5 tiers
  ctx.fillStyle = glazeHex;
  const tiers = [
    { topW: 110, botW: 250, y: 1090, h: 140 },
    { topW: 90, botW: 215, y: 970, h: 135 },
    { topW: 70, botW: 180, y: 855, h: 130 },
    { topW: 50, botW: 140, y: 745, h: 125 },
    { topW: 24, botW: 95, y: 645, h: 115 },
  ];
  tiers.forEach((t) => {
    ctx.beginPath();
    ctx.moveTo(540 - t.topW, t.y);
    ctx.lineTo(540 + t.topW, t.y);
    ctx.quadraticCurveTo(540 + t.botW + 18, t.y + t.h * 0.9, 540 + t.botW, t.y + t.h);
    ctx.quadraticCurveTo(540, t.y + t.h + 28, 540 - t.botW, t.y + t.h);
    ctx.quadraticCurveTo(540 - t.botW - 18, t.y + t.h * 0.9, 540 - t.topW, t.y);
    ctx.closePath();
    ctx.fill();
  });

  // Topper diamond
  ctx.fillStyle = "#a2824d";
  ctx.beginPath();
  ctx.moveTo(540, 540);
  ctx.lineTo(576, 595);
  ctx.lineTo(540, 650);
  ctx.lineTo(504, 595);
  ctx.closePath();
  ctx.fill();

  // Share link pill at bottom
  const cleanLink = opts.shareUrl.replace(/^https?:\/\//, "");
  ctx.fillStyle = "#ecede9";
  ctx.beginPath();
  ctx.roundRect(140, 1570, 800, 108, 54);
  ctx.fill();
  ctx.strokeStyle = "rgba(23, 32, 27, 0.18)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#1f3a2e";
  ctx.font = '600 34px "switzer", system-ui, sans-serif';
  ctx.fillText(cleanLink, 540, 1636);

  // Trigger download
  const link = document.createElement("a");
  link.download = `${opts.siteName.toLowerCase()}-${opts.code}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
