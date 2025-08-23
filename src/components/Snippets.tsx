import Image from "next/image";

import Wrapper from "./Wrapper";

const Snippets = () => {
  return (
    <section className="">
      <Wrapper className="space-y-[4.5rem] md:space-y-[6rem] lg:space-y-16">
        <div className="mx-auto flex max-w-[19.5rem] flex-col items-center justify-center gap-4 text-center md:max-w-[38.5rem] lg:max-w-[45.625rem]">
          <h2 className="md:tracing-[-0.037rem] text-[1.75rem] leading-[125%] font-semibold tracking-[-0.031rem] text-[#4C545C] md:text-4xl">
            Keep track of your snippets
          </h2>
          <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2] md:text-xl">
            Clipboard instantly stores any item you copy in the cloud, meaning
            you can access your snippets immediately on all your devices. Our
            Mac and iOS apps will help you organize everything.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-[4.5rem] md:gap-[5.75rem] lg:relative lg:-left-30 lg:flex-row lg:justify-between lg:gap-[4.5rem]">
          <Image
            src="/image-computer.png"
            alt="Computer Image"
            width={752}
            height={572}
            className=""
          />
          <div className="flex flex-col items-center justify-center gap-14 md:gap-16 lg:items-start lg:justify-start">
            <div className="flex w-[19.5rem] flex-col items-center justify-center gap-2 text-center md:w-[21.875rem] lg:items-start lg:justify-start lg:text-left">
              <h3 className="text-2xl leading-[125%] font-semibold tracking-[-0.025rem] text-[#4C545C]">
                Quick Search
              </h3>
              <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2]">
                Easily search your snippets by content, category, web address,
                application, and more.
              </p>
            </div>
            <div className="flex w-[19.5rem] flex-col items-center justify-center gap-2 text-center md:w-[21.875rem] lg:items-start lg:justify-start lg:text-left">
              <h3 className="text-2xl leading-[125%] font-semibold tracking-[-0.025rem] text-[#4C545C]">
                iCloud Sync
              </h3>
              <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2]">
                Instantly saves and syncs snippets across all your devices.
              </p>
            </div>
            <div className="flex w-[19.5rem] flex-col items-center justify-center gap-2 text-center md:w-[21.875rem] lg:items-start lg:justify-start lg:text-left">
              <h3 className="text-2xl leading-[125%] font-semibold tracking-[-0.025rem] text-[#4C545C]">
                Complete History
              </h3>
              <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2]">
                Retrieve any snippets from the first moment you started using
                the app.
              </p>
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};
export default Snippets;
