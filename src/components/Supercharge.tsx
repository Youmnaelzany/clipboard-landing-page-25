import Image from "next/image";

import Wrapper from "./Wrapper";

const Supercharge = () => {
  return (
    <section>
      <Wrapper className="space-y-[5.5rem] md:space-y-[4.5rem]">
        <div className="flex items-center justify-center text-center flex-col gap-4 max-w-[19.5rem] md:max-w-[38.5rem] lg:max-w-[45.625rem] mx-auto">
          <h2 className="text-[#4C545C] font-semibold text-[1.75rem] leading-[125%] tracking-[-0.031rem] md:text-4xl md:tracing-[-0.037rem]">
            Access Clipboard anywhere
          </h2>
          <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.009rem] md:text-xl">
            Whether you&apos;re on the go, or at your computer, you can access
            all your Clipboard snippets in a few simple clicks.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center lg:flex-row lg:items-start lg:justify-between gap-16 md:gap-12 lg:gap-8">
          <div className="flex flex-col items-center justify-center text-center  gap-4 w-[19.5rem] md:w-[21.875rem] ">
            <Image
              src="/icon-blacklist.svg"
              alt="List Icon"
              width={44}
              height={40}
              className="pb-6"
            />
            <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.025rem]">
              Quick Search
            </h3>
            <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.009rem]">
              Easily search your snippets by content, category, web address,
              application, and more.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center text-center  gap-4 w-[19.5rem] md:w-[21.875rem] ">
            <Image
              src="/icon-text.svg"
              alt="Text Icon"
              width={36}
              height={32}
              className="pb-6"
            />
            <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.025rem]">
              iCloud Sync
            </h3>
            <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.009rem]">
              Instantly saves and syncs snippets across all your devices.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center text-center  gap-4 w-[19.5rem] md:w-[21.875rem]">
            <Image
              src="/icon-preview.svg"
              alt="Text Icon"
              width={50}
              height={32}
              className="pb-6"
            />
            <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.025rem]">
              Complete History
            </h3>
            <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.009rem]">
              Retrieve any snippets from the first moment you started using the
              app.
            </p>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};
export default Supercharge;
