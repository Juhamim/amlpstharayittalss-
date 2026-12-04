import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Camera, Download, Upload, QrCode, Sparkles, VideoOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ChinnuMascot } from '../components/ChinnuMascot';
import { soundEngine } from '../utils/audioEngine';

type FrameTheme = 'classic' | 'kerala' | 'india' | 'champion';

const FRAME_THEMES: { id: FrameTheme; name: { en: string; ml: string }; primary: string; secondary: string; accent: string }[] = [
  {
    id: 'classic',
    name: { en: 'Junior Explorer Classic', ml: 'കുഞ്ഞു സഞ്ചാരി ക്ലാസിക്' },
    primary: '#0f172a',
    secondary: '#1e3a8a',
    accent: '#0284c7',
  },
  {
    id: 'kerala',
    name: { en: 'Kerala Heritage', ml: 'കേരള ഹരിത തീരം' },
    primary: '#064e3b',
    secondary: '#047857',
    accent: '#0d9488',
  },
  {
    id: 'india',
    name: { en: 'Incredible India', ml: 'നമ്മുടെ ഇന്ത്യ' },
    primary: '#9a3412',
    secondary: '#1e293b',
    accent: '#15803d',
  },
  {
    id: 'champion',
    name: { en: 'SS Fest Gold', ml: 'എസ്.എസ്. ഫെസ്റ്റ് സുവർണ്ണം' },
    primary: '#78350f',
    secondary: '#b45309',
    accent: '#d97706',
  },
];

export const PhotoBooth: React.FC = () => {
  const { lang, progress, recordPhotoTaken, triggerConfetti } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [participantName, setParticipantName] = useState(progress.explorerName);
  const [frameTheme, setFrameTheme] = useState<FrameTheme>('classic');
  const [bannerLang, setBannerLang] = useState<'ml' | 'both' | 'en'>('ml');
  const [photoImg, setPhotoImg] = useState<HTMLImageElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const defaultAppUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : 'https://ss-fest-junior-explorers.app';
  const [qrUrl, setQrUrl] = useState<string>(defaultAppUrl);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    QRCode.toDataURL(qrUrl || defaultAppUrl, {
      width: 220,
      margin: 2,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => {});
  }, [qrUrl, defaultAppUrl]);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((tr) => tr.stop());
      }
    };
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const startCamera = async () => {
    soundEngine.playTap();
    setCameraError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        lang === 'en'
          ? 'Camera is not supported on this device/browser. Upload a photo or use Sample Photo instead!'
          : 'ഈ ഉപകരണത്തിൽ ക്യാമറ ലഭ്യമല്ല. ദയവായി ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുകയോ മാതൃകാ ഫോട്ടോ തിരഞ്ഞെടുക്കുകയോ ചെയ്യൂ!'
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      streamRef.current = stream;
      setCameraActive(true);
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);
    } catch {
      setCameraError(
        lang === 'en'
          ? 'Could not access camera permission. You can upload any photo or click "Use Sample Photo"!'
          : 'ക്യാമറ അനുമതി ലഭിച്ചില്ല. ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുകയോ മാതൃകാ ഫോട്ടോ ഉപയോഗിക്കുകയോ ചെയ്യാം!'
      );
    }
  };

  const captureFromCamera = () => {
    if (!videoRef.current) return;
    soundEngine.playShutter();
    const tmpCanvas = document.createElement('canvas');
    tmpCanvas.width = videoRef.current.videoWidth || 640;
    tmpCanvas.height = videoRef.current.videoHeight || 480;
    const tctx = tmpCanvas.getContext('2d');
    if (tctx) {
      tctx.drawImage(videoRef.current, 0, 0, tmpCanvas.width, tmpCanvas.height);
      const img = new Image();
      img.onload = () => {
        setPhotoImg(img);
        stopCamera();
      };
      img.src = tmpCanvas.toDataURL('image/png');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    soundEngine.playTap();
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => setPhotoImg(img);
      if (typeof reader.result === 'string') img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const loadSamplePortrait = () => {
    soundEngine.playTap();
    const img = new Image();
    img.onload = () => setPhotoImg(img);
    img.src = './images/guide-explorer.jpg';
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1200;
    const H = 900;
    const theme = FRAME_THEMES.find((f) => f.id === frameTheme) || FRAME_THEMES[0];

    ctx.clearRect(0, 0, W, H);

    // Realistic Museum Exhibition Frame Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, theme.primary);
    bgGrad.addColorStop(0.5, theme.secondary);
    bgGrad.addColorStop(1, theme.accent);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle metallic trim border
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    // Inner photo mat cutout
    const padX = 90;
    const padTop = 104;
    const boxW = W - padX * 2;
    const boxH = H - 275;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(padX, padTop, boxW, boxH, 20);
    ctx.clip();

    if (photoImg) {
      const imgRatio = photoImg.width / photoImg.height;
      const boxRatio = boxW / boxH;
      let drawW = boxW;
      let drawH = boxH;
      let drawX = padX;
      let drawY = padTop;
      if (imgRatio > boxRatio) {
        drawW = boxH * imgRatio;
        drawX = padX - (drawW - boxW) / 2;
      } else {
        drawH = boxW / imgRatio;
        drawY = padTop - (drawH - boxH) / 2;
      }
      ctx.drawImage(photoImg, drawX, drawY, drawW, drawH);
    } else {
      const innerGrad = ctx.createLinearGradient(0, padTop, 0, padTop + boxH);
      innerGrad.addColorStop(0, '#e2e8f0');
      innerGrad.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = innerGrad;
      ctx.fillRect(padX, padTop, boxW, boxH);

      ctx.fillStyle = '#334155';
      ctx.font = 'bold 30px "Noto Sans Malayalam", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        lang === 'en' ? 'Capture, Upload Photo, or Use Sample Portrait' : 'ക്യാമറയിലോ അപ്‌ലോഡിലോ കൂടി ഫോട്ടോ ചേർക്കൂ',
        W / 2,
        padTop + boxH / 2
      );
    }
    ctx.restore();

    // Crisp museum white mat frame
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.roundRect(padX, padTop, boxW, boxH, 20);
    ctx.stroke();

    // Top Header Plaque
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.beginPath();
    ctx.roundRect(W / 2 - 440, 26, 880, 58, 29);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.font = '800 25px "Noto Sans Malayalam", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      bannerLang === 'en'
        ? 'SS FEST – LITTLE CHAMPS FUN WORLD'
        : 'എസ്.എസ്. ഫെസ്റ്റ് – കുഞ്ഞു സഞ്ചാരികളുടെ വിജ്ഞാനലോകം',
      W / 2,
      64
    );

    // Bottom Explorer Name & Recognition Plaque
    ctx.fillStyle = 'rgba(255, 255, 255, 0.97)';
    ctx.beginPath();
    ctx.roundRect(110, H - 150, W - 220, 122, 20);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.font = '800 34px "Noto Sans Malayalam", sans-serif';
    ctx.fillText(participantName.trim() || 'കുഞ്ഞു സഞ്ചാരി', W / 2, H - 100);

    ctx.fillStyle = '#b45309';
    ctx.font = '800 22px "Noto Sans Malayalam", sans-serif';
    if (bannerLang === 'en') {
      ctx.fillText('I AM A JUNIOR EXPLORER – SS FEST', W / 2, H - 54);
    } else if (bannerLang === 'both') {
      ctx.fillText('ഞാൻ ഒരു കുഞ്ഞു സഞ്ചാരി – JUNIOR EXPLORER', W / 2, H - 54);
    } else {
      ctx.fillText('ഞാൻ ഒരു കുഞ്ഞു സഞ്ചാരി – എസ്.എസ്. ഫെസ്റ്റ്', W / 2, H - 54);
    }

    if (qrDataUrl) {
      const qrImg = new Image();
      qrImg.onload = () => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(W - 228, H - 142, 106, 106, 10);
        ctx.fill();
        ctx.drawImage(qrImg, W - 222, H - 136, 94, 94);
      };
      qrImg.src = qrDataUrl;
    }
  }, [photoImg, participantName, frameTheme, bannerLang, lang, qrDataUrl]);

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    soundEngine.playShutter();
    triggerConfetti();
    recordPhotoTaken();
    const link = document.createElement('a');
    const cleanName = (participantName || 'explorer').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.download = `ss-fest-junior-explorer-${cleanName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="clay-card bg-gradient-to-r from-pink-700 to-purple-700 text-white p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
          <Camera className="w-8 h-8" />
          <span>{lang === 'en' ? 'SS Fest Photo Booth' : 'എസ്.എസ്. ഫെസ്റ്റ് ഫോട്ടോ ബൂത്ത്'}</span>
        </h1>
        <p className={`text-pink-50 font-semibold mt-1 ${lang === 'ml' ? 'font-ml' : ''}`}>
          {lang === 'en'
            ? 'Snap or upload your photo, add your name & realistic frame, download PNG & scan the QR code!'
            : 'ഫോട്ടോ എടുക്കുകയോ അപ്‌ലോഡ് ചെയ്യുകയോ ചെയ്ത് നിന്റെ പേരും ഫ്രെയിമും ചേർത്ത് ഡൗൺലോഡ് ചെയ്യൂ!'}
        </p>
      </div>

      <ChinnuMascot
        mood="celebrate"
        message={{
          en: 'Smile for the camera! Choose a classic frame, type your name, and download your SS Fest souvenir photo!',
          ml: 'മനോഹരമായ ഫ്രെയിം തിരഞ്ഞെടുത്ത് പേര് എഴുതി നിന്റെ ഓർമ്മച്ചിത്രം ഡൗൺലോഡ് ചെയ്യൂ!',
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="clay-card bg-white p-5 space-y-4">
            <h2 className="font-display text-lg font-extrabold text-slate-800">
              1. {lang === 'en' ? 'Add Your Photo' : 'ഫോട്ടോ ചേർക്കുക'}
            </h2>

            <div className="flex flex-wrap gap-2">
              {!cameraActive ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="clay-btn bg-sky-600 text-white px-4 py-2 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Open Camera' : 'ക്യാമറ തുറക്കാം'}</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={captureFromCamera}
                    className="clay-btn bg-emerald-600 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
                  >
                    📸 {lang === 'en' ? 'Take Photo' : 'ഫോട്ടോ എടുക്കാം'}
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="clay-btn bg-rose-600 text-white px-3 py-2 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                  >
                    <VideoOff className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Close' : 'നിർത്തുക'}</span>
                  </button>
                </>
              )}

              <label className="clay-btn bg-amber-500 text-white px-4 py-2 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>{lang === 'en' ? 'Upload Photo' : 'ഫോട്ടോ അപ്‌ലോഡ്'}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>

              <button
                type="button"
                onClick={loadSamplePortrait}
                className="clay-btn bg-slate-100 text-slate-800 px-3.5 py-2 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>{lang === 'en' ? 'Sample Photo' : 'മാതൃകാ ഫോട്ടോ'}</span>
              </button>
            </div>

            {cameraActive && (
              <div className="rounded-2xl overflow-hidden border-2 border-sky-300 bg-black">
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-48 object-cover" />
              </div>
            )}

            {cameraError && (
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
                {cameraError}
              </div>
            )}

            <div className="space-y-2 pt-2">
              <label className="block text-xs font-black uppercase text-slate-600">
                2. {lang === 'en' ? 'Your Name on Frame' : 'ഫ്രെയിമിൽ കാണിക്കേണ്ട പേര്'}
              </label>
              <input
                type="text"
                maxLength={28}
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                className="w-full rounded-2xl border-2 border-slate-200 px-3.5 py-2 text-sm font-extrabold text-slate-800 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-black uppercase text-slate-600">
                3. {lang === 'en' ? 'Choose Frame Theme' : 'ഫ്രെയിം തിരഞ്ഞെടുക്കൂ'}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {FRAME_THEMES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setFrameTheme(f.id);
                    }}
                    className={`rounded-2xl border-2 px-3 py-2 text-xs font-extrabold text-left cursor-pointer transition ${
                      frameTheme === f.id
                        ? 'bg-pink-600 text-white border-pink-700 shadow'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {f.name[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-black uppercase text-slate-600">
                4. {lang === 'en' ? 'Banner Text Language' : 'ബാനർ ഭാഷ'}
              </div>
              <div className="flex gap-2">
                {(
                  [
                    ['ml', { en: 'Malayalam', ml: 'മലയാളം' }],
                    ['both', { en: 'Both', ml: 'രണ്ടും' }],
                    ['en', { en: 'English', ml: 'ഇംഗ്ലീഷ്' }],
                  ] as const
                ).map(([key, lbl]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setBannerLang(key);
                    }}
                    className={`clay-btn px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
                      bannerLang === key ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {lbl[lang]}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadPng}
              className="clay-btn w-full bg-gradient-to-r from-emerald-600 to-green-700 text-white py-3 font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-5 h-5" />
              <span>{lang === 'en' ? 'Download Photo (+2 Stars)' : 'ഫോട്ടോ ഡൗൺലോഡ് ചെയ്യൂ (+2 നക്ഷത്രങ്ങൾ)'}</span>
            </button>
          </div>

          <div className="clay-card bg-white p-5 space-y-3">
            <div className="flex items-center gap-2 font-display text-lg font-extrabold text-slate-800">
              <QrCode className="w-5 h-5 text-indigo-600" />
              <span>{lang === 'en' ? 'Share App QR Code' : 'ആപ്പ് പങ്കിടാനുള്ള ക്യു.ആർ കോഡ്'}</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {qrDataUrl && (
                <img
                  src={qrDataUrl}
                  alt="Scannable QR Code"
                  className="w-32 h-32 rounded-2xl border-2 border-slate-200 p-1 bg-white shrink-0"
                />
              )}
              <div className="space-y-2 flex-1 w-full">
                <p className="text-xs font-bold text-slate-600">
                  {lang === 'en'
                    ? 'Scan this QR code with any phone camera to open Junior Explorers!'
                    : 'ഏത് ഫോൺ ക്യാമറ കൊണ്ടും ഈ ക്യു.ആർ കോഡ് സ്കാൻ ചെയ്താൽ ആപ്പ് തുറക്കാം!'}
                </p>
                <input
                  type="url"
                  value={qrUrl}
                  onChange={(e) => setQrUrl(e.target.value)}
                  aria-label="App URL for QR Code"
                  className="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs font-mono text-slate-700"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 clay-card bg-white p-4 sm:p-5 space-y-3">
          <div className="text-xs font-black uppercase text-slate-500">
            {lang === 'en' ? 'Live Photo Booth Preview' : 'തത്സമയ ഫോട്ടോ പ്രിവ്യൂ'}
          </div>
          <canvas
            ref={canvasRef}
            width={1200}
            height={900}
            className="w-full h-auto rounded-2xl border border-slate-200 shadow-md"
          />
        </div>
      </div>
    </div>
  );
};
