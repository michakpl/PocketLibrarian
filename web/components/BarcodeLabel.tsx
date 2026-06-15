import QRCode from 'react-qr-code'

interface Props {
  name: string
  locationPath: string[]
  code: string
}

export default function BarcodeLabel({ name, locationPath, code }: Props) {
  return (
    <div className="border border-gray-300 p-3 flex gap-1 break-inside-avoid bg-white">
      <div className="flex-[0_0_80%]">
        <p className="font-semibold text-sm leading-tight text-gray-900">{name}</p>
        {locationPath.length > 0 && (
          <p className="text-xs text-gray-500 leading-tight">{locationPath.join(' › ')}</p>

        )}
        <p className="mt-1 text-xs text-gray-700 font-mono leading-none"><span className="font-semibold">Code:</span> {code}</p>
      </div>
      <div className="flex-[0_0_20%]">
        <QRCode
          value={code}
          size={256}
          style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
          viewBox="0 0 256 256"
          bgColor="#ffffff"
          fgColor="#000000"
          level="M"
        />
      </div>
    </div>
  )
}
