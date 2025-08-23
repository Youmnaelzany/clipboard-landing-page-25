import Image from "next/image";

import Wrapper from "./Wrapper";

const AnyWhere = () => {
  return (
    <section className="py-32">
      <Wrapper className="flex flex-col items-center justify-center gap-[72px] lg:gap-24 md:gap-20">
        <div className="flex items-center justify-center text-center flex-col gap-4 max-w-[312px] md:max-w-[616px] lg:max-w-[730px] mx-auto">
          <h2 className="text-[#4C545C] font-semibold text-[28px] leading-[125%] tracking-[-0.5px] md:text-4xl md:tracing-[-0.6px]">
            Access Clipboard anywhere
          </h2>
          <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px] md:text-xl">
            Whether you&apos;re on the go, or at your computer, you can access
            all your Clipboard snippets in a few simple clicks.
          </p>
        </div>
        <Image
          src="/image-devices.png"
          alt="Computer Image"
          width={905}
          height={575}
        />
      </Wrapper>
    </section>
  );
};
export default AnyWhere;
