import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, X, QrCode, Check, Link2 } from 'lucide-react';

export default function QrCodeModal({ isOpen, onClose }) {
  const [targetUrl, setTargetUrl] = useState('');
  const [downloaded, setDownloaded] = useState(false);
  const qrWrapperRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setTargetUrl(window.location.href.split('#')[0]);
    }
  }, [isOpen]);

  const handleDownload = () => {
    const sourceCanvas = qrWrapperRef.current?.querySelector('canvas');
    if (!sourceCanvas) return;

    // Create an ivory, blush-pink & champagne-gold framed downloadable PNG card
    const exportCanvas = document.createElement('canvas');
    const width = 720;
    const height = 880;
    exportCanvas.width = width;
    exportCanvas.height = height;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    // Warm Ivory-Cream-Blush Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, '#FFFDF8');
    bgGrad.addColorStop(0.55, '#FBF3E8');
    bgGrad.addColorStop(1, '#F8E3E8');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Champagne Gold Outer Frame
    ctx.strokeStyle = '#C89D3C';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, width - 48, height - 48);
    ctx.strokeStyle = 'rgba(183, 110, 121, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(36, 36, width - 72, height - 72);

    // Header text
    ctx.fillStyle = '#3B262B';
    ctx.font = '600 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Happy Birthday, Huzaifa Khan', width / 2, 108);

    ctx.fillStyle = '#6A4D54';
    ctx.font = '400 18px sans-serif';
    ctx.fillText('Scan to open your birthday surprise', width / 2, 146);

    // Crisp White QR Box for clean camera scanning
    const qrBoxSize = 440;
    const qrBoxX = (width - qrBoxSize) / 2;
    const qrBoxY = 190;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
    ctx.strokeStyle = 'rgba(200, 157, 60, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);

    const qrSize = 392;
    ctx.drawImage(
      sourceCanvas,
      qrBoxX + (qrBoxSize - qrSize) / 2,
      qrBoxY + (qrBoxSize - qrSize) / 2,
      qrSize,
      qrSize
    );

    // Footer text
    ctx.fillStyle = '#964E5B';
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText('With lots of love ❤️', width / 2, 705);

    ctx.fillStyle = 'rgba(59, 38, 43, 0.65)';
    ctx.font = '400 14px sans-serif';
    const shortUrl = targetUrl.length > 58 ? `${targetUrl.slice(0, 55)}...` : targetUrl;
    ctx.fillText(shortUrl, width / 2, 755);

    const link = document.createElement('a');
    link.download = 'huzaifa-khan-birthday-qr.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B262B]/35 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-gradient-to-b from-white via-[#FFF9F4] to-[#FDF0F3] border border-champagne/50 p-6 sm:p-7 shadow-luxury-card text-center"
          >
            {/* Inner Champagne Frame */}
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-champagne/25" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close QR code modal"
              className="absolute top-4 right-4 z-10 p-1.5 rounded-full text-espresso-muted hover:text-rose-deep hover:bg-blush-pale transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blush-pale border border-champagne/35 text-rose-deep text-xs tracking-widest uppercase mb-3">
              <QrCode className="w-3.5 h-3.5" />
              <span>Birthday Pass</span>
            </div>

            <h3 className="font-serif text-2xl text-espresso mb-1.5">
              Scan to Open Surprise
            </h3>
            <p className="text-xs sm:text-sm text-espresso-muted mb-5">
              Download this QR code to share or print on a gift card for Huzaifa.
            </p>

            {/* Scannable QR Container */}
            <div
              ref={qrWrapperRef}
              className="mx-auto inline-flex p-4 rounded-2xl bg-white shadow-gold-glow border border-champagne/50 mb-5"
            >
              <QRCodeCanvas
                value={targetUrl || 'https://example.com'}
                size={210}
                level="H"
                bgColor="#FFFFFF"
                fgColor="#6E3B46"
                includeMargin={false}
              />
            </div>

            {/* Editable Deployed URL */}
            <div className="text-left mb-5">
              <label
                htmlFor="qr-deploy-url"
                className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-rose-deep font-medium mb-1.5"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>Website URL</span>
              </label>
              <input
                id="qr-deploy-url"
                type="url"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                placeholder="https://your-deployed-site.vercel.app"
                className="w-full rounded-xl bg-white/90 border border-champagne/40 px-3.5 py-2 text-xs sm:text-sm text-espresso placeholder:text-espresso-soft/50 focus:outline-none focus:border-rose transition"
              />
            </div>

            <button
              type="button"
              onClick={handleDownload}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-champagne/65 px-5 py-3 text-sm font-medium text-white shadow-rose-glow hover:brightness-105 active:scale-[0.99] transition"
              style={{
                background:
                  'linear-gradient(135deg, #B76E79 0%, #9E5260 50%, #B76E79 100%)',
              }}
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>QR Code Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download QR Code (PNG)</span>
                </>
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
