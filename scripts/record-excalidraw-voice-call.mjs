import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";

const artifactsDir = path.resolve("artifacts");
fs.mkdirSync(artifactsDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  recordVideo: { dir: artifactsDir, size: { width: 1920, height: 1080 } },
});
const page = await context.newPage();
const video = page.video();

const pause = (ms) => page.waitForTimeout(ms);
const drag = async (x1, y1, x2, y2) => {
  await page.mouse.move(x1, y1);
  await page.mouse.down();
  await page.mouse.move(x2, y2, { steps: 20 });
  await page.mouse.up();
};

const drawRectangle = async (x, y, w, h) => {
  await page.keyboard.press("r");
  await pause(120);
  await drag(x, y, x + w, y + h);
  await pause(150);
};

const drawArrow = async (x1, y1, x2, y2) => {
  await page.keyboard.press("a");
  await pause(120);
  await drag(x1, y1, x2, y2);
  await pause(150);
};

const addText = async (x, y, text) => {
  await page.keyboard.press("t");
  await pause(120);
  await page.mouse.click(x, y);
  await page.keyboard.type(text, { delay: 18 });
  await page.keyboard.press("Escape");
  await pause(120);
};

await page.goto("https://excalidraw.com/", {
  waitUntil: "domcontentloaded",
  timeout: 120000,
});
await pause(4500);
await page.keyboard.press("Escape");
await pause(300);

// 标题
await addText(700, 28, "实时语音通话交互图 (WebRTC)");
await pause(500);

// 顶部角色框
await drawRectangle(80, 90, 260, 92);
await addText(132, 126, "Caller App\\n(主叫端)");

await drawRectangle(460, 90, 260, 92);
await addText(500, 126, "Signaling Server\\n(信令服务)");

await drawRectangle(840, 90, 260, 92);
await addText(892, 126, "Callee App\\n(被叫端)");

await drawRectangle(1220, 90, 260, 92);
await addText(1262, 126, "STUN / TURN\\n(NAT穿透)");

await pause(500);

// 交互箭头
await drawArrow(210, 250, 590, 250);
await addText(280, 220, "1) Invite + SDP Offer");
await pause(400);

await drawArrow(590, 320, 970, 320);
await addText(670, 290, "2) Forward Offer");
await pause(400);

await drawArrow(970, 390, 590, 390);
await addText(700, 360, "3) SDP Answer");
await pause(400);

await drawArrow(590, 460, 210, 460);
await addText(290, 430, "4) Forward Answer");
await pause(400);

await drawArrow(210, 540, 1350, 540);
await addText(640, 505, "5) Caller 获取 ICE 候选");
await pause(300);

await drawArrow(970, 610, 1350, 610);
await addText(1060, 575, "6) Callee 获取 ICE 候选");
await pause(400);

await drawArrow(210, 700, 970, 700);
await addText(470, 665, "7) 建立媒体通道 (RTP / Opus)");
await pause(300);

await drawArrow(970, 770, 210, 770);
await addText(470, 735, "8) 双向实时语音传输");
await pause(400);

// 结果说明
await drawRectangle(470, 860, 660, 110);
await addText(540, 900, "通话中: 低延迟语音 + 心跳保活 + 丢包隐藏(PLC)");
await pause(2200);

await context.close();
await browser.close();

const recordedPath = await video.path();
const webmPath = path.resolve("artifacts/realtime-voice-call-excalidraw.webm");
const finalPath = path.resolve("artifacts/realtime-voice-call-excalidraw.mp4");
fs.copyFileSync(recordedPath, webmPath);

execFileSync("ffmpeg", [
  "-y",
  "-i",
  webmPath,
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  finalPath,
], { stdio: "ignore" });

fs.unlinkSync(webmPath);
fs.unlinkSync(recordedPath);

console.log(`VIDEO_SAVED=${finalPath}`);
