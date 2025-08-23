import Image from "next/image";

import Wrapper from "./Wrapper";

const AnyWhere = () => {
  return (
    <section className="py-32">
      <Wrapper className="flex flex-col items-center justify-center gap-[4.5rem] md:gap-20 lg:gap-24">
        <div className="mx-auto flex max-w-[19.5rem] flex-col items-center justify-center gap-4 text-center md:max-w-[38.5rem] lg:max-w-[45.625rem]">
          <h2 className="md:tracing-[-0.037rem] text-[1.75rem] leading-[125%] font-semibold tracking-[-0.031rem] text-[#4C545C] md:text-4xl">
            Access Clipboard anywhere
          </h2>
          <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2] md:text-xl">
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
