import Image from "next/image";

import Wrapper from "./Wrapper";

const Snippets = () => {
  return (
    <section className="">
      <Wrapper className="space-y-[4.5rem] md:space-y-[6rem] lg:space-y-16">
        <div className="flex items-center justify-center text-center flex-col gap-4 max-w-[19.5rem] md:max-w-[38.5rem] lg:max-w-[45.625rem] mx-auto">
          <h2 className="text-[#4C545C] font-semibold text-[1.75rem] leading-[125%] tracking-[-0.031rem] md:text-4xl md:tracing-[-0.037rem]">
            Keep track of your snippets
          </h2>
          <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.009rem] md:text-xl">
            Clipboard instantly stores any item you copy in the cloud, meaning
            you can access your snippets immediately on all your devices. Our
            Mac and iOS apps will help you organize everything.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center lg:flex-row lg:justify-between gap-[4.5rem] md:gap-[5.75rem] lg:gap-[4.5rem] lg:relative lg:-left-30">
          <Image
            src="/image-computer.png"
            alt="Computer Image"
            width={752}
            height={572}
            className=""
          />
          <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start gap-14 md:gap-16 ">
            <div className="flex flex-col items-center justify-center text-center lg:items-start lg:justify-start lg:text-left gap-2 w-[19.5rem] md:w-[21.875rem] ">
              <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.025rem]">
                Quick Search
              </h3>
              <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.009rem]">
                Easily search your snippets by content, category, web address,
                application, and more.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center text-center lg:items-start lg:justify-start lg:text-left gap-2 w-[19.5rem] md:w-[21.875rem] ">
              <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.025rem]">
                iCloud Sync
              </h3>
              <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.009rem]">
                Instantly saves and syncs snippets across all your devices.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center text-center lg:items-start lg:justify-start lg:text-left gap-2 w-[19.5rem] md:w-[21.875rem] ">
              <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.025rem]">
                Complete History
              </h3>
              <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.009rem]">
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
