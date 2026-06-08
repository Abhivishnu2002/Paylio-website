import Image from "next/image";

export default function PhoneMockup() {
  return (
    <div
      className="relative w-full max-w-[480px] lg:max-w-[580px] xl:max-w-[640px] mx-auto flex items-end justify-center h-auto"
    >
      {/* Floating Wrapper */}
      <div className="float-animation relative w-full h-auto drop-shadow-[0_30px_50px_rgba(27,37,89,0.15)] flex items-end">
        <Image
          src="/hero-phone.png"
          alt="Paylio App Screen mockup"
          width={640}
          height={750}
          priority
          className="w-full h-auto object-contain object-bottom select-none"
          draggable={false}
        />
      </div>
    </div>
  );
}
