import Image from "next/image";

import Wrapper from "./Wrapper";

const Snippets = () => {
  return (
    <section className="">
      <Wrapper className="space-y-[72px] md:space-y-[96px] lg:space-y-16">
        <div className="flex items-center justify-center text-center flex-col gap-4 max-w-[312px] md:max-w-[616px] lg:max-w-[730px] mx-auto">
          <h2 className="text-[#4C545C] font-semibold text-[28px] leading-[125%] tracking-[-0.5px] md:text-4xl md:tracing-[-0.6px]">
            Keep track of your snippets
          </h2>
          <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px] md:text-xl">
            Clipboard instantly stores any item you copy in the cloud, meaning
            you can access your snippets immediately on all your devices. Our
            Mac and iOS apps will help you organize everything.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center lg:flex-row  lg:justify-between gap-[72px] md:gap-[92px] lg:gap-[72px] lg:relative lg:-left-53 ">
          <Image
            src="/image-computer.png"
            alt="Computer Image"
            width={752}
            height={572}
            className=""
          />
          <div className="flex flex-col items-center justify-center lg:items-start lg:justify-start gap-14 md:gap-16 ">
            <div className="flex flex-col items-center justify-center text-center lg:items-start lg:justify-start lg:text-left gap-2 w-[312px] md:w-[350px] ">
              <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.4px]">
                Quick Search
              </h3>
              <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px]">
                Easily search your snippets by content, category, web address,
                application, and more.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center text-center lg:items-start lg:justify-start lg:text-left gap-2 w-[312px] md:w-[350px] ">
              <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.4px]">
                iCloud Sync
              </h3>
              <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px]">
                Instantly saves and syncs snippets across all your devices.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center text-center lg:items-start lg:justify-start lg:text-left gap-2 w-[312px] md:w-[350px] ">
              <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.4px]">
                Complete History
              </h3>
              <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px]">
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
