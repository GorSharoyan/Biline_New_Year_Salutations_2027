import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode } from 'lucide-react';

interface BiLineQrCodeProps {
  url: string;
}

export function BiLineQrCode({ url }: BiLineQrCodeProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, {
      width: 240,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#082147',
        light: '#FFFFFF',
      },
    })
      .then((dataUrl) => {
        if (active) {
          setQrDataUrl(dataUrl);
          setFailed(false);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, [url]);

  if (failed || !qrDataUrl) {
    return (
      <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] bg-white rounded flex items-center justify-center">
        <QrCode className="w-8 h-8 text-[#082147]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={qrDataUrl}
      alt={`QR code linking to ${url}`}
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => setFailed(true)}
      className="w-16 h-16 sm:w-[72px] sm:h-[72px] block select-none"
    />
  );
}
