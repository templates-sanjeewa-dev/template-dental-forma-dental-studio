import Image from "next/image";

type EditorialPhotoProps = {
  photo: { image: string; alt: string };
  sizes: string;
  className?: string;
};

export default function EditorialPhoto({ photo, sizes, className = "" }: EditorialPhotoProps) {
  return (
    <div className={`editorial-photo ${className}`}>
      <Image src={photo.image} alt={photo.alt} fill sizes={sizes} className="editorial-image" />
    </div>
  );
}
