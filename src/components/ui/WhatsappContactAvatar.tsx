import Image from "next/image";

export function WhatsappContactAvatar({ src }: { src: string }) {
  return (
    <span className="whatsapp-avatar" aria-hidden="true">
      <Image src={src} alt="" width={52} height={52} />
    </span>
  );
}
