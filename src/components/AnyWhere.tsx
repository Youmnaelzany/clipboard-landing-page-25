import Image from "next/image";

import Wrapper from "./Wrapper";

const AnyWhere = () => {
  return (
    <section className="py-32">
      <Wrapper className="flex flex-col items-center justify-center gap-[4.5rem] lg:gap-24 md:gap-20">
        <div className="flex items-center justify-center text-center flex-col gap-4 max-w-[19.5rem] md:max-w-[38.5rem] lg:max-w-[45.625rem] mx-auto">
          <h2 className="text-[#4C545C] font-semibold text-[1.75rem] leading-[125%] tracking-[-0.031rem] md:text-4xl md:tracing-[-0.037rem]">
            Access Clipboard anywhere
          </h2>
          <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.009rem] md:text-xl">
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
